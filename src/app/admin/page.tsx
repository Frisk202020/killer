import { db } from "@/db";
import { Base } from "./base"
import Content from "./content"
import { faction_targets, players } from "@/db/schema";
import { eq } from "drizzle-orm";
import { FACTIONS } from "@/db/data";

export const instant = false;

const Page = () => Base(async (name) => {
    const targets = FACTIONS.map(async (x) => ({
        faction: x,
        targets: await db.select({name: players.name, faction: players.faction})
            .from(faction_targets)
            .where(eq(faction_targets.faction, x))
            .innerJoin(players, eq(players.id, faction_targets.target))
    }));

    return <Content name={name} targets={await Promise.all(targets)}></Content>
}, null);

export default Page;