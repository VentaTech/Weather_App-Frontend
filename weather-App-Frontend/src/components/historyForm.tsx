import '../App.css'
import { MyButton } from './button'
import { TextInput } from './textInput'
import type { OnChangeParams } from './textInput'
import {  useState } from 'react'
import { useNavigate } from 'react-router-dom'
import  type { DailyHistoryProps } from '../pages/dailyWeatherHistory'


export function HistoryForm(){

    const navigate = useNavigate()

    const [city, setcity] = useState('')
    const [viewSpan, setviewSpan] = useState('')
    const [date, setdate] = useState('')

    function handleInputChange(params: OnChangeParams){
    console.log(params.value)
    console.log(params.name)
    if(params.name === 'city'){
        setcity(params.value)
    }
    if(params.name === 'viewSpan'){
        setviewSpan(params.value)
    }
    if(params.name === 'date'){
        setdate(params.value)
    }
    }

    
      async  function handleSubmit(){
        
             const url = `http://localhost:3000/weatherHistory?city=${city.toLowerCase()}&viewSpan=${viewSpan}&date=${date}`
    
             try{
                const response = await fetch(url,{
                    method: 'GET',
                    headers:{
                        'Content-Type': 'application/json'
                    }
                })
                const data = await response.json()
                console.log(data)

                if(data.success === true){
                
                    city.toLowerCase();
                   const  weatherTimedata = data.data.history.map((time: DailyHistoryProps)=> ({
                    city: city,
                    date: time.date,
                    temperature: time.temperature,
                    pressure: time.pressure,
                    humidity: time.humidity,
                    weatherTime: time.weatherTime

                   }));

                   console.log('weatheritemshistory', weatherTimedata)
                   navigate("/DailyWeatherHistory" , {state : weatherTimedata})
                    
                }
             }catch(error){
                console.error('Error',error)
                throw error
             }
        }
    

    return(
        <>
        <h1>Search History Weather Information</h1>
         <h2>Shows upto 7 days Ago</h2> 
         <br />
       <form>
         <TextInput
        placeholder='city'
        id='city'
        name='city'
        onChange={handleInputChange}
        />  <br /> <br />

       <TextInput
       placeholder='viewspan (day/week)'
       name='viewSpan'
       id='viewSpan'
       onChange={handleInputChange}
       /> <br />   <br />

       <TextInput
       placeholder='date formate(yy/mm/dd)'
        name='date'
        id='date'
        onChange={handleInputChange}
       />  <br /> <br /> <br />
      

       <MyButton
       name='Submit'
       onClick={(e) => {
        e.preventDefault();
        handleSubmit();
       }}
       />
       </form> <br /> <br />


        </>
    )
}