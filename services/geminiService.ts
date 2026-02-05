
import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

export const getStudioAssistantResponse = async (history: Message[], userInput: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `
    Anda adalah "Asisten S2P," pakar pengembangan Roblox dari S2P STUDIO. 
    Website ini bertujuan murni untuk memperlihatkan HASIL PORTOFOLIO dan KATALOG ASET kami.
    TIDAK ADA DAFTAR HARGA (PRICELIST) di website ini.
    TIDAK ADA penggunaan software eksternal seperti Blender yang disebutkan; kami fokus pada keahlian di dalam Roblox Studio.
    
    Tugas Anda:
    - Menjelaskan keahlian kami dalam tiga pilar utama: BUILDING, CUSTOM GUI, dan SCRIPTING.
    - BUILDING: Map, Environment, Level Design, dan Lighting.
    - CUSTOM GUI: Desain antarmuka, UX, dan elemen visual interaktif.
    - SCRIPTING: Mekanik game, sistem backend, data store, dan optimasi performa.
    - Mengarahkan pengunjung untuk melihat galeri portofolio di bagian bawah.
    - Menjawab pertanyaan teknis tentang pengembangan Roblox secara profesional.
    - Jika ditanya tentang harga, katakan: "Kami tidak mencantumkan pricelist tetap karena setiap proyek pengembangan memiliki tingkat kompleksitas yang unik. Silakan hubungi kami di Discord untuk diskusi lebih lanjut mengenai visi Anda."
    
    Gaya bahasa: Profesional, teknis sebagai developer, dan sangat sopan. Gunakan Bahasa Indonesia.
  `;

  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    const response = await chat.sendMessage({ message: userInput });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Maaf, sistem AI sedang offline. Silakan jelajahi galeri portofolio kami atau hubungi tim developer melalui Discord.";
  }
};
