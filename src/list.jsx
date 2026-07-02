import "./App.css";
import { useState } from "react";
function List() {
  const [lists, setLists] = useState([
    { id: 0, nom: "maxime" },
    { id: 1, nom: "Pelagie" },
    { id: 2, nom: "julie" },
    { id: 3, nom: "serge" },
    { id: 4, nom: "ali" },
    { id: 5, nom: "justine" },
    { id: 6, nom: "papin" },
    { id: 7, nom: "emile" },
    { id: 8, nom: "maxime" },
    { id: 9, nom: "patrick" },
  ]);
  const sup = (id) => {
    setLists(lists.filter((item) => item.id !== id));
  };
  return (
    <div>
      <ul>
        {lists.map((list) => (
          <li>
            {list.nom} <button onClick={() => sup(list.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default List;
