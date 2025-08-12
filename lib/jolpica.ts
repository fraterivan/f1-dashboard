const API_BASE_URL = 'https://api.jolpi.ca/ergast/f1/';

export async function getDriverStandings(season: string) {
    const response = await fetch(`${API_BASE_URL}${season}/driverStandings.json`);
    const json = await response.json();

    return json.MRData.StandingsTable.StandingsLists[0].DriverStandings;
}

export async function getConstructorStandings(season: string) {
    const response = await fetch(`${API_BASE_URL}${season}/constructorStandings.json`);
    const json = await response.json();

    return json.MRData.StandingsTable.StandingsLists[0].ConstructorStandings;
}

export async function getRaceCalendar(season: string) {
    const response = await fetch(`${API_BASE_URL}${season}.json`);
    const json = await response.json();

    return json.MRData.RaceTable.Races;
}