import Footer from "./components/Footer";
import Header from "./components/Header";
import OurMission from "./components/homePage/OurMission";
import Slider from "./components/homePage/Slider";
import VirtualTour from "./components/homePage/VirtualTour";
import Welcome from "./components/homePage/Welcome";


export default function Home() {
  return (
    <div className="">
      <Header />
      <Slider />
      <Welcome />
      <VirtualTour />
      <OurMission />
      <Footer />
    </div>
  );
}
