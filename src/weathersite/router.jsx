import {createBrowserRouter} from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Weather from "./Weather";
const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />
    },
    {
        path: "/home",
        element: <Home />
    },
    {
        path: "/about",
        element: <About />  
    },
    {
        path: "/weather",
        element: <Weather />
    },

])
export default router