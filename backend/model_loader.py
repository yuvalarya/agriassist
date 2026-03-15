import torch
import timm
from torchvision import transforms
from PIL import Image

DEVICE = "mps" if torch.backends.mps.is_available() else "cpu"

MODEL_PATH = "../models/agriassist_best_model_convnext.pth"

CLASSES = [
    "Bacterial_leaf_blight",
    "Brown_spot",
    "Healthy",
    "Leaf_smut"
]

# -------- CREATE MODEL --------
model = timm.create_model(
    "convnext_tiny",
    pretrained=False
)

# ✅ REPLACE CLASSIFIER FIRST
in_features = model.head.fc.in_features
model.head.fc = torch.nn.Linear(in_features, len(CLASSES))

# -------- LOAD WEIGHTS --------
state_dict = torch.load(MODEL_PATH, map_location=DEVICE)
model.load_state_dict(state_dict)

model.to(DEVICE)
model.eval()

print("✅ AgriAssist ConvNeXt Loaded Successfully")

# -------- TRANSFORM --------
transform = transforms.Compose([
    transforms.Resize((224,224)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485,0.456,0.406],
        std=[0.229,0.224,0.225]
    )
])

# -------- PREDICT --------
def predict(image: Image.Image):

    image = transform(image).unsqueeze(0).to(DEVICE)

    with torch.no_grad():
        outputs = model(image)
        probs = torch.softmax(outputs, dim=1)
        pred = torch.argmax(probs, dim=1).item()

    return {
        "disease": CLASSES[pred],
        "confidence": float(probs[0][pred])
    }