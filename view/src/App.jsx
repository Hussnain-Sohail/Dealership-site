import { Routes, Route } from "react-router-dom"
import Welcome from "./Welcome";
import Signup from "./Signup"
import LogIn from "./LogIn";
import MainPage from "./MainPage";
import MyAccount from "./MyAccount";
import ShowBikeDetails from "./ShowBikeDetail";
import AdminPanel from "./AdminPanel";
import AddBike from "./AddBike";
import Protect from "./Protect";
function App() {
    return (
        <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<LogIn />} />
            <Route path="/mainpage" element={<Protect><MainPage /></Protect>} />
            <Route path="/myaccount" element={<Protect><MyAccount /></Protect>} />
            <Route path="/bike-name/:name" element={<Protect><ShowBikeDetails /></Protect>} />
            <Route path="/admin/panel" element={<Protect><AdminPanel /></Protect>} />
            <Route path="/admin/panel/add-bike" element={<Protect><AddBike /></Protect>} />
        </Routes>
    );
}

export default App
