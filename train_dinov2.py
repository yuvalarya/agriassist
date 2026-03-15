import torch
from torch import nn, optim
from torchvision import datasets, transforms
from torch.utils.data import DataLoader, random_split
import timm
import os

# ---------------- PERFORMANCE SETTINGS ----------------
os.environ["PYTORCH_ENABLE_MPS_FALLBACK"] = "1"
torch.set_float32_matmul_precision("medium")

device = "mps" if torch.backends.mps.is_available() else "cpu"
print("Using device:", device)

# ---------------- DATA ----------------
DATASET_PATH = "backend/dataset"
BATCH_SIZE = 8
EPOCHS = 5

transform = transforms.Compose([
    transforms.Resize((384, 384)),   # ⭐ FAST + SAFE SIZE
    transforms.ToTensor(),
])

print("Loading dataset...")

full_dataset = datasets.ImageFolder(
    root=DATASET_PATH,
    transform=transform
)

print(f"Full dataset size: {len(full_dataset)}")

# -------- USE 20% DATA --------
subset_size = int(0.2 * len(full_dataset))

dataset, _ = torch.utils.data.random_split(
    full_dataset,
    [subset_size, len(full_dataset) - subset_size]
)

print(f"Using subset size: {len(dataset)}")

print("Total images:", len(dataset))
print("Classes:", full_dataset.classes)

train_size = int(0.8 * len(dataset))
val_size = len(dataset) - train_size

train_dataset, val_dataset = random_split(
    dataset,
    [train_size, val_size]
)

train_loader = DataLoader(
    train_dataset,
    batch_size=BATCH_SIZE,
    shuffle=True,
    num_workers=0
)

val_loader = DataLoader(
    val_dataset,
    batch_size=BATCH_SIZE,
    num_workers=0
)

num_classes = len(full_dataset.classes)

# ---------------- MODEL ----------------
print("Loading DINOv2 model...")

model = timm.create_model(
    "vit_small_patch14_dinov2",
    pretrained=True,
    img_size=384,        # ⭐ OVERRIDE DEFAULT 518
    num_classes=num_classes
)

# Freeze backbone
for param in model.parameters():
    param.requires_grad = False

# Train classifier head only
model.head = nn.Linear(
    model.head.in_features,
    num_classes
)

model = model.to(device)

print("Model Ready!")

# ---------------- TRAINING ----------------
criterion = nn.CrossEntropyLoss()
optimizer = optim.Adam(model.head.parameters(), lr=0.001)

for epoch in range(EPOCHS):

    print(f"\nStarting Epoch {epoch+1}")

    # ----- TRAIN -----
    model.train()
    correct = 0
    total = 0

    for images, labels in train_loader:
        images, labels = images.to(device), labels.to(device)

        optimizer.zero_grad()
        outputs = model(images)
        loss = criterion(outputs, labels)

        loss.backward()
        optimizer.step()

        _, predicted = outputs.max(1)
        total += labels.size(0)
        correct += predicted.eq(labels).sum().item()

    train_acc = 100 * correct / total

    # ----- VALIDATION -----
    model.eval()
    correct = 0
    total = 0

    with torch.no_grad():
        for images, labels in val_loader:
            images, labels = images.to(device), labels.to(device)
            outputs = model(images)

            _, predicted = outputs.max(1)
            total += labels.size(0)
            correct += predicted.eq(labels).sum().item()

    val_acc = 100 * correct / total

    print(f"Train Accuracy: {train_acc:.2f}%")
    print(f"Validation Accuracy: {val_acc:.2f}%")

# ---------------- SAVE ----------------
torch.save(model.state_dict(), "dinov2_model.pth")

print("\n✅ DINOv2 Training Complete!")