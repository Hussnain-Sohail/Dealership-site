import { Link } from "react-router-dom"
import { useContext, useEffect, useState } from "react";
import { tokenProvider } from "./TokenProvider";
import styles from "./css/Protect.module.css"

function Protect({ children }) {
    const [authorized, setAuthorized] = useState(false);

    let { token, setToken } = useContext(tokenProvider);
    const getNewAccessToken = async () => {
        try {
            // already have a valid token no need to send request
            if (token)
                setAuthorized(true)
            else {
                const request = await fetch("http://localhost:3500/newaccesstoken", {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                    },
                });

                if (request.ok) {
                    const response = await request.json();
                    setToken(response.accessToken);
                    setAuthorized(true);
                }

            }
        }
        catch (error) {
            console.error(error);
        }
    }
    useEffect(() => {
        getNewAccessToken();
    }, []
    );

    return authorized === true ? children : <div id={styles.parent}><div id={styles.container}><h1>OOPS!</h1><h1>Access Denied</h1><Link to='/'><button id={styles.protect_button}>Click to go back</button></Link></div></div>
}

export default Protect