import { useEffect, useState } from "react";
import "./styles.css";
import divider from "./assets/images/pattern-divider-mobile.svg";
import icon from "./assets/images/icon-dice.svg";

export const AdviceGeneratorApp = () => {
  const url = `https://api.adviceslip.com/advice`;

  const [advice, setAdvice] = useState("");
  const [id, setId] = useState("");

  const getAdvice = async () => {
    try {
      const res = await fetch(url, { cache: "no-cache" });
      const data = await res.json();
      setAdvice(data.slip.advice);
      setId(data.slip.id);
    } catch (err) {
      console.error("Error fetching advice:", err);
    }
  };

  useEffect(() => {
    getAdvice();
  }, []);

  return (
    <div className="container">
      <div className="card">
        <p className="id">A D V I C E # {id}</p>
        <p className="advice">"{advice}"</p>
        <img src={divider} className="divider" alt="divider" />
      </div>

      <div className="circle" onClick={getAdvice}>
        <img src={icon} className="icon" alt="icon" />
      </div>
    </div>
  );
};
