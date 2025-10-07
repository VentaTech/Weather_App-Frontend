import { MyButton } from "./button";
import { TextInput } from "./textInput";
import { useState } from "react";

interface Response{
    success: boolean;
    message: string;
}

export function Form(){

    const [city, setCity] = useState('')
    const[weatherData, setweatherData] = useState('')
const[viewSpan, setviewSpan] = useState('')

    function handleCityChange(cityValue: string){
setCity(cityValue)
console.log(city)
    }

    function handleViewSpanChange(viewSpanValue: string){
setviewSpan(viewSpanValue)
console.log(viewSpan)
    }

  async  function handleSubmit(){
    
         const url = `http://localhost:3000/formDetails?city=${city}&viewSpan=${viewSpan}`

   try{
     const response = await fetch(url,{
        method: 'GET',
        headers:{
            'Content-Type': 'application/json'
        },
     })
     const data = await response.json() as unknown as Response
    

     if(data.success){
        console.log('success')
        console.log(data.message)
        setweatherData(data.message)
     }
   }catch(error){
    console.error('Error frm server', error)
    throw error
   }

    }
   
    return(
        <>
        <p>{weatherData}</p>
        <form>
            {/* <TextInput 
            placeholder="city" id="city" name="city"
            /> <br />
            <TextInput
            placeholder="your name" id="name" name="name"
            /> <br />
            <TextInput
            placeholder="viewspan" id="viewspan" name="viewspan"
            /> <br /> <br/> */}
            <input type="text" onChange={(e)=>handleCityChange(e.target.value)} /> <br />
             <input type="text" onChange={(e)=>handleViewSpanChange(e.target.value)} /> <br />
           
            <button  onClick={(e)=>{
                e.preventDefault()
                handleSubmit()
            }}>Submit</button>
        </form>
        </>
    )
}
