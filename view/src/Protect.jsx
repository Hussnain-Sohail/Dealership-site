import { Link } from "react-router-dom"
import { useContext, useEffect, useState } from "react";
import { tokenProvider } from "./TokenProvider";

function Protect({ children }) {
    const [authorized, setAuthorized] = useState(false);

    const { token, setToken } = useContext(tokenProvider);
    const getNewAccessToken = async () => {
        try {
            // already have a valid token no need to send request
            if (token)
                authorized = true;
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
    }
    );

    return authorized === true ? children : <div id="container"><h1>OOPS!</h1><h1>Access Denied</h1><Link to='/'><button>Click to go back</button></Link></div>
}

export default Protect