import { MyButton } from "./button";
import { TextInput } from "./textInput";
import { useState } from "react";
import type { DisplayDailyWeatherProps } from "../pages/dailyWeather";
import { useNavigate } from "react-router-dom";
import type { OnChangeParams } from "./textInput";
import type { WeeklyWeatherData } from "../pages/weeklyWeather";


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
// const [temperature, settemperature] = useState('')
// const [humidity, sethumidity] = useState('')
// const [pressure, setpressure] = useState('')

function handleInputChange(params: OnChangeParams){

   
    console.log(params.value)
    console.log(params.name)
    if (params.name === "city") {
        setCity(params.value)
    } else if (params.name === "viewSpan") {
        setviewSpan(params.value)
    }
}

//     function handleCityChange(cityValue: string){
// setCity(cityValue)
// console.log(city)
//     }

//     function handleViewSpanChange(viewSpanValue: string){
// setviewSpan(viewSpanValue)
// console.log(viewSpan)
//     }

  async  function handleSubmit(){

    if (viewSpan === 'day'){
    
         const url = `http://localhost:3000/formDetails?city=${city.toLowerCase()}&viewSpan=${viewSpan}`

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

    if(viewSpan === 'week'){

        const url = `http://localhost:3000/formDetails?city=${city.toLowerCase()}&viewSpan=${viewSpan}`

        try{
            const response = await fetch(url,{
                method: 'GET',
                headers:{
                    'Content-Type': 'application/json'
                },
            })

            const data = await response.json()
            console.log('data', data)
            const weeklyWeather = data.days.map((day: WeeklyWeatherData)=>({
              datetime: day.datetime,
              city: city,
              temperature: day.temperature,
              windspeed: day.windspeed,
              humidity: day.humidity,
            }))

            console.log('map infodays', weeklyWeather)
            navigate('/weeklyweather', {state: weeklyWeather})
        }catch(error){
            console.error(error)
            throw error
        }
    }
    }
   
    return(
        <>
      <h1>Search Current Weather</h1>
        <form>
            <TextInput 
            placeholder="city" id="city" name="city" onChange={handleInputChange}
            /> <br /> <br />
            <TextInput
            placeholder="viewSpan" id="viewSpan" name="viewSpan" onChange={handleInputChange}
            /> <br /> <br />
            <MyButton name="Submit" 
            onClick={(e)=>{
                e.preventDefault()
                handleSubmit()
            }}
            /> <br /> <br/>
        
        </form>
        </>
    )
}

