import Footer from "./Footer";
import Hero from "./Hero";
import ProductFeatures from "./ProductFeatures";
import Services from "./Services";
import Chat from "./Chat";
import CustomerRating from "./CustomerRating";
import Store from "./Store";
import MobileApp from "./MobileApp";

export default function Home() {
  return (
    <div className="container">
      <div className="inner_container rounded-[70px]">
        <Hero />

        <ProductFeatures />

        <Services />
      </div>

      <Chat />

      <div className="bg-[#FCF8F2] p-[100px] pb-[50px]">

       <MobileApp />

        <Store />

        <CustomerRating />
      </div>

      

      <Footer />
    </div>
  );
}
