import { Routes, Route } from "react-router-dom"
import Welcome from "./Welcome";
import Signup from "./Signup"
import LogIn from "./LogIn";
import MainPage from "./MainPage";
import ShowBikeDetails from "./ShowBikeDetail";
import Protect from "./Protect";
function App() {
    return (
        <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<LogIn />} />
            <Route path="/mainpage" element={<Protect><MainPage /></Protect>} />
            <Route path="/bike-name/:name" element={<Protect><ShowBikeDetails /></Protect>} />
        </Routes>
    );
}

export default App
