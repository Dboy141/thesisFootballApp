import Link from "next/link";

export default function PlayerCard({ id, name, age, position }) {
    if (!id) {
        return (
            <Link href="/PlayersList" style={{ textDecoration: "none", color: "inherit" }}>
                <div className="playerCardTile">
                    <div className="playerCard">
                        <h2 style={{ textAlign: "center", padding: "20px" }}>PLAYERS</h2>
                    </div>
                </div>
            </Link>
        );
    }

    return (
        <Link
            href={`/players/${id}`}
            style={{ textDecoration: "none", color: "inherit" }}
        >
            <div className="playerCardTile">
                <div className="playerCard">
                    <img alt="player photo" />
                    <p>
                        NAME: {name} &nbsp;&nbsp;
                        AGE: {age} &nbsp;&nbsp;
                        Position: {position}
                    </p>
                </div>
            </div>
        </Link>
    );
}