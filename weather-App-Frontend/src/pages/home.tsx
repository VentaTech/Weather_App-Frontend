import '../App.css'
import { Link } from 'react-router-dom'

export function Home(){

    return(
        <>
        <h1>Hello From Home page</h1> <br />

           <h2>Daily Weather</h2> <br />
          <div className='Linkpanel'>
         <Link to="/formCurrent">Search Current Daily Weather</Link>  
         <Link to="/formHistory">Search History Daily Weather</Link> 
         </div>   <br /> 

          <hr />
         <h2>Weekly Weather</h2> <br /> 
         <div className='Linkpanel'>
            <Link to="/formCurrent">Search Current Weekly Weather</Link>
            <Link to="/formHistory">Search History Weekly Weather</Link>   
        </div>  
        </>
    )
}