import { useState, useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { tokenProvider } from "./TokenProvider";
import styles from "./css/MyAccount.module.css"

function MyAccount() {
    const [account, setAccount] = useState(null);
    const [result, setResult] = useState("");
    const [deleteAccount, setDeleteAccount] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const [deleteResult, setDeleteResult] = useState("");
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");

    const { token, setToken } = useContext(tokenProvider);
    const navigate = useNavigate();

    const getName = (event) => {
        setName(event.target.value);
    }

    const getPassword = (event) => {
        setPassword(event.target.value);
    }

    const getAccountInfo = async () => {
        try {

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
                setIsAdmin(response.isAdmin);
            }
        }
        catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        getAccountInfo();
    }, []);

    const deleteMyAccount = async () => {
        try {
            const request = await fetch("http://localhost:3500/myaccount/delete", {
                method: "DELETE",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "authorization": `Bearer ${token}`,
                }, body: JSON.stringify({ name, password }),
            });

            const response = await request.json();

            if (!request.ok)
                setDeleteResult(response.message);
            else {
                setToken("");
                setDeleteResult(response.message);
                setTimeout(() => { navigate("/") }, 1000);
            }
        }
        catch (error) {
            console.error(error);
            setDeleteResult("Could no delete Account");
        }
    }


    return (
        <div id={styles.parent}>
            {result && <h1> {result}</h1>}
            <div id={styles.container}>
                <h1>My Account</h1>
                {account !== null && <div>
                    <h3>Name: {account.Name}</h3>
                    <h3>Age: {account.Age}</h3>
                    <h3>Account Created On: {account.AccountCreatedAt}</h3>
                    <h3>Total orders: {account.Orders.length}</h3>
                    <button onClick={() => setDeleteAccount(true)} className={styles.button}>Delete Account</button><br />
                    {isAdmin && <Link to="/admin/panel"><button className={styles.button}>Admin Panel</button><br /></Link>}

                    {deleteAccount && <input className={styles.input} type="text" placeholder="Enter Name" onChange={getName} required />}
                    <br />
                    {deleteAccount && <input className={styles.input} type="password" placeholder="Enter Password" onChange={getPassword} required />}
                    {deleteAccount && <button onClick={() => setDeleteAccount(false)} className={styles.button}>Cancel</button>}
                    {deleteAccount && <button onClick={() => deleteMyAccount()} className={styles.button}>Submit</button>}
                    {deleteResult && deleteAccount && <h3>{deleteResult}</h3>}
                </div >}
            </div >
        </div>
    )
}

export default MyAccount;
