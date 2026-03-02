import Link from "next/link";

export default function LeagueTable() {

    return(

        <Link href={"/ExtendedLeagueTable"}>
            <div className="LeagueTableWrapper">
                <div className="leagueTable">
                    <p>LeagueTable</p>
                </div>
            </div>
        </Link>


    );




}