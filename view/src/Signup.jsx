import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom"
import { tokenProvider } from "./TokenProvider";
import styles from "./css/Signup.module.css"

function Signup() {
    const [name, setName] = useState('');
    const [age, setAge] = useState(0);
    const [password, setPassword] = useState('');
    const [result, setResult] = useState('');
    const { setToken } = useContext(tokenProvider);
    const navigate = useNavigate();

    const getName = (event) => {
        setName(event.target.value);
    }

    const getAge = (event) => {
        setAge(Number(event.target.value));
    }

    const getPassword = (event) => {
        setPassword(event.target.value);
    }

    const sendRequest = async (event) => {
        try {
            const request = await fetch("http://localhost:3500/signup", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name, age, password }),
            });

            const response = await request.json();
            if (request.ok) {
                setResult(response.message);
                setToken(response.accessToken);
                setTimeout(() => { navigate("/mainpage"); }, 1000)
            } else
                setResult(response.message);
        }
        catch (error) {
            console.error(error);
            setResult("Could not send request");
        }
    }

    return (
        <div id={styles.signin_container}>
            <div id={styles.signin}>
                <h1>Sign Up</h1>
                <h1>Welcome</h1>

                <input type="text" onChange={getName} required placeholder="Enter Name" className={styles.input_field} /><br />

                <input type="number" onChange={getAge} required min={18} placeholder="Enter Age" className={styles.input_field} /><br />

                <input type="text" onChange={getPassword} required placeholder="Enter Password" className={styles.input_field} /><br />

                <button onClick={sendRequest} id={styles.submit}>Send Request</button>

                {result.length !== 0 && <h3>{result}</h3>}
            </div>
        </div>
    )
}

export default Signup