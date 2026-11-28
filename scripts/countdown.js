console.log("Succesvolle start");
let allRaces = [];
const countdownSection = document.getElementById("countdown");
const nextRaceHead = document.getElementById("nextRaceHead");
const countdownTimer = document.getElementById("countdownTimer");

async function countdownFunc() {
    try {
        const response = await fetch("https://api.openf1.org/v1/sessions?year=2026&session_name=Race");
        const data = await response.json();
        allRaces = data;

        var currentDate = new Date();
        const nextRace = data.find(race => new Date(race.date_start) > currentDate);

        const raceDate = new Date(nextRace.date_start);
        nextRaceHead.textContent = `Next Race - ${nextRace.country_name} - ${nextRace.location}`;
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

countdownFunc();