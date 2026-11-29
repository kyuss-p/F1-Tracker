const driversBtn = document.getElementById("driversBtn");
const constructorsBtn = document.getElementById("constructorsBtn");
const driversStandings = document.getElementById("driversStandings");
const constructorsStandings = document.getElementById("constructorsStandings");
const driversStandingsList = document.getElementById("driversStandingsList");
const constructorsStandingsList = document.getElementById("constructorsStandingsList");

driversBtn.addEventListener("click", driversBtnClick);
constructorsBtn.addEventListener("click", constructorsBtnClick);

function driversBtnClick() {
    driversStandingsList.classList.remove("hidden");
    constructorsStandingsList.classList.add("hidden");
    driversStandings.classList.remove("hidden");
    constructorsStandings.classList.add("hidden");
    constructorsBtn.classList.remove("active");
    driversBtn.classList.add("active");
}

function constructorsBtnClick() {
    constructorsStandingsList.classList.remove("hidden");
    driversStandingsList.classList.add("hidden");
    constructorsStandings.classList.remove("hidden");
    driversStandings.classList.add("hidden");
    driversBtn.classList.remove("active");
    constructorsBtn.classList.add("active");
}

function delay(ms) {
    return new Promise((resolve) => {setTimeout(resolve, ms)});
}

async function loadStandings() {
    try {
        const response = await fetch("https://api.openf1.org/v1/sessions?year=2026&session_name=Race");
        const data = await response.json();
        await delay(750);

        const allPastRaces = data.filter(race => new Date(race.date_start) < new Date());
        const pastRaces = allPastRaces.filter(meeting => meeting.is_cancelled === false);

        if (pastRaces.length === 0) {
            const pDrivers = document.createElement("p");
            pDrivers.textContent = "No Drivers Standings available yet";

            const pConstructors = document.createElement("p");
            pConstructors.textContent = "No Constructors Standings available yet";

            driversStandingsList.appendChild(pDrivers);
            constructorsStandingsList.appendChild(pConstructors);
            return;
        }

        const latestSessionKey = pastRaces[pastRaces.length - 1].session_key;

        const [driversStandingsResponse, constructorsStandingsResponse, driversResponse] = await Promise.all([
            fetch(`https://api.openf1.org/v1/championship_drivers?session_key=${latestSessionKey}`),
            fetch(`https://api.openf1.org/v1/championship_teams?session_key=${latestSessionKey}`),
            fetch(`https://api.openf1.org/v1/drivers?session_key=${latestSessionKey}`)
        ]);

        const [driversStandingsData, constructorsStandingsData, driversData] = await Promise.all([
            driversStandingsResponse.json(),
            constructorsStandingsResponse.json(),
            driversResponse.json()
        ]);

        driversStandingsData.sort((a, b) => a.position_current - b.position_current);
        constructorsStandingsData.sort((a, b) => a.position_current - b.position_current);

        for(let i = 0; i < driversStandingsData.length; i++) {
            const driverInfo = driversData.find(driver => driver.driver_number === driversStandingsData[i].driver_number);

            const div = document.createElement("div");
            div.classList.add("list-row");
            div.style.borderLeftColor = `#${driverInfo?.team_colour}`;
            
            const position = document.createElement("span");
            position.textContent = `P${driversStandingsData[i].position_current}`;

            const driver = document.createElement("span");
            driver.textContent = `${driverInfo?.full_name}`;

            const team = document.createElement("span");
            team.textContent = `${driverInfo?.team_name}`;

            const points = document.createElement("span")
            points.textContent = `${driversStandingsData[i].points_current} PTS`

            div.appendChild(position);
            div.appendChild(driver);
            div.appendChild(team);
            div.appendChild(points);
            driversStandingsList.appendChild(div);
        }

        for(let i = 0; i < constructorsStandingsData.length; i++) {
            const teamInfo = driversData.find(driver => driver.team_name === constructorsStandingsData[i].team_name);

            const div = document.createElement("div");
            div.classList.add("list-row");
            div.classList.add("constructor-row");
            div.style.borderLeftColor = `#${teamInfo?.team_colour}`;
            
            const position = document.createElement("span");
            position.textContent = `P${constructorsStandingsData[i].position_current}`;

            const team = document.createElement("span");
            team.textContent = `${constructorsStandingsData[i].team_name}`;

            const points = document.createElement("span")
            points.textContent = `${constructorsStandingsData[i].points_current} PTS`

            div.appendChild(position);
            div.appendChild(team);
            div.appendChild(points);
            constructorsStandingsList.appendChild(div);
        }
    }
    catch (error) {
        console.error(error);
    }
}

loadStandings();