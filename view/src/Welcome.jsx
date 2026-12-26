import { Link } from "react-router-dom"
import styles from "./css/Welcome.module.css"

function Welcome() {
    return (
        <div id={styles.container}>
            <div id={styles.welcome_container}>
                <h1>Welcome</h1>
                <h1>Please Select</h1>

                <Link to="/signup">
                    <button className={styles.link_button}>Sign Up</button>
                </Link>
                <p>OR</p>
                <Link to="/login">
                    <button className={styles.link_button}>Log In</button>
                </Link>

            </div>
        </div>
    )
}

export default Welcome