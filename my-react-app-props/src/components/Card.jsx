// import React from 'react'

// import "./Card.css" 
// const Card = ({title, des}) => {
//   return (
//     <div  className="card-item">
//       <h1>{title} </h1>
  
    
//       <p>{des}</p>
     
//     </div>
//   )
// }

// export default Card 




import React, { useContext } from "react";
import "./Card.css";
import { CountContext } from "../context/CountContext";

const Card = ({ id, title, des }) => {
  const { count, increment, decrement } = useContext(CountContext);

  return (
    <div className="card-item">
      {/* For Card 6 → dynamic title & description */}
      {id === "6" ? (
        <>
          <h1>Card {6 + count}</h1>
          <p>Description of card {6 + count}</p>

          <div className="counter-controls">
            <button onClick={decrement}>Decrease</button>
            <br />
            <span>{count}</span>
            <br />
            <button onClick={increment}>Increase</button>
          </div>
        </>
      ) : (
        // For other cards → static title & description
        <>
          <h1>{title}</h1>
          <p>{des}</p>
        </>
      )}
    </div>
  );
};

export default Card;
