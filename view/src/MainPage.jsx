import { useState, useContext } from "react"
import { Link } from "react-router-dom"
import styles from "./css/MainPage.module.css"
import { tokenProvider } from "./TokenProvider.jsx"
import { useNavigate } from "react-router-dom"

function MainPage() {

    const [bikes, setBikes] = useState([]);
    const [result, setResult] = useState("");
    const [logOutResult, setLogOutResult] = useState("");
    const { token, setToken } = useContext(tokenProvider);
    const navigate = useNavigate();

    const getBikeContents = async () => {
        try {
            const request = await fetch("http://localhost:3500/bikes", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (!request.ok)
                setResult("Could not send Request!");
            else {
                const response = await request.json();
                setResult(response.message);
                setBikes(response.bikes);
            }
        }
        catch (error) {
            console.error(error);
            setResult("Could not send Request!");
        }
    }

    const logOut = async () => {
        try {
            const request = await fetch("http://localhost:3500/myaccount/logout", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                }
            });

            if (!request.ok)
                setLogOutResult("Could not Log Out");
            else {
                setToken("");
                setLogOutResult("Logging out..");
                setTimeout(() => { navigate('/') }, 1000);
            }
        }
        catch (error) {
            console.error(error);
            setLogOutResult("Could not Log Out");
        }
    }

    return (
        <div id={styles.container}>
            <div id={styles.menu}>
                <div id={styles.user_operations}>
                    <h1>Menu</h1>
                    <Link to="/myaccount">
                        <button>My Account</button><br />
                    </Link>
                    <Link to="/myorders">
                        <button>My Orders</button><br />
                    </Link>
                    <Link to="/mycart">
                        <button>Cart</button><br />
                    </Link>
                    <button onClick={logOut}>Log Out</button><br />
                    {logOutResult && <p>{logOutResult}</p>}
                </div>
            </div>

            <div id={styles.bike}>
                {result && <h1>{result}</h1>}

                {bikes.map((bike, index) => {
                    <div className={styles.bike_card} id={index}>
                        <img src={bike.Image_Public_URL} alt="Bike Image" />
                        <p>Company: {bike.Company}</p>
                        <p>Name: {bike.Name}</p>
                        <Link to={`/bike-name/${bike.Name}`}>
                            <button className={styles.button}>See more</button>
                        </Link>
                    </div>
                })};
            </div>

        </div >
    );
}

export default MainPage