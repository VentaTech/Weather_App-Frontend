interface DisplayDailyWeatherProps{
    message: string;
}

export function DailyWeather({message}:DisplayDailyWeatherProps){
 
    return(
        <>
        <h1>The message: {message}</h1>
        </>
    )
}