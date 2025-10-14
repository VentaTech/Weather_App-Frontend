import '../App.css'
import { Link } from 'react-router-dom'
import { useLocation } from 'react-router-dom'
import { colors } from '../constants';

export interface WeeklyWeatherData{
    temperature: string;
    humidity: string;
    city: string;
    datetime: string;
    windspeed: string;
}

export function DisplayWeeklyData(){
    const location = useLocation()
    const weeklyData = location.state 

    return(
        <>
        <h1>Weekly Forcast for 15 days</h1>
        {weeklyData.map((props: WeeklyWeatherData, index:number)=>(
         <div key={index}  style={{color: colors.mainText, backgroundColor: colors.mainBg}}>
            <h3  style={{color: colors.mainBg, backgroundColor: colors.border}}>City:   {props.city}</h3>
            <h3>Dtae: {props.datetime}</h3>
            <h4>Temperature: {props.temperature}</h4>
            <h4>Humidity: {props.humidity}</h4>
            <h4>WindSpeed: {props.windspeed}</h4> <br /> <hr /> <br />
         </div>
        ))}

        <Link to="/">Go Home</Link>
        </>
    )

}