# 🏎️ F1 Tracker (2026 Season)

A responsive Formula 1 web dashboard built with **HTML5**, **CSS3**, and **Vanilla JavaScript**. The application tracks the 2026 Formula 1 season in real time using live telemetry/session data from the **OpenF1 API** and live motorsport journalism via an **RSS-to-JSON** pipeline.

🔗 **Live Demo:** [View on GitHub Pages]([https://jouw-gebruikersnaam.github.io/f1-tracker/](https://kyuss-p.github.io/F1-Tracker/))

---

## ✨ Features

* **Live Race Countdown (`index.html`):** Dynamically calculates the days, hours, minutes, and seconds remaining until the next Grand Prix, with a fallback state once the season concludes.
* **Latest F1 News (`index.html` & `pages/news.html`):** Fetches live Formula 1 news from the Autosport RSS feed via `rss2json`, displaying a 3-article preview on the homepage and a full feed on the dedicated News page.
* **2026 Race Schedule (`pages/schedule.html`):** Displays the full chronological race calendar (filtering out pre-season testing and cancelled rounds) with round numbers and formatted weekend dates.
* **Grand Prix Results (`pages/results.html`):** Interactive race selector allowing users to inspect full classifications for completed Grands Prix, including team color indicators, gaps to leader, and `DNF`/`DNS`/`DSQ` statuses.
* **Championship Standings (`pages/standings.html`):** Interactive tabbed interface switching between the **Drivers Championship** and **Constructors Championship** standings.

---

## 🛠️ Tech Stack & Concepts Used

* **Frontend:** Semantic HTML5, CSS3 (CSS Grid, Flexbox, responsive card layouts, dark motorsport UI with `JetBrains Mono`)
* **JavaScript (ES6+):**
  * Asynchronous data fetching with `async/await` and `try/catch` error handling
  * Parallel API requests using `Promise.all()` for standings and driver/team mapping
  * Dynamic DOM manipulation (`createElement`, `appendChild`, `classList`)
  * Data filtering, sorting, string sanitization, and off-season edge-case guards
* **APIs & Data Sources:**
  * [OpenF1 API](https://openf1.org/) — Sessions, meetings, race results, driver info, and championship standings
  * [Autosport F1 RSS Feed](https://www.autosport.com/rss/f1/news/) via [rss2json](https://rss2json.com/) — Live news articles and thumbnails

---

## 📂 Project Structure

```text
f1-tracker/
├── index.html              # Home page (Countdown & News preview)
├── pages/
│   ├── news.html           # Full F1 news overview
│   ├── schedule.html       # 2026 race calendar
│   ├── results.html        # Interactive race results selector
│   └── standings.html      # Drivers & Constructors standings
├── scripts/
│   ├── countdown.js        # Live countdown timer logic
│   ├── news.js             # RSS fetch, HTML sanitization & card rendering
│   ├── schedule.js         # Schedule filtering, sorting & rendering
│   ├── results.js          # Race dropdown & classification builder
│   └── standings.js        # Parallel standings fetch & tab switching
└── styles/
    └── style.css           # Global dark theme, CSS Grid & Flexbox layouts
