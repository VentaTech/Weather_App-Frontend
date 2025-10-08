import '../App.css'
import { Link } from 'react-router-dom';
import { Form } from '../components/form';
import { Response } from '../components/form';
import { useLocation, useNavigate } from 'react-router-dom';

export interface DisplayDailyWeatherProps{
    temperature?: string;
    humidity?: string;
    pressure?: string;
    city?: string;
    viewSpan?: string;
}

export function DailyWeather(){
         
          const location = useLocation()
          //const navigateData = useNavigate()
          const props = location.state as DisplayDailyWeatherProps
         console.log(props)
    return(
        <>
        
        <h1>Weather for {props.city} in a {props.viewSpan}</h1> <hr /> <br />
       <p className='displayWeatherPanels'>Humidity: {props.humidity}</p> <br />
       <p className='displayWeatherPanels'>Temperature: {props.temperature}</p> <br />
       <p className='displayWeatherPanels'>Pressure: {props.pressure}</p> <br />  <br />

     <Link to="/Form" >Go back</Link> 
        </>
    )
}