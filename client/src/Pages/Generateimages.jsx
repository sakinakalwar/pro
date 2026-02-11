import React, { useState } from "react";
import { Image as ImageIcon, Sparkles } from "lucide-react";

export default function AIImageGenerator() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("Realistic");
  const [isPublic, setIsPublic] = useState(false);
  const [generatedImage, setGeneratedImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const styles = [
    "Realistic",
    "Ghibli style",
    "Anime style",
    "Cartoon style",
    "Fantasy style",
    "3D style",
    "Portrait style",
  ];

  // 🔹 Image generation handler
  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);

    // simulate API delay
    setTimeout(() => {
      // ===== Option 1: Unsplash prompt-based =====
      // const randomImage = `https://source.unsplash.com/600x400/?${encodeURIComponent(prompt)}&sig=${Math.random()}`;

      // ===== Option 2: Picsum placeholder =====
      const randomImage = `https://picsum.photos/600/400?random=${Math.floor(Math.random()*1000)}`;

      setGeneratedImage(randomImage);
      setLoading(false);
    }, 1000); // 1 second delay for demo
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
        
        {/* LEFT PANEL */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="flex items-center gap-2 text-xl font-semibold mb-4">
            <Sparkles className="text-green-500" />
            AI Image Generator
          </h2>

          {/* Prompt */}
          <label className="text-sm font-medium text-gray-600">
            Describe Your Image
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe what you want to see in the image..."
            className="w-full mt-2 p-3 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none border-gray-300"
            rows={4}
          />

          {/* Styles */}
          <div className="mt-4">
            <p className="text-sm font-medium text-gray-600 mb-2">Style</p>
            <div className="flex flex-wrap gap-2">
              {styles.map((item) => (
                <button
                  key={item}
                  onClick={() => setStyle(item)}
                  className={`px-4 py-1.5 rounded-full text-sm 
                    ${style === item
                      ? "bg-green-500 text-white border-green-500"
                      : "bg-white hover:bg-gray-100"
                    }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Public Toggle */}
          <div className="flex items-center gap-3 mt-5">
            <input
              type="checkbox"
              checked={isPublic}
              onChange={() => setIsPublic(!isPublic)}
              className="w-4 h-4 accent-green-500"
            />
            <span className="text-sm text-gray-600">
              Make this image Public
            </span>
          </div>

          {/* Generate Image Button */}
          <button
            onClick={handleGenerate}
            disabled={!prompt || loading}
            className="w-full mt-6 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-medium transition "
          >
            <ImageIcon size={18} />
            {loading ? "Generating..." : "Generate Image"}
          </button>
        </div>

        {/* RIGHT PANEL */}
        <div className="bg-white rounded-xl shadow p-6 flex flex-col">
          <h2 className="flex items-center gap-2 text-lg font-semibold mb-4">
            <ImageIcon className="text-green-500" />
            Generated image
          </h2>

          <div className="flex-1 flex flex-col items-center justify-center border-2 rounded-lg text-gray-400 p-3">
            {generatedImage ? (
              <img
                src={generatedImage}
                alt="Generated"
                className="max-h-80 object-contain rounded-lg"
              />
            ) : (
              <>
                <ImageIcon size={40} />
                <p className="mt-2 text-sm text-center">
                  Enter a topic and click <br />
                  <span className="font-medium">“Generate image”</span> to get started
                </p>
              </>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
