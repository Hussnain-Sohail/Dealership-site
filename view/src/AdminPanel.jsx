import { Link } from "react-router-dom"
import styles from "./css/AdminPanel.module.css"
function AdminPanel() {
    return (
        <div id={styles.parent}>
            <div id={styles.container}>
                <h1>Welcome Admin</h1>
                <h2>Please Select</h2>
                <Link to="/admin/panel/add-bike">
                    <button className={styles.button}>Add New Bike</button>
                </Link>
                <Link to="/admin/panel/remove-bike">
                    <button className={styles.button}>Remove Bike</button>
                </Link>
            </div>
        </div>
    )
}

export default AdminPanel;