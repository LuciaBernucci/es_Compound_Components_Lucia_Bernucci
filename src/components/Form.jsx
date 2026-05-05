import Button from "./Button"
import Input from "./Input"

export default function Form({children}){
    return(
        <>
        {children}
        </>
    )

}

Form.Input=Input;
Form.Button=Button;