import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";


import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Loader from "./components/Loader";


import Home from "./pages/Home";
import Collection from "./pages/Collection";
import Ladies from "./pages/Ladies";
import Product from "./pages/Product";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import ScrollToTop from "./components/ScrollToTop";



function App() {


    const [loading, setLoading] = useState(true);



    useEffect(() => {

        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000);


        return () => clearTimeout(timer);

    }, []);



    if (loading) {
        return <Loader />;
    }



    return (

        <BrowserRouter>

            <ScrollToTop />

            <Navbar />


            <Routes>


                <Route
                    path="/"
                    element={<Home />}
                />


                <Route
                    path="/collection"
                    element={<Collection />}
                />


                <Route
                    path="/ladies"
                    element={<Ladies />}
                />


                <Route
                    path="/product/:id"
                    element={<Product />}
                />


                <Route
                    path="/about"
                    element={<About />}
                />


                <Route
                    path="/contact"
                    element={<Contact />}
                />


                <Route
                    path="/gallery"
                    element={<Gallery />}
                />


            </Routes>


            <Footer />


        </BrowserRouter>

    );

}


export default App;