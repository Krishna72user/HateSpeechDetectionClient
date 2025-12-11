import React from "react";

export const  Docs=()=> {
  return (
    <div className="p-6 max-w-4xl mx-auto text-gray-800">
      <h1 className="text-4xl font-bold mb-6">📘 Hate Speech Detection API – Documentation</h1>

      <p className="text-lg mb-6">
        This document explains how to use the official API of the Hate Speech Detection backend.
        The API provides two main routes for single and batch predictions.
      </p>

      {/* Overview */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">🔍 Overview</h2>
        <p>
          The API accepts text input and returns whether each input contains hate speech.
          It performs binary classification: <strong>Hate Speech</strong> or <strong>Not Hate Speech</strong>.
        </p>
      </section>

      {/* Base URL */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">🌐 Base URL</h2>
        <div className="bg-gray-100 p-4 rounded-xl font-mono text-sm">https://your-backend-url.com/api</div>
      </section>

      {/* Route 1 */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">📩 1. POST /predict_one</h2>
        <p className="mb-3">Send a single text to classify.</p>

        <h3 className="text-lg font-semibold mb-1">📤 Request Body</h3>
        <div className="bg-gray-900 text-gray-100 p-4 rounded-xl font-mono text-sm">
{`{
  "text": "I hate you"
}`}
        </div>

        <h3 className="text-lg font-semibold mt-4 mb-1">📥 Sample Response</h3>
        <div className="bg-gray-900 text-gray-100 p-4 rounded-xl font-mono text-sm">
{`{
  "query": "I hate you",
  "predicton": "HATE SPEECH"
}`}
        </div>
      </section>

      {/* Route 2 */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">📩 2. POST /predict_many</h2>
        <p className="mb-3">Send an array of text strings to classify all at once.</p>

        <h3 className="text-lg font-semibold mb-1">📤 Request Body</h3>
        <div className="bg-gray-900 text-gray-100 p-4 rounded-xl font-mono text-sm">
{`[
  "I hate you",
  "Have a nice day",
  "You are stupid"
]`}
        </div>

        <h3 className="text-lg font-semibold mt-4 mb-1">📥 Sample Response</h3>
        <div className="bg-gray-900 text-gray-100 p-4 rounded-xl font-mono text-sm">
{`[
  { "query": "I hate you", "label": "HATE SPEECH" },
  { "query": "Have a nice day", "label": "NOT HATE SPEECH" },
  { "query": "You are stupid", "label": "HATE SPEECH" }
]`}
        </div>
      </section>

      {/* Example JS */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">💻 Example Usage (JavaScript)</h2>
        <div className="bg-gray-900 text-gray-100 p-4 rounded-xl font-mono text-sm overflow-x-auto">
{`// Predict One
await fetch("https://backend-url.com/api/predict_one", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ text: "You are amazing" })
});

// Predict Many
await fetch("https://backend-url.com/api/predict_many", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify([
    "You are great",
    "I hate you",
    "What a beautiful day"
  ])
});`}
        </div>
      </section>

      {/* Errors */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">⚠️ Error Responses</h2>
        <div className="bg-gray-900 text-gray-100 p-4 rounded-xl font-mono text-sm mb-4">
{`{
  "error": "Text field is required"
}`}
        </div>

        <div className="bg-gray-900 text-gray-100 p-4 rounded-xl font-mono text-sm">
{`{
  "error": "Array of strings required"
}`}
        </div>
      </section>

      <footer className="mt-10 text-center text-gray-500">Made with ❤️ by Krishna Laha</footer>
    </div>
  );
}
