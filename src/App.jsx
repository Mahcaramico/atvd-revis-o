
import {useState} from "react"

export function App() {
  const [n1, setN1] = useState(0)
  const [n2, setN2] = useState(0)
  const [resultado, setResultado] = useState(0)
  const [jaCalculei, setJaCalculei] = useState(false)

  function somar(e) {
   e.preventDefault()
    setResultado(n1 + n2)

    if(jaCalculei === false){
      setJaCalculei(true)
    }
  }


  return (
   <main>

    <form action="">
    <input type="number" placeholder='Primeiro numero' onChange={(e) => setN1 (e.target.valueAsNumber)}/>
    <input type="number" placeholder='Segundo numero' onChange={(e) => setN2 (e.target.valueAsNumber)}/>

   <button onClick={somar}> Somar</button>
    </form>

    {jaCalculei && <p>Resultado: {resultado}</p> }
   </main>
  )
}