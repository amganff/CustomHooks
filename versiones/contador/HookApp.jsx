
// Importante cuando uso componentes de bootstrap tengo que cambiar de class a ClassName que es la nomenclatura propia de React
//Shift + alt + f ordena el codigo

import { CounterApp } from "./components/CounterApp"

//hr es linea divisoria
export const HookApp = () => {
  return (
    <>
      <h1>APLICACION de HOOKS</h1>
      <hr />

      <CounterApp />
    </>

  )
}
