import { Link } from "react-router-dom"
export const Navbar=()=>{
    return (
    <nav className="w-full max-w-4xl flex justify-between py-4 mb-10">
        <h1 className="text-xl font-bold text-indigo-600">HateSpeech AI</h1>
        <div className="flex gap-6 text-gray-600">
            <Link to="/">Home</Link> 
            <Link to="/about">About</Link> 
            <Link to="/docs">Docs</Link> 
        </div>
      </nav>)

    
}