// import React from 'react'
import { lazy } from "react";
import NavBar from "./components/NavBar.jsx";
import Hero from "./components/Hero.jsx";
import LazyMount from "./components/LazyMount.jsx";
// import ProductViewer from "./components/ProductViewer.jsx";
import gsap from 'gsap';
import {ScrollTrigger} from "gsap/all";
import Showcase from "./components/Showcase.jsx";
import Highlights from "./components/Highlights.jsx";
// import Features from "./components/Features.jsx";
import Performance from "./components/Performance.jsx";
import Footer from "./components/Footer.jsx";

gsap.registerPlugin(ScrollTrigger)
const ProductViewer = lazy(
    () => import("./components/ProductViewer.jsx")
);

const Features = lazy(
    () => import("./components/Features.jsx")
);

const App = () => {
    return (
        <main>
            <NavBar />
            <Hero />
            <LazyMount
                minHeight="100dvh"
                rootMargin="600px"
            >
            <ProductViewer />
            </LazyMount>
            <Showcase />
            <Performance />
            <LazyMount
                minHeight="110dvh"
                rootMargin="1000px"
            >
            <Features />
            </LazyMount>
            <Highlights />
            <Footer />
        </main>
    )
}
export default App

