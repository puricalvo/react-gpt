import type { ImageToTextResponse } from "../../interfaces/image-to-text.response";

export const imageToTextUseCase = async (file: File, prompt: string) => {
  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("prompt", prompt);

    const resp = await fetch(`${import.meta.env.VITE_GPT_API}/extract-text-from-image`, {
      method: "POST",
      body: formData,
    });

    if (!resp.ok) {
      throw new Error("Error al extraer texto de la imagen");
    }

    const data = await resp.json() as ImageToTextResponse;
    return data; // data tendrá la misma estructura que tu backend devuelve
  } catch (error) {
    console.error("Error en imageToTextUseCase:", error);
    return null;
  }
};

