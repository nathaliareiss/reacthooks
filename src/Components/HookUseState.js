import { useState } from "react"

const HookUseState = () => {
//1 useState
let userName ="Joao"

const [name,setName] = useState("MATHEUS")

const changeNames= () => {
    userName = 'Joao sousa'
    setName('Nath')
}


  return( <div>
        {/* 1 useState */}
        <h2>useState</h2>
        <p>Variavel: {userName}</p>
        <p>useState: {name}</p>
        <button onClick={changeNames}>Mudar nome!</button>
        <hr />



    </div>
  )
  
}

export default HookUseState