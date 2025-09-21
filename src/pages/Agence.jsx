import Page1 from "../components/agence/Page1";
import Page2 from "../components/agence/Page2";
import Page3 from "../components/agence/Page3";
import "./Agence.css";
import Contact from "./Contact";

const Agence = () => {
  return (
    <div className="parent h-fit w-screen pt-[0.1px] overflow-x-hidden bg-white">
      <Page1 />
      <Page2 />
      <Page3 />
      <Contact />
    </div>
  );
};

export default Agence;
