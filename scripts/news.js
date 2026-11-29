const previewNews = document.getElementById("previewNews");
const allNews = document.getElementById("allNews");

async function loadNews() {
    try {
        const newsFeed = encodeURIComponent("https://www.autosport.com/rss/f1/news/");
        
        const response = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${newsFeed}`);
        const data = await response.json();

        if (previewNews) {
            const previewNewsData = data.items.slice(0, 3);
            renderNews(previewNewsData, previewNews);
        }
        else if (allNews) {
            renderNews(data.items, allNews);
        }
    }
    
    catch (error) {
        console.error(error);
    }
}

function renderNews(articles, container) {
    for (let i = 0; i < articles.length; i++) {
        const div = document.createElement("div");
        div.classList.add("news-card");

        const date = document.createElement("span");
        date.textContent = new Date(articles[i].pubDate).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

        const title = document.createElement("h3");
        title.textContent = articles[i].title;

        if (articles[i].enclosure?.link) {
            const img = document.createElement("img");
            img.src = articles[i].enclosure.link;
            img.alt = articles[i].title;
            div.appendChild(img);
        }

        const description = document.createElement("p");
        const descriptionText = articles[i].description.split("<a")[0].replaceAll("<br>", " ");
        description.textContent = descriptionText;

        const link = document.createElement("a");
        link.href = articles[i].link;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Read full article →";

        div.appendChild(date);
        div.appendChild(title);
        div.appendChild(description);
        div.appendChild(link);

        container.appendChild(div);
    }
}

loadNews();