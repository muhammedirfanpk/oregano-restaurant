import Image from "next/image";
import Navbar from "./components/Navbar";
import Hero from "./sestions/Hero";
import About from "./sestions/About";
import Specials from "./sestions/Specials";
import Reserve from "./sestions/Reserve";
import Footer from "./components/Footer";


export default function Home() {
  return (
   <main>
    <Navbar/>
    <Hero/>
    <About/>
    <Specials/>
    <Reserve/>
    <Footer/>
   </main>
  );
}
