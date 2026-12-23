"use client"

import "../globals.css";
import "./style.css";

import { Faction, faction_colors, prefers_dark } from "@/db/data";
import { Nav, NAV_HEIGHT } from "./nav";
import { JSX, useEffect, useState } from "react";
import Icon from "@/components/icon";
import ObjectInFront from "@/components/object-in-front/object-in-front";
import FileInput from "@/components/file-input";

interface Target {
    name: string,
    faction: Faction
}

interface FactionTargets {
    faction: Faction,
    targets: Target[]
}

export default function Content({
    name, targets
} : {
    name: string, targets: FactionTargets[]
}) {
    const [dark, setDark] = useState(false);
    const [inFront, setInFront] = useState<JSX.Element | null>(null);
    const feedback = useState("");

    useEffect(() => setDark(prefers_dark()), []);

    return <>
        {inFront === null ? <></> : <ObjectInFront object={inFront} enabled={true}></ObjectInFront>}
        <div className="center-column" style={{
            height: `calc(100vh - ${NAV_HEIGHT})`,
            overflowY: "scroll"
        }}>
            <p style={{fontSize: "30px"}}>Bienvenue, {name} !</p>
            <p style={{fontSize: "20px"}}><u>Modération des cibles</u></p>

            {targets.map((x) => {
                const colors = faction_colors(x.faction, dark);

                return targets.length === 0 
                    ? <p>Les {x.faction} n'ont plus de cibles.</p> 
                    : <div key={`${x.faction}.targets`} style={{
                        backgroundColor: colors["background-secondary"],
                        color: colors.color,
                        border: "1vw solid",
                        borderRadius: "20px",
                        margin: "3vw",
                        padding: "1vw",
                        width: "80vw"
                    }}>
                        <p>Cibles des {x.faction}</p>
                        {x.targets.map((y, i) => <div 
                            className="center-column" 
                            key={`${x.faction}.targets.${i}`}
                            style={{marginTop: "2.5vh", marginBottom: "2.5vh"}}
                        >
                            <div style={{display: "flex", marginBottom: "1vh"}}>
                                <Icon name="skull" style={{marginRight: "5vw"}}></Icon>
                                <p>{y.name}</p>
                            </div>
                            <div style={{
                                display: "flex",
                                justifyContent: "space-around",
                                width: "95%"
                            }}>
                                {([
                                    ["Revendiquer", <>
                                        <Icon 
                                            name="cancel" action={() => setInFront(null)}
                                            style={{
                                                position: "absolute",
                                                top: "2%",
                                                right: "2%"
                                            }}
                                        ></Icon>
                                        <p>Vous allez tuer <u>{y.name}</u> pour les <u>{x.faction}</u>. Remplissez ces informations avant de continuer.</p>

                                        <form className="center-column space-between">
                                            <input type="text" name="killer" placeholder="nom du tueur" required={true}></input>
                                            <FileInput 
                                                id="proof" required={true} label="preuve d'assassinat" 
                                                accept={["webp", "png", "jpeg"].map((x) => `image/${x}`)}
                                                feedback={feedback}
                                            ></FileInput>
                                            <button type="submit">Envoyer</button>
                                        </form>
                                    </>],

                                    ["Remplacer", <>
                                        <p>Confirmez vous vouloir remplacer <u>{y.name}</u> parmi les cibles des <u>{x.faction}</u> ?</p>
                                        <div style={{width: "80%", display: "flex", justifyContent: "space-around"}}>
                                            <button>Continuer</button>
                                            <button onClick={() => setInFront(null)}>Annuler</button>
                                        </div>
                                    </>],

                                    ["Supprimer", <>
                                        <p>Confirmez vous vouloir supprimer <u>{y.name}</u> des les cibles des <u>{x.faction}</u> ?</p>
                                        <div style={{width: "80%", display: "flex", justifyContent: "space-around"}}>
                                            <button>Continuer</button>
                                            <button onClick={() => setInFront(null)}>Annuler</button>
                                        </div>
                                    </>]
                                ] as const).map(([label, object], j) => <button
                                    key={`${y.faction}.targets.${i}.${j}`}
                                    style={{
                                        backgroundColor: colors["background-objects"],
                                        color: colors.color,
                                        borderColor: colors.color
                                    }}
                                    onClick={() => setInFront(<div className="center-column space-between" style={{
                                        backgroundColor: "var(--background-secondary)",
                                        padding: "3vw",
                                        border: "1vw solid",
                                        borderRadius: "20px",
                                        marginTop: "5vh",
                                        position: "relative"
                                    }}>
                                        {object}
                                    </div>)}
                                >{label}</button>)}
                            </div>
                        </div>)}
                    </div>
            })}

            <Nav></Nav>
        </div>
    </>;
}