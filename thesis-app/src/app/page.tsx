import ClubLogo from "@/app/ClubLogo";
import LeagueTable from "@/app/LeagueTable";
import TopsScorersTile from "@/app/TopsScorersTile";
import NextMatchTile from "@/app/NextMatchTile";
import CalendarTile from "@/app/CalendarTile";
import PlayerCard from "@/app/PlayerCard";

export default function Page() {
    return (
        <main className="page">
            <div className="dashGrid">

                <PlayerCard />

                <ClubLogo />
                <NextMatchTile />

                <TopsScorersTile />
                <LeagueTable />
                <CalendarTile />
            </div>
        </main>
    );
}