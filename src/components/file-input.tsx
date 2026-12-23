import { Dispatch } from "react";
import Icon from "./icon";

export default function FileInput({ 
    id, accept, required, label, feedback 
} : { 
    id: string, accept: string[], required: boolean, label: string, 
    feedback: [string, Dispatch<string>]
}) {
    return <>
        <label htmlFor={id} className="input-file-label" style={{display: "flex"}}>
            <Icon name="upload" style={{margin: "0", marginRight: "1vw"}}></Icon>
            {label}
        </label>
        <p>{feedback[0] === "" ? "" : `Déposé : ${feedback[0]}`}</p>
        <input 
            id={id} type="file" name={id} accept={accept.join(", ")} required={required} 
            onChange={(ev) => {
                console.log("hello")
                if (ev.target.files && ev.target.files[0])
                    feedback[1](ev.target.files[0].name);
                }
            }

            onFocus={() => {}}
            
            onInvalid={() => {
                console.log("invalid")
                feedback[1]("Champ obligatoire")
            }}></input>
    </>;
}   