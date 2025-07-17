// app/api/generate-product-details-from-image/route.ts
import { GoogleGenerativeAI, HarmBlockThreshold, HarmCategory, GenerationConfig } from "@google/generative-ai";
import { NextResponse } from "next/server";

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
  throw new Error("GEMINI_API_KEY is not defined in .env.local");
}

const genAI = new GoogleGenerativeAI(API_KEY);

export async function POST(req: Request) {
  try {
    const { imageUrl, fieldsToGenerate } = await req.json();

    if (!imageUrl) {
      return NextResponse.json({ message: "Image URL is required" }, { status: 400 });
    }
    if (!fieldsToGenerate || !Array.isArray(fieldsToGenerate) || fieldsToGenerate.length === 0) {
      return NextResponse.json({ message: "At least one field to generate is required" }, { status: 400 });
    }
    
    // Usa el modelo Gemini 1.5 Pro o Gemini Pro Vision para análisis de imagen
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" }); // O "gemini-pro-vision"

    // Construye el prompt dinámicamente según los campos solicitados
    const fieldList = fieldsToGenerate.map((field: string) => `- ${field}`).join('\n');

    const prompt = `Analyze the image of this mountain gear product. Generate the following product details in JSON format. If you can't infer a field, omit it or use a reasonable default if it's a numeric field (e.g., 0 for stock or price if there's no indication):

${fieldList}

Additional considerations:
- **name**: A descriptive and appealing name for the product.
- **brand**: If the brand is visible or can be inferred, include it. Otherwise, suggest a generic brand such as "ClimbGear" or "Montañista Pro".
- **description**: A small and compelling description highlighting its features and intended use.
- **details**: Include (2–3 paragraphs) any visible details such as materials, dimensions, or special features.
- **price**: A suggested price in USD (numbers only).
- **stock**: A suggested stock quantity.

Expected output format: JSON.
Example output (only if all fields are requested):
{
  "name": "Alpine Hiking Backpack 60L",
  "brand": "ClimbGear",
  "description": "Ideal for multi-day expeditions, this backpack offers exceptional capacity and unmatched comfort.",
  "details": "Ideal for multi-day expeditions, this backpack offers exceptional capacity and unmatched comfort. Made from tear- and water-resistant materials, it features multiple compartments and an advanced adjustment system that evenly distributes weight, reducing fatigue. Includes pole and ice axe holders, plus a quick-access bottom compartment for a sleeping bag. Perfect for demanding mountaineers and hikers.",
  "price": 249.99,
  "stock": 35,
}
`;


    // Función auxiliar para obtener el tipo de dato de la imagen
    const getMimeType = (url: string) => {
      const extension = url.split('.').pop()?.toLowerCase();
      switch (extension) {
        case 'jpeg':
        case 'jpg': return 'image/jpeg';
        case 'png': return 'image/png';
        case 'gif': return 'image/gif';
        case 'webp': return 'image/webp';
        default: return 'application/octet-stream'; // Tipo genérico si no se reconoce
      }
    };

    const imagePart = {
      inlineData: {
        data: Buffer.from(await (await fetch(imageUrl)).arrayBuffer()).toString('base64'),
        mimeType: getMimeType(imageUrl),
      },
    };
    
    const parts = [
      { text: prompt },
      imagePart,
    ];

    const result = await model.generateContent({
      contents: [{ role: "user", parts }],
      generationConfig: {
        responseMimeType: "application/json", // Solicitar directamente JSON
      },
    });
    
    const response = result.response;
    const text = response.text(); // Esto ya debería ser JSON si responseMimeType es respetado

    // Intentar parsear el JSON. Gemini 1.5 Pro con responseMimeType es más fiable,
    // pero aún así es buena práctica tener un fallback.
    let productDetails;
    try {
      productDetails = JSON.parse(text.trim());
    } catch (parseError) {
      console.error("Error parsing Gemini response:", parseError);
      // Fallback si Gemini devuelve texto adicional o un JSON mal formado
      const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/);
      if (jsonMatch && jsonMatch[1]) {
        productDetails = JSON.parse(jsonMatch[1]);
      } else {
        throw new Error("Could not parse Gemini response as JSON.");
      }
    }

    return NextResponse.json(productDetails);
  } catch (error: any) {
    console.error("Error generating product details from image:", error);
    return NextResponse.json(
      { message: "Failed to generate product details from image", error: error.message },
      { status: 500 }
    );
  }
}