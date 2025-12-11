import {Routes,Route} from 'react-router-dom'
import { Navbar } from "./components/Navbar";
import { Home } from './pages/Home';
import {About} from './pages/About'
import {Docs} from './pages/Docs'
import axios from 'axios';
function App() {
  setInterval(async()=>{
    const response =await axios.get(import.meta.env.VITE_BACKEND)
  },10*60*1000)
  return (
    
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-5">
      
      {/* Navbar */}
      <Navbar/>
      {/* Main Container */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/docs" element={<Docs />} />
      </Routes>

      {/* Footer */}
      <p className="mt-10 text-gray-500"> © 2025 HateSpeech Detector AI</p>
    </div>
  );
}

export default App;
