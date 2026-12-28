import { useState, useContext } from "react";
import { tokenProvider } from "./TokenProvider";
import styles from "./css/AddBike.module.css"

function AddBike() {
    const [companyName, setCompanyName] = useState("");
    const [bikeName, setBikeName] = useState("");
    const [topSpeed, setTopSpeed] = useState(0);
    const [price, setPrice] = useState(0);
    const [horsePower, setHorsePower] = useState(0);
    const [engine, setEngine] = useState("");
    const [unitsAvailable, setUnitsAvailable] = useState(0);
    const [imagePath, setImagePath] = useState("");
    const [password, setPassword] = useState("");
    const [result, setResult] = useState("");

    const { token } = useContext(tokenProvider);

    const getStringInput = (setter) => {
        return (event) => {
            setter(event.target.value);
        }
    }

    const getIntegerInput = (setter) => {
        return (event) => {
            setter(Number(event.target.value));
        }
    }

    const handleImage = (event) => {
        const image = event.target.files[0];
        const fileReader = new FileReader();
        fileReader.onload = () => {
            setImagePath(fileReader.result);
        }
        fileReader.readAsDataURL(image);
    }

    const sendRequest = async () => {
        try {
            const request = await fetch("http://localhost:3500/admin/add-bike", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "authorization": `Bearer ${token}`,
                },
                body: JSON.stringify({ companyName, bikeName, topSpeed, price, horsePower, engine, unitsAvailable, imagePath, password })
            });

            if (!request.ok)
                setResult("Could not send request");
            else {
                const response = await request.json();
                setResult(response.message);
            }
        }
        catch (error) {
            console.error(error);
            setResult("Could not send request");
        }
    }

    return (
        <div>
            <div id={styles.container}>
                <input type="text" placeholder="Company Name" onChange={getStringInput(setCompanyName)} required className={styles.input} /><br />
                <input type="text" placeholder="Bike Name" onChange={getStringInput(setBikeName)} required className={styles.input} /><br />
                <input type="number" placeholder="Top Speed" onChange={getIntegerInput(setTopSpeed)} required className={styles.input} /><br />
                <input type="number" placeholder="Price" onChange={getIntegerInput(setPrice)} required className={styles.input} /><br />
                <input type="number" placeholder="Horse Power" onChange={getIntegerInput(setHorsePower)} required className={styles.input} /><br />
                <input type="number" placeholder="Units Available" onChange={getStringInput(setCompanyName)} required className={styles.input} /><br />
                <input type="file" placeholder="Image" required accept="image/*" onChange={handleImage} className={styles.input} /><br />
                <input type="password" placeholder="Password" onChange={getStringInput(setPassword)} required className={styles.input} /><br />
            </div>
            <button onClick={sendRequest} id={styles.button}>Add Bike</button>
            {result && <h3>{result}</h3>}
        </div>
    )
}

export default AddBike;