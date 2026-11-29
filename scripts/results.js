const raceSelect = document.getElementById("raceSelect");
const resultsHead = document.getElementById("resultsHead");
const resultsList = document.getElementById("resultsList");

async function raceSelectFunc() {
    try {
        const response = await fetch("https://api.openf1.org/v1/sessions?year=2026&session_name=Race");
        const data = await response.json();

        const allPastRaces = data.filter(race => new Date(race.date_start) < new Date());
        const pastRaces = allPastRaces.filter(meeting => meeting.is_cancelled === false);

        if (pastRaces.length === 0) {
            resultsHead.textContent = "No races completed yet";
            return;
        }

        for (let i = 0; i < pastRaces.length; i++) {
            const option = document.createElement("option");
            option.value = pastRaces[i].session_key;
            option.textContent = `${pastRaces[i].country_name} - ${pastRaces[i].location}`;
            raceSelect.appendChild(option);
        }
        loadRaceResults(raceSelect.value);
    }
    catch (error) {
        console.error(error);
    }
}

async function loadRaceResults(sessionKey) {
    try {
        resultsList.innerHTML = "";
        const selectedRace = raceSelect.options[raceSelect.selectedIndex].textContent;
        resultsHead.textContent = `Results - ${selectedRace}`;

        const response = await fetch(`https://api.openf1.org/v1/session_result?session_key=${sessionKey}`);
        const data = await response.json();

        const driversResponse = await fetch(`https://api.openf1.org/v1/drivers?session_key=${sessionKey}`);
        const driversData = await driversResponse.json();

        for (let i = 0; i < data.length; i++) {
            const driverInfo = driversData.find(driver => driver.driver_number === data[i].driver_number);
            const teamColor = `#${driverInfo?.team_colour}`;

            const div = document.createElement("div");
            div.classList.add("list-row");
            div.style.borderLeftColor = teamColor;

            let positionText = " ";
            if (data[i].dnf === true) {
                positionText = "DNF";
            }
            else if (data[i].dns === true) {
                positionText = "DNS";
            }
            else if (data[i].dsq === true) {
                positionText = "DSQ";
            }
            else {
                positionText = `P${data[i].position}`;
            }

            let extraInfo = "";
            if (data[i].dnf === true || data[i].dns === true || data[i].dsq === true) {
                extraInfo = `Lap ${data[i].number_of_laps}`;
            }
            else if (data[i].position === 1) {
                extraInfo = "Leader";
            }
            else {
                if (typeof data[i].gap_to_leader === "number") {
                    extraInfo = `+${data[i].gap_to_leader}s`;
                }
                else {
                    extraInfo = data[i].gap_to_leader;
                }
            }

            const position = document.createElement("span");
            position.textContent = positionText;

            const driver = document.createElement("span");
            driver.textContent = driverInfo?.full_name;

            const team = document.createElement("span");
            team.textContent = driverInfo?.team_name;

            const info = document.createElement("span");
            info.textContent = extraInfo;

            div.appendChild(position);
            div.appendChild(driver);
            div.appendChild(team);
            div.appendChild(info);
            resultsList.appendChild(div);
        }
    }
    catch (error) {
        console.error(error);
    }
}

raceSelectFunc();
raceSelect.addEventListener("change", () => loadRaceResults(raceSelect.value));