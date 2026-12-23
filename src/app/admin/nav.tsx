import Icon from "@/components/icon";
import { IconName } from "@/db/data";

export const NAV_HEIGHT = "20vw";

const nav: [IconName, string][] = [
    ["home", "/admin"]
] as const;

export const Nav = () => <div id="nav" style={{
    display: "flex",
    position: "fixed",
    bottom: "0px",
    width: "100vw",
    justifyContent: "center"
}}>
    {nav.map(([ico, link], i) => <button key={`nav.${i}`} style={{
        height: NAV_HEIGHT,
        border: "solid .5vw",
        borderRadius: "0",
        flex: "1 1 0px"
    }} onClick={() => window.location.href = link}><Icon name={ico} style={{fontSize: "12vw"}}></Icon></button>)}
</div>