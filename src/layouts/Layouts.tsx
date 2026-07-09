
import Header from "../components/header/Header";
import Navbar from "../components/navbar/Navbar";
import Routes from "../routes/MyRoutes";


export default function Layouts() {
  return (
    <div className="flex flex-col justify-start items-start w-full h-full">
      <div className="w-full">
        <Header />
      </div>
      <div className="w-full flex justify-center items-center h-full">
        <div className="w-1/7 h-full">
          <Navbar />
        </div>
        <div className="w-6/7 h-full">
          <Routes />
        </div>
      </div>
    </div>
  );
}
