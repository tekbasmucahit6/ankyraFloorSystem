
import Header from "../components/header/Header";
import Routes from "../routes/MyRoutes";


export default function Layouts() {
  return (
    <div className="flex flex-col justify-start items-start">
      <div className="w-full">
        <Header />
      </div>
      <div className="w-full">
        <Routes />
      </div>
    </div>
  );
}
