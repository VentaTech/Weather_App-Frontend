import "../App.css";


interface ButtonProps {
  name: string;
  color?: string;
  borderRadius?: number;
  type?: 'submit'| 'button' | 'reset'
  onClick: (e: React.MouseEvent<HTMLButtonElement>)=> void
}

export function MyButton(props: ButtonProps) {
  return (
    <button
      className="myButton"  type={props.type} onClick={props.onClick}
      style={{ backgroundColor: `${props.color || "black"}`, borderRadius: `${props.borderRadius || 5 }px`}}
   
   >
      {props.name}
    </button>
  );
}

