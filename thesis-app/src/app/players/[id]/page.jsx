import { players } from "@/lib/players";

export default async function PlayerProfile({ params }) {
    // 1. Next.js gives us the ID from the URL
    const { id } = await params;

    // 2. Find the player in your central lib/players.js file
    // We use Number(id) because URL parameters are always strings
    const player = players.find((p) => p.id === Number(id));

    if (!player) return <h1>Player not found!</h1>;

    return (
        <div style={{ padding: "50px" }}>
            <h1>{player.name}'s Profile</h1>
            <hr />
            <p>Position: {player.position}</p>
            <p>Age: {player.age}</p>
            {/* You can add more specific details here later */}
        </div>
    );
}