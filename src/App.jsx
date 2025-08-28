import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Navbar from "./components/navbar/Navbar";
import Hero from "./components/hero/Hero";
import About from "./components/about/About";
import Mywork from "./components/mywork/Mywork";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/Footer";


function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Navbar></Navbar>
      <Hero></Hero>
      <About></About>
      <Mywork></Mywork>
      <Contact></Contact>
      <Footer></Footer>
    </>
  );
}

export default App;
