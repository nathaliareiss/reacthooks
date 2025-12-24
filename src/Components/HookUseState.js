import { useState } from "react"

const HookUseState = () => {
//1 useState
let userName ="Joao";

const [name,setName] = useState("MATHEUS")

const changeNames= () => {
    userName = 'Joao sousa';
    setName('Nath');

    console.log(userName)
}
console.log(name)
//UseState com input
const [age, setAge] = useState (18)

const handleSubmit = (e) =>{
   e.preventDefault()
    //envio de API
    console.log(age)
}

  return( <div>
        {/* 1 useState */}
        <h2>useState</h2>
        <p>Variavel: {userName}</p>
        <p>useState: {name}</p>
        <button onClick={changeNames}>Mudar nome!</button>
        {/*2 input no useState */}
        <p>Digite a sua idade:</p>
    
        <form onSubmit={handleSubmit}>
            <input 
            type="text"
            value={age}
            onChange={(e)=>setAge(e.target.value)}/>
            <input type ="submit" value ='Enviar'></input>
        </form>
        
        <p>Voce tem {age} anos</p>
        <hr />

    </div>
  )
  
}

export default HookUseState