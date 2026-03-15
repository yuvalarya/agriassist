import { DiseaseAnalysis } from "../types";

export const analyzeRiceLeaf = async (
  base64Image: string
): Promise<DiseaseAnalysis> => {

  // Convert base64 → file
  const byteCharacters = atob(base64Image);
  const byteNumbers = new Array(byteCharacters.length);

  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }

  const byteArray = new Uint8Array(byteNumbers);
  const blob = new Blob([byteArray], { type: "image/jpeg" });

  const formData = new FormData();
  formData.append("file", blob, "leaf.jpg");

  // 🔥 CALL FASTAPI BACKEND
  const response = await fetch(
  "http://127.0.0.1:8000/predict",
  {
    method: "POST",
    body: formData,
    headers: {
      language: document.documentElement.lang === "hi" ? "hi" : "en"
    }
  }
);

  if (!response.ok) {
    throw new Error("Backend prediction failed");
  }

  const data: DiseaseAnalysis = await response.json();
return data;
};