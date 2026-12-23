import { Routes, Route } from "react-router-dom"
import Welcome from "./Welcome";
import Signup from "./Signup"
import LogIn from "./LogIn";
function App() {
    return (
        <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<LogIn />} />
        </Routes>
    );
}

export default App
