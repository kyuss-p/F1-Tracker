console.log("Succesvolle start");
const raceSelect = document.getElementById("raceSelect");
const fullResults = document.getElementById("fullResults");
const resultsHead = document.getElementById("resultsHead");
const resultsList = document.getElementById("resultsList");

async function raceSelectFunc() {
    try{
        const response = await fetch("https://api.openf1.org/v1/sessions?year=2026&session_name=Race");
        const data = await response.json();
        console.log(data);

        const pastRaces = data.filter(race => new Date(race.date_start) < new Date());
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
        console.log(data);

        const driversResponse = await fetch(`https://api.openf1.org/v1/drivers?session_key=${sessionKey}`);
        const driversData = await driversResponse.json();
        console.log(driversData);

        for (let i = 0; i < data.length; i++) {
            const driverInfo = driversData.find(driver => driver.driver_number === data[i].driver_number);
            var teamColor = `#${driverInfo.team_colour}`;

            const p = document.createElement("p");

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

            p.textContent = `${positionText} | ${driverInfo.full_name} - ${driverInfo.team_name} | ${extraInfo}`;
            p.style.borderLeftColor = teamColor;
            resultsList.appendChild(p);
        }
    }
    catch (error) {
        console.log(error);
    }
}

raceSelectFunc();
raceSelect.addEventListener("change", () => loadRaceResults(raceSelect.value));