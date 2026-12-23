import { Player, players } from "@/db/schema";
import { connection } from "next/server";
import { JSX } from "react/jsx-runtime";
import { authenticate } from "../api/authenticate";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import StyledBody from "./styled-body";

type Target<T> = (player: Player, request: T) => Promise<JSX.Element>; 
export type Params<T> = {
    params: Promise<T>
}

export async function Base<T>(f: Target<T>, request: T) {
    await connection();
    
    const user = await authenticate();
    if (user === null || user.player_id === null) redirect("/login");

    const data = (await db.select().from(players).where(eq(players.id, user.player_id)))[0];
    if (data === undefined) redirect("/login");

    return <StyledBody inner={await f(data, request)} faction={data.faction}></StyledBody>
}