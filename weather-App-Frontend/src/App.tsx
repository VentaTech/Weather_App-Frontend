import './App.css'
import { Form } from './components/form'
import { DailyWeather } from './pages/dailyWeather'
import { BrowserRouter , Routes, Route } from 'react-router-dom'
import { Home } from './pages/home'



function App() {
  

  return (
    <BrowserRouter>
     
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/form" element={<Form/>}/>
        <Route path="/DailyWeather" element={<DailyWeather/>}/>
      </Routes>
    
    </BrowserRouter>
  )
  
}

export default App
