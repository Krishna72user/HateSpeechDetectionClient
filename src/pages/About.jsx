import React from "react";

export const  About = ()=> {
  return (
    <div className="p-6 max-w-4xl mx-auto text-gray-800">
      <h1 className="text-4xl font-bold mb-4">ℹ️ About Hate Speech Detector</h1>

      <p className="text-lg mb-6">
        The Hate Speech Detector is an AI-powered tool designed to identify whether a
        given text contains hate speech. Built with a lightweight machine learning
        model, the system offers fast and reliable binary classification — simply
        <strong>Hate Speech</strong> or <strong>Not Hate Speech</strong>.
      </p>

      {/* Mission */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">🎯 Our Mission</h2>
        <p>
          Hate speech harms online communities. Our mission is to create accessible and
          efficient AI tools that help promote safe communication on the internet.
        </p>
      </section>

      {/* Features */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">✨ Key Features</h2>
        <ul className="list-disc ml-6 space-y-2">
          <li>⚡ Ultra-fast detection powered by a trained ML model</li>
          <li>🎯 Simple binary output (Hate / Not Hate)</li>
          <li>🧹 Aggressive text cleaning and preprocessing</li>
          <li>🌐 Ready for integration into websites, apps, and moderation systems</li>
          <li>🔌 REST API support for developers</li>
        </ul>
      </section>

      {/* Technology */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">🛠️ Technology Stack</h2>
        <ul className="list-disc ml-6 space-y-2">
          <li>Node.js + FastAPI Backend</li>
          <li>Machine Learning Model (TensorFlow )</li>
          <li>React Frontend UI</li>
          <li>Custom Preprocessing Pipeline</li>
        </ul>
      </section>

      {/* Developer */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">👨‍💻 Developer</h2>
        <p>
          This project is built by <strong>Krishna Laha</strong>, a passionate full-stack
          developer with experience in React, Node.js, machine learning, and building AI
          tools for real-world applications.
        </p>
      </section>

      {/* Vision */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">🔮 Vision</h2>
        <p>
          The future goal is to enhance the model to detect multiple toxicity levels,
          integrate multilingual support, and provide safer online experiences across all
          digital platforms.
        </p>
      </section>

      <footer className="mt-10 text-center text-gray-500">
        Made with ❤️ by Krishna Laha
      </footer>
    </div>
  );
}
