import { useState, useContext, useEffect } from "react";
import { tokenProvider } from "./TokenProvider";

function MyAccount() {
    const [account, setAccount] = useState(null);
    const [result, setResult] = useState("");
    const { token } = useContext(tokenProvider);

    const getAccountInfo = async () => {
        try {
            console.log("function called");

            const request = await fetch("http://localhost:3500/myaccount", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "authorization": `Bearer ${token}`,
                }
            });

            if (!request.ok) {
                setResult("Could not get Account Information");
            }
            else {
                const response = await request.json();
                setResult(response.message);
                setAccount(response.account);
                console.log("function ended");
            }
        }
        catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        getAccountInfo();
    }, []);

    return (
        <div>
            <h1>My Account</h1>
            {result && <h1> {result}</h1>}
            {account !== null && <div>
                <p>Name {account.Name}</p>
                <p>Age {account.Age}</p>
                <p>Account Created On {account.AccountCreatedAt}</p>
                <p>Total orders {account.Orders.length}</p>
            </div>}
        </div >
    )
}

export default MyAccount;
