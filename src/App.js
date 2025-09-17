import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import './App.css';
import Header from "./components/Header";
import Footer from "./components/Footer";
import Routing from "./Routing";
import { createContext, useState } from "react";

export const loginstatus = createContext();

function App() {
    const [login, setlogin] = useState(false);
    return (
        <loginstatus.Provider value={{ login, setlogin }}>
            <div className="App">
                <Header/>
                <Routing/>
                <Footer/>
            </div>
        </loginstatus.Provider>
    );

}

export default App;
