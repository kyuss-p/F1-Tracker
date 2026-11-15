console.log("Succesvolle start");
const countdownSection = document.getElementById("countdown");
const nextRaceHead = document.getElementById("nextRaceHead");
const countdownTimer = document.getElementById("countdownTimer");
const resultsSection = document.getElementById("results");

async function countdownFunc() {
    try {
        const response = await fetch("https://api.openf1.org/v1/sessions?year=2026&session_name=Race");
        const data = await response.json();
        console.log(data);

        var currentDate = new Date();
        const nextRace = data.find(race => new Date(race.date_start) > currentDate);
        console.log(nextRace);

        const raceDate = new Date(nextRace.date_start);
        nextRaceHead.textContent = `Next Race - ${nextRace.location}`;
        setInterval(() => {
            const now = new Date();

            var diff = raceDate - now;
            var days = Math.floor(diff / (1000 * 60 * 60 * 24));
            var hours = Math.floor(diff % (1000 * 60 * 60 * 24) / (1000 * 60 * 60));
            var minutes = Math.floor(diff % (1000 * 60 *60) / (1000 * 60));
            var seconds = Math.floor(diff % (1000 * 60) / 1000);

            countdownTimer.textContent = `${days}:${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }, 1000);
    } 
    catch (error) {
        console.error(error);
    }
}

async function resultsFunc() {
    try {
        const response = await fetch("https://api.openf1.org/v1/session_result?session_key=latest");
        const data = await response.json();
        console.log(data);

        const driversResponse = await fetch("https://api.openf1.org/v1/drivers?session_key=latest");
        const driversData = await driversResponse.json();
        console.log(driversData);
        
        for (let i = 0; i < 5; i++) {
            const driverInfo = driversData.find(driver => driver.driver_number === data[i].driver_number);

            var teamColor = `#${driverInfo.team_colour}`;

            const p = document.createElement("p");
            p.textContent = `P${data[i].position} - Driver: ${driverInfo.full_name} - Team: ${driverInfo.team_name}`;
            p.style.borderLeftColor = teamColor;
            resultsSection.appendChild(p);
        }
    } 
    catch (error) {
        console.error(error);
    }
}

resultsFunc();
countdownFunc();