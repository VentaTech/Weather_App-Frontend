import { MyButton } from "./button";
import { TextInput } from "./textInput";
import { useState } from "react";
import { DailyWeather ,DisplayDailyWeatherProps} from "../pages/dailyWeather";
import { useNavigate } from "react-router-dom";
import { OnChangeParams } from "./textInput";


export interface Response{
    success: boolean;
    message: string;
    temperature: string;
    humidity: string;
    pressure: string;
}

export function Form(){

const navigate = useNavigate()

    const [city, setCity] = useState('')
    const[viewSpan, setviewSpan] = useState('')
const [temperature, settemperature] = useState('')
const [humidity, sethumidity] = useState('')
const [pressure, setpressure] = useState('')

function handleInputChange(params: OnChangeParams){
console.log(params.value)
console.log(params.name)
}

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
      
       
        const dataInfo: DisplayDailyWeatherProps = {
       humidity: data.humidity,
    pressure: data.pressure,
    city: city,
    viewSpan: viewSpan,
    temperature: data.temperature
        }

        console.log(dataInfo)
      navigate("/DailyWeather", { state: dataInfo })
       
     }
   }catch(error){
    console.error('Error frm server', error)
    throw error
   }

    }
   
    return(
        <>
      
        <form>
            <TextInput 
            placeholder="city" id="city" name="city" onChange={handleInputChange}
            /> <br />
            <TextInput
            placeholder="viewSpan" id="viewSpan" name="viewSpan" onChange={handleInputChange}
            /> <br />
            <MyButton name="Submit" 
            /> <br /> <br/>

            {/* <input type="text" onChange={(e)=>handleCityChange(e.target.value)} /> <br />
             <input type="text" onChange={(e)=>handleViewSpanChange(e.target.value)} /> <br />
           
            <button  onClick={(e)=>{
                e.preventDefault()
                handleSubmit()
            }}>Submit</button> <br />  <br /> */}
           
      
        </form>
        </>
    )
}

