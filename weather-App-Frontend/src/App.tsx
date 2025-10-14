import './App.css'
import { Form } from './components/form'
import { DailyWeather } from './pages/dailyWeather'
import { BrowserRouter , Routes, Route } from 'react-router-dom'
import { Home } from './pages/home'
import { HistoryForm } from './components/historyForm'
import { DailyHistory } from './pages/dailyWeatherHistory'
import { DisplayWeeklyData } from './pages/weeklyWeather'




function App() {
  

  return (
    <BrowserRouter>
     
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/formCurrent" element={<Form/>}/>
        <Route path="/DailyWeather" element={<DailyWeather/>}/>
        <Route path="/formHistory" element={<HistoryForm/>}/>
        <Route path="/DailyWeatherHistory" element={<DailyHistory/>}/>
        <Route path="/weeklyweather" element={<DisplayWeeklyData/>}/>
       
      </Routes>
    
    </BrowserRouter>
  )
  
}

export default App
