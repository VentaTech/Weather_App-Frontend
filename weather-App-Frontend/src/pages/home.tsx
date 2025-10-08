import '../App.css'
import { Link } from 'react-router-dom'

export function Home(){

    return(
        <>
        <h1>Hello From Home page</h1> <br />

         <Link to="/form">Go to Form</Link>        
        </>
    )
}