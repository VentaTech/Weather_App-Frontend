import "../App.css";


interface ButtonProps {
  name: string;
  color?: string;
  borderRadius?: number;
  type?: 'submit'| 'button' | 'reset'
}

export function MyButton(props: ButtonProps) {
  return (
    <button
      className="myButton"  type={props.type}
      style={{ backgroundColor: `${props.color || "blue"}`, borderRadius: `${props.borderRadius || 5 }px`}}
   
   >
      {props.name}
    </button>
  );
}

