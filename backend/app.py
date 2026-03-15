from fastapi import FastAPI, File, UploadFile 
from fastapi import Request
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
import io
import json


from model_loader import predict

with open("disease_info.json", "r", encoding="utf-8") as f:
    disease_data = json.load(f)

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "AgriAssist Backend Running Successfully"}


@app.post("/predict")
async def predict_disease(request: Request, file: UploadFile = File(...)):

    image_bytes = await file.read()
    image = Image.open(io.BytesIO(image_bytes)).convert("RGB")

    result = predict(image)

    disease = result["disease"]
    confidence = result["confidence"]

    lang = request.headers.get("language", "en")
    info = disease_data.get(disease, {})
    lang_info = info.get(lang, info.get("en", {}))
    
    return {
    "disease": disease,
    "confidence": confidence,
    "status": "healthy" if disease == "Healthy" else "diseased",
    "diseaseName": disease.replace("_", " "),
    "summary": f"Detected {disease.replace('_',' ')} on the rice leaf.",
    "causes": lang_info.get("causes", []),
    "treatments": lang_info.get("treatment", []),
    "preventions": lang_info.get("precautions", [])
}