import { useParams } from "react-router-dom";
import { useState } from "react";

function ShowBikeDetails() {
    const { name } = useParams();
    const [bike, setBike] = useState();
    const [result, setResult] = useState("");

    const getBikeDetails = async () => {
        try {
            const request = await fetch("http://localhost:3500", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "applications/json",
                }
            });

            if (!request.ok)
                setResult("Unable to get Bike Details");
            else {
                const response = await request.json();
                setResult(response.message);
                setBike(response.bike);
            }

        }
        catch (error) {
            console.error(error);
            setResult("Unable to get Bike Details");
        }
    }

    return (
        <div>
            <img src={bike.Image_Public_URL} alt="Bike Image" />
            <p>Company: {bike.Company}</p>
            <p>Name: {bike.Name}</p>
            <p>Top Speed: {bike.TopSpeed}</p>
            <p>Price: {bike.Price}</p>
            <p>Horse Power: {bike.HorsePower}</p>
            <p>Engine: {bike.Engine}</p>
            <p>{bike.UnitsAvailable > 0 ? "In Stock" : "Out of Stcok"}</p>
            {bike.UnitsAvailable > 0 && <button>Purchase</button>}
        </div>
    )
}

export default ShowBikeDetails;