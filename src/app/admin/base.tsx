import { connection } from "next/server";
import { JSX } from "react/jsx-runtime";
import { authenticate } from "../api/authenticate";
import { redirect } from "next/navigation";

type Target<T> = (name: string, request: T) => Promise<JSX.Element>;

export async function Base<T>(f: Target<T>, request: T) {
    await connection();
    
    const user = await authenticate();
    if (user === null || user.player_id !== null) redirect("/login");

    return await f(user.name, request);
}