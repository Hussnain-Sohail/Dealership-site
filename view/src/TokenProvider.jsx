import { createContext, useState } from "react";

const tokenProvider = createContext();

function TokenProvider({ children }) {
    const [token, setToken] = useState("");

    return (
        <tokenProvider.Provider value={{ token, setToken }}>
            {children}
        </tokenProvider.Provider>
    )
}

export { tokenProvider };
export default TokenProvider