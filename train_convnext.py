import torch
import timm
import numpy as np
import os
import random

from torchvision import datasets, transforms
from torch.utils.data import DataLoader
from torch import nn, optim
from sklearn.metrics import confusion_matrix

# =====================================
# DEVICE
# =====================================
DEVICE = "mps" if torch.backends.mps.is_available() else "cpu"
print("Using device:", DEVICE)

TRAIN_PATH = "backend/dataset/train"
VAL_PATH = "backend/dataset/val"

os.makedirs("models", exist_ok=True)

BATCH_SIZE = 16
EPOCHS = 10

# =====================================
# TRANSFORMS ✅ CLEAN DATASET VERSION
# =====================================
train_transform = transforms.Compose([
    transforms.Resize((224,224)),
    transforms.RandomHorizontalFlip(),
    transforms.RandomRotation(8),

    transforms.ToTensor(),

    transforms.Normalize(
        mean=[0.485,0.456,0.406],
        std=[0.229,0.224,0.225]
    )
])

val_transform = transforms.Compose([
    transforms.Resize((224,224)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485,0.456,0.406],
        std=[0.229,0.224,0.225]
    )
])

# =====================================
# DATASETS
# =====================================
train_dataset = datasets.ImageFolder(TRAIN_PATH, transform=train_transform)
val_dataset = datasets.ImageFolder(VAL_PATH, transform=val_transform)

CLASS_NAMES = train_dataset.classes
NUM_CLASSES = len(CLASS_NAMES)

print("Classes:", CLASS_NAMES)

train_loader = DataLoader(
    train_dataset,
    batch_size=BATCH_SIZE,
    shuffle=True
)

val_loader = DataLoader(
    val_dataset,
    batch_size=BATCH_SIZE
)

# =====================================
# LIGHT CUTMIX (OPTIONAL REGULARIZATION)
# =====================================
def cutmix(images, labels, alpha=1.0):

    lam = np.random.beta(alpha, alpha)
    rand_index = torch.randperm(images.size()[0]).to(DEVICE)

    shuffled_images = images[rand_index]
    shuffled_labels = labels[rand_index]

    _, _, H, W = images.shape
    cut_rat = np.sqrt(1. - lam)

    cut_w = int(W * cut_rat)
    cut_h = int(H * cut_rat)

    cx = np.random.randint(W)
    cy = np.random.randint(H)

    x1 = np.clip(cx - cut_w // 2, 0, W)
    y1 = np.clip(cy - cut_h // 2, 0, H)
    x2 = np.clip(cx + cut_w // 2, 0, W)
    y2 = np.clip(cy + cut_h // 2, 0, H)

    images[:, :, y1:y2, x1:x2] = \
        shuffled_images[:, :, y1:y2, x1:x2]

    return images, labels, shuffled_labels, lam


# =====================================
# MODEL
# =====================================
print("\nLoading ConvNeXt Tiny...")

model = timm.create_model(
    "convnext_tiny",
    pretrained=True,
    num_classes=NUM_CLASSES
)

# Freeze backbone
for param in model.parameters():
    param.requires_grad = False

# Deep fine-tuning
for param in model.stages[-1].parameters():
    param.requires_grad = True

for param in model.stages[-2].parameters():
    param.requires_grad = True

for param in model.head.parameters():
    param.requires_grad = True

model.to(DEVICE)

print("✅ Deep fine-tuning enabled")

# =====================================
# LOSS ✅ CLEAN DATASET
# =====================================
criterion = nn.CrossEntropyLoss(
    label_smoothing=0.05
)

optimizer = optim.AdamW(
    filter(lambda p: p.requires_grad, model.parameters()),
    lr=5e-6
)

# =====================================
# TRAIN LOOP
# =====================================
best_acc = 0

for epoch in range(EPOCHS):

    print(f"\n===== Epoch {epoch+1}/{EPOCHS} =====")

    model.train()
    correct = 0
    total = 0

    for images, labels in train_loader:

        images = images.to(DEVICE)
        labels = labels.to(DEVICE)

        optimizer.zero_grad()

        # ⭐ Only 25% CutMix now
        if random.random() < 0.25:
            images, la, lb, lam = cutmix(images, labels)
            outputs = model(images)
            loss = lam * criterion(outputs, la) + \
                   (1-lam) * criterion(outputs, lb)
        else:
            outputs = model(images)
            loss = criterion(outputs, labels)

        loss.backward()

        torch.nn.utils.clip_grad_norm_(
            model.parameters(), 1.0
        )

        optimizer.step()

        preds = outputs.argmax(1)
        correct += preds.eq(labels).sum().item()
        total += labels.size(0)

    train_acc = 100 * correct / total

    # ========= VALIDATION =========
    model.eval()

    all_preds = []
    all_labels = []

    with torch.no_grad():
        for images, labels in val_loader:

            images = images.to(DEVICE)
            outputs = model(images)

            preds = outputs.argmax(1)

            all_preds.extend(preds.cpu().numpy())
            all_labels.extend(labels.numpy())

    val_acc = (
        np.array(all_preds) ==
        np.array(all_labels)
    ).mean() * 100

    print(f"Train Acc: {train_acc:.2f}%")
    print(f"Val Acc: {val_acc:.2f}%")

    print("\nConfusion Matrix:")
    print(confusion_matrix(all_labels, all_preds))

    if val_acc > best_acc:
        best_acc = val_acc
        torch.save(
            model.state_dict(),
            "models/agriassist_best_model_convnext.pth"
        )
        print("✅ BEST MODEL SAVED")

print("\n✅ TRAINING COMPLETE")