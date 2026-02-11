import React, { useState, useRef } from "react";
import { Upload, Sparkles, Image as ImageIcon } from "lucide-react";

export default function ReviewResume() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
    }
  };

  const handleReviewResume = () => {
    // 🔹 future: resume review API call

    // ❌ clear states
    setFile(null);
    setPreview(null);

    // ❌ reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">

        {/* LEFT PANEL */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="flex items-center gap-2 text-xl font-semibold mb-4">
            <Sparkles className="text-orange-500" />
            Review Resume
          </h2>

          <label className="text-sm font-medium text-gray-600">
            Upload image
          </label>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full mt-2 block text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
          />

          <p className="text-xs text-gray-400 mt-1">
            Supports JPG, PNG, and other image formats
          </p>

          <button
            disabled={!file}
            onClick={handleReviewResume}
            className="w-full mt-6 flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-500 text-white py-3 rounded-lg font-medium transition"
          >
            <Upload size={18} />
            Review Resume
          </button>
        </div>

        {/* RIGHT PANEL */}
        <div className="bg-white rounded-xl shadow p-6 flex flex-col">
          <h2 className="flex items-center gap-2 text-lg font-semibold mb-4">
            <ImageIcon className="text-orange-500" />
            Processed Image
          </h2>

          <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed rounded-lg text-gray-400">
            {preview ? (
              <img
                src={preview}
                alt="Preview"
                className="max-h-80 object-contain"
              />
            ) : (
              <>
                <ImageIcon size={40} />
                <p className="mt-2 text-sm text-center">
                  Upload an image and click <br />
                  <span className="font-medium">“Review Resume”</span> to get started
                </p>
              </>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
