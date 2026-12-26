import { useState } from "react"
import { Link } from "react-router-dom"
import styles from "./css/MainPage.module.css"

function MainPage() {

    const [bikes, setBikes] = useState([]);
    const [result, setResult] = useState("");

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


    return (
        <div id={styles.container}>
            <div id={styles.menu}>
                <div id={styles.user_operations}>
                    <h1>Menu</h1>
                    <h3>My Account</h3>
                    <h3>My Orders</h3>
                    <h3>Cart</h3>
                    <h3>Log Out</h3>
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

        </div>
    );
}

export default MainPage