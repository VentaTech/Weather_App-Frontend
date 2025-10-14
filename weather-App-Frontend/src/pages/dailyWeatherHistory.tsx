import '../App.css'
import { Link } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

export interface DailyHistoryProps{
    city: string;
    date: string;
    temperature: number;
    pressure: number;
    humidity: number;
    weatherTime: string;
}

export function DailyHistory(){
    
    const location = useLocation()

     const historydata = location.state 
     console.log('props',historydata)


    return(
        <>
        <h1>Weather Histories</h1> <br />

     {historydata.map((props: DailyHistoryProps, index: number)=> (
        <div key={index} >
        <div className='historiespanel'>
        <h3 className='weatherHistoryCity'>City: {props.city}</h3>
        <h3 className='weatherHistoryCity'>Date: {props.date}</h3>
         <br /> <hr /> 
         <h4 className='weatherTime'>Time Taken: {props.weatherTime}</h4>
         <p>Temperature <span className='historyTexts'>{props.temperature}</span></p> <br />
         <p>Humidity <span className='historyTexts'>{props.humidity}</span></p> <br />
         <p>Pressure <span className='historyTexts'>{props.pressure}</span></p>

        </div> 
        </div>
        ))}
        <br />

        <Link to="/">Go back</Link>
        </>
    )
}