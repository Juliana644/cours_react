import { useState } from "react";
import "./App.css"; // Pour les styles
function Myapp() {
  //changer le nom
  const [name, setName] = useState("sergio");
  //conteur
  const [count, setCount] = useState(0);

  const addCount = () => {
    setCount(count + 1);
  };
  // décompteur
  const substratecount = () => {
    setCount(count - 1);
  };
  //changer le nom
  const handleclick = () => {
    if (name == "sergio") {
      setName("julie");
    } else if (name == "julie") {
      setName("sergio");
    }
  };

  return (
    <div>
      <h1>{count} Conteur.</h1>
      <button onClick={addCount}>changer</button>
      <button onClick={substratecount}>decount</button>
    </div>
  );
}
export default Myapp;
