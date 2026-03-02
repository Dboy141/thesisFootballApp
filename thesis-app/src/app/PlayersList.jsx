import PlayerCard from "./PlayerCard";
import { players } from "../lib/players";

export default function PlayersList() {
    return (
        <div className="page">
            <h1 className="playersHeader">PLAYERS LIST</h1>
            <div className="playersGrid">
                {players.map((p) => (
                    <PlayerCard
                        key={p.id}
                        id={p.id}
                        name={p.name}
                        age={p.age}
                        position={p.position}
                    />
                ))}
            </div>
        </div>
    );
}