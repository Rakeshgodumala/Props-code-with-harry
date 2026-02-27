import { createContext, useState } from "react";

export const CountContext = createContext();




export const CountProvider = ({children}) => {

  const [count, setcount] = useState(0)
  const increment = ()=> setcount((prev)=> prev + 1)
  const decrement = () => {
    setcount((prev)=> prev - 1)
  }
  return (
    <CountContext.Provider  value={{count, increment, decrement}}>{children}</CountContext.Provider>
  )
}
