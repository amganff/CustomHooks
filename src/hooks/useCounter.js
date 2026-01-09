import { useState } from "react"

//Puedo configurarlo para que reciba un valor inicial,es decir va a sumar o restar por ese valor, sino se pasa nada puedo dejarlo por default que se sume 1
// Puedo configurarlo para que el decrement reciba o no negativos
export const useCounter = ( initialValue=0) => {

    const [counter, setCounter] = useState(initialValue)

   const increment = (val =1) => {
    setCounter(counter+val)
   }
   const reset = () => {
    setCounter(initialValue)
   }
   const decrement = (val=1 ,allowNegative = true) => {
    if(!allowNegative && counter<1) return
    setCounter(counter-val)
   }

  return {
    counter,
    increment,
    reset,
    decrement
  }
}
