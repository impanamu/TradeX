import Pricing from "./Pricing.jsx";
import Stats from "./Stats.jsx";
import Education from "./Education.jsx";
import Hero from "./Hero.jsx";
import Awards from "./Awards.jsx";

import OpenAccount from "../OpenAccount.jsx";
import Navbar from "../Navbar.jsx";
import Footer from "../Footer.jsx";

function HomePage() {
    return (
        <>
            <Hero />
            <Awards />
            <Stats />
            <Pricing />
            <Education />
            <OpenAccount />
        </>
    );
}

export default HomePage;