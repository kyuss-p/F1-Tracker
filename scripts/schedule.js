console.log("Succesvolle start");
const scheduleList = document.getElementById("scheduleList");

async function loadSchedule() {
    try {
        const response = await fetch("https://api.openf1.org/v1/meetings?year=2026");
        const data = await response.json();

        const allRaces = data.filter(meeting => !meeting.meeting_name.includes("Testing"));
        const races = allRaces.filter(meeting => meeting.is_cancelled == false);
        races.sort((a, b) => new Date(a.date_start) - new Date(b.date_start));

        for(let i = 0; i < races.length; i++) {
            const div = document.createElement("div");
            div.classList.add("race-card");

            const spanLeft = document.createElement("span");
            const spanRight = document.createElement("span");
            spanLeft.textContent = `ROUND ${i + 1}`;
            const startDate = new Date(races[i].date_start).toLocaleDateString("en-GB", { day: "2-digit", month: "short" }).toUpperCase();
            const endDate = new Date(races[i].date_end).toLocaleDateString("en-GB", { day: "2-digit", month: "short" }).toUpperCase();
            spanRight.textContent = `${startDate} - ${endDate}`;

            const cardHeader = document.createElement("div");
            cardHeader.classList.add("card-header");
            cardHeader.appendChild(spanLeft);
            cardHeader.appendChild(spanRight);

            const h2 = document.createElement("h2");
            const p = document.createElement("p");
            h2.textContent = `${races[i].country_name} - ${races[i].location}`;
            p.textContent = `${races[i].meeting_official_name}`;

            div.appendChild(cardHeader);
            div.appendChild(h2);
            div.appendChild(p);

            scheduleList.appendChild(div);
        }
    }
    catch (error) {
        console.error(error);
    }
}

loadSchedule();