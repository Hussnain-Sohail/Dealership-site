import { Link } from "react-router-dom"
import "./css/Welcome.css"
function Welcome() {
    return (
        <div id="container">
            <div id="welcome-container">
                <h1>Welcome</h1>
                <h1>Please Select</h1>

                <Link to="/signup">
                    <button className="link-button">Sign Up</button>
                </Link>
                <p>OR</p>
                <Link to="/login">
                    <button className="link-button">Log In</button>
                </Link>

            </div>
        </div>
    )
}

export default Welcome