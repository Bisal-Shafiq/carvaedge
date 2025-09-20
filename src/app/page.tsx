import About from "../../component/About";
import AboutUs from "../../component/About";
import Contectus from "../../component/Contectus";
import HomeSection from "../../component/HomeSection";
import Products from "../../component/Products";




export default function Home() {
  return (

    
   <div>
    <link rel="stylesheet"href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css"/>
    <HomeSection />
    
    <Products/>

    <About/>

    <Contectus/>

    


   </div>
  );
}
