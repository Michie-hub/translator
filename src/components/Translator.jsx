import React, { useState } from "react";
import axios from "axios";

export default function Translator() {
  const [text, setText] = useState("");
  const [translated, setTranslated] = useState("");
  const [language, setLanguage] = useState("es"); // default Spanish

 
const translateText = async () => {
  try {
    const options = {
      method: "GET",
      url: "https://translated-mymemory.p.rapidapi.com/api/get",
      params: {
        q: text,
        langpair: `en|${language}`,
      },
      headers: {
        "x-rapidapi-key": "e0c7583c17mshba0174a25b58f32p13aae8jsn783370617e52",
        "x-rapidapi-host": "translated-mymemory.p.rapidapi.com",
      },
    };

    const response = await axios.request(options);
    setTranslated(
      response.data?.responseData?.translatedText || "Translation unavailable"
    );
  } catch (err) {
    console.error("Translation API error:", err);
    setTranslated("Error translating text");
  }
};


  return (
    <div className="p-6 max-w-md mx-auto bg-white shadow-md rounded mt-6">
      <h2 className="text-xl font-bold mb-4">Text Translator</h2>
      <textarea
        className="w-full p-2 border rounded"
        placeholder="Enter text in English"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <select
        className="mt-2 p-2 border rounded w-full"
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >
        <option value="es">Spanish</option>
        <option value="fr">French</option>
        <option value="de">German</option>
      </select>
      <button
        onClick={translateText}
        className="mt-2 bg-blue-500 text-white p-2 rounded w-full hover:bg-blue-600"
      >
        Translate
      </button>
      {translated && <p className="mt-4 font-medium">Translated: {translated}</p>}
    </div>
  );
}
