import React, { useState, useCallback } from "react";

export default function RandomString() {
  const [string, setString] = useState("");

  const generateString = useCallback(() => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    for (let i = 0; i < 10; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setString(result);
  }, []);

  return (
    <div className="p-6 max-w-md mx-auto bg-white shadow-md rounded mt-6">
      <h2 className="text-xl font-bold mb-4">Random String Generator</h2>
      <button
        onClick={generateString}
        className="bg-green-500 text-white p-2 rounded w-full hover:bg-green-600"
      >
        Generate Random String
      </button>
      {string && <p className="mt-4 font-medium">Random String: {string}</p>}
    </div>
  );
}
