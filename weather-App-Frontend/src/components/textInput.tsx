import { useState } from "react";

interface TextInputProps{
    placeholder: string;
    id: string;
    name: string;
}



export function TextInput(props: TextInputProps){

    function handleChange(value){
  
}

    const{placeholder, id, name}= props
    const [city, setCity] = useState('')
    return(
        <>
       
           <input type="text" placeholder={placeholder}  id={id} name={name} />
       
        </>
    )
}