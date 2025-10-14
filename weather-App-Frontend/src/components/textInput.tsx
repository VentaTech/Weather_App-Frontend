//import { useState } from "react";
 export interface OnChangeParams{
    value: string; 
    name: string;
    //e: React.ChangeEvent<HTMLInputElement>
}

interface TextInputProps{
    placeholder: string;
    id: string;
    name: string;
    onChange: (params: OnChangeParams)=> void;
}



export function TextInput(props: TextInputProps){

    
  
     

    const{placeholder, id, name, onChange}= props
    return(
        <>
       
           <input type="text" placeholder={placeholder}  id={id} name={name} onChange={(e)=>onChange({ name: e.target.name, value: e.target.value})}/>
        
        </>
    )
}