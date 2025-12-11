import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify';
import React, { useState } from "react";
export const Home =()=>{
    const [text, setText] = useState("");
      const [loading, setLoading] = useState(false);
      const [result, setResult] = useState(null);
    
      const analyzeText = async () => {
        if (!text.trim()) return;
    
        setLoading(true);
        setResult(null);
        const base_url = import.meta.env.VITE_BACKEND
        // Replace with your backend API
        try {
          const response = await axios.post( `${base_url}api/predict_one`, {
            text
          },{headers:{
            "Content-Type":"application/json"
          }});
          const data = response.data;
          setResult(data.prediction); // "hate" or "not_hate"
          setLoading(false);
          toast.success('Analyze successful', {
              position: "top-right",
              autoClose: 5000,
              hideProgressBar: false,
              closeOnClick: false,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              theme: "light",
              });
          
        } catch (error) {
          toast.error('An error occurred', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            });
        }
        setLoading(false)
      };
    
    return (<div className="w-full max-w-2xl bg-white p-8 rounded-2xl shadow-md">
        <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        />
        <h2 className="text-3xl font-semibold text-center mb-2">
          Hate Speech Detector
        </h2>
        <p className="text-center text-gray-600 mb-6">
          Paste text below to check if it's hateful
        </p>

        {/* Textarea */}
        <textarea
          className="w-full h-40 p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          placeholder="Type or paste the message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        ></textarea>

        {/* Button */}
        <button
          onClick={analyzeText}
          disabled={loading}
          className="w-full mt-4 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Analyze"}
        </button>

        {/* Result */}
        {result && (
          <div
            className={`mt-6 p-4 text-center text-lg font-semibold rounded-xl 
            ${
              result === "HATE SPEECH"
                ? "bg-red-100 text-red-600"
                : "bg-green-100 text-green-600"
            }`}
          >
            {result === "HATE SPEECH" ? "❗ Hate Speech Detected" : "✔ No Hate Speech Found"}
          </div>
        )}
      </div>)
}