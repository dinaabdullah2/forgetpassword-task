
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import ForgetPasssword from "@/components/ForgetPassword/ForgetPasssword";


export default function Home() {


  return (
    <div className="min-h-screen flex flex-col ">
      <Navbar />
     
   <ForgetPasssword />

   <Footer />
    </div>
  );
}
