import "./style.css"

import { CSSProperties } from "react";
import { JSX } from "react/jsx-runtime";

export default function ObjectInFront({ object, enabled } : { object: JSX.Element, enabled: boolean }) {
    const style: CSSProperties = {
        width: "100vw",
        paddingLeft: "5vw",
        paddingRight: "5vw",
        position: "fixed"
    };

    if (!enabled) {
        style.opacity = "0";
        style.pointerEvents = "none";
    }
    

    return <div className="object-in-front" style={style}>
        {object}
    </div>
}