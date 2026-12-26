import { useState } from "react"
import { Link } from "react-router-dom"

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
        <div>
            <div id="user-operations">
            </div>

            <div id="bikes">
                {result && <h1>{result}</h1>}

                {bikes.map((bike, index) => {
                    <div className="bike-card" id={index}>
                        <img src={bike.Image_Public_URL} alt="Bike Image" />
                        <p>Company: {bike.Company}</p>
                        <p>Name: {bike.Name}</p>
                        <Link to={`/bike-name/${bike.Name}`}>
                            <button>See more</button>
                        </Link>
                    </div>
                })};
            </div>

        </div>
    );
}

export default MainPage