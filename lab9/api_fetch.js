const api_key = "25ebb87e3711ba5e253c7b5b008fb782";

const api_url = `https://gnews.io/api/v4/top-headlines?category=general&lang=en&max=10&apikey=${api_key}`;

const featuredContainer = document.getElementById("featured-stories");
const latestContainer = document.getElementById("latest-stories");

async function getnews() {
    try {
        const response = await fetch(api_url);
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();
        const articles = data.articles;

        if (!articles || articles.length === 0) {
            throw new Error("No news articles found.");
        }

        featuredContainer.innerHTML = '';
        latestContainer.innerHTML = "";

        const featurednews = articles.slice(0, 3);

        featurednews.forEach((article, index) => {
            const story = document.createElement("a")

            story.className = index === 0 ? "story story-large": "story story-small";

            story.href=article.url;
            story.target="_blank";
            story.rel="noopener noreferrer";

               const imageURL = article.image &&
                /^https?:\/\//i.test(article.image)
                ? article.image
                : "";

                if(imageURL){
                      story.style.setProperty(
                    "--photo",
                    `url("${imageURL}")`
                );
                }

                    const copy = document.createElement("div");
            copy.className = "story-copy";

            const category = document.createElement("span");
            category.className = "category";
            category.textContent = "Top Story";

            const title = document.createElement("h3");
            title.textContent = article.title;

            const meta = document.createElement("p");
            meta.className = "meta";

            const source = article.source?.name || "Unknown Source";

            const date = article.publishedAt
                ? new Date(article.publishedAt).toLocaleDateString()
                : "Recently";

            meta.textContent = `${source} | ${date}`;

            // Append elements
            copy.appendChild(category);
            copy.appendChild(title);
            copy.appendChild(meta);

            story.appendChild(copy);

            featuredContainer.appendChild(story);
        });

           const latestNews = articles.slice(3);

        latestNews.forEach(article => {

            const card = document.createElement("a");

            card.className = "news-card";
            card.href = article.url;
            card.target = "_blank";
            card.rel = "noopener noreferrer";

            // Create news image
            const image = document.createElement("img");

            image.alt = article.title || "News image";

            if (article.image &&
                /^https?:\/\//i.test(article.image)) {

                image.src = article.image;

            }

            // Create category
            const category = document.createElement("span");

            category.className = "category blue";
            category.textContent = "Latest News";

            // Create headline
            const title = document.createElement("h3");

            title.textContent = article.title;

            // Create description
            const description = document.createElement("p");

            description.className = "meta";
            description.textContent =
                article.description || "Read the full article.";

            // Append elements to card
            card.appendChild(image);
            card.appendChild(category);
            card.appendChild(title);
            card.appendChild(description);

            // Add card to latest news container
            latestContainer.appendChild(card);

        });

    }
    catch (error) {
        console.error(`something is wrong : `,error)

        featuredContainer.textContent =
            "Unable to load top stories. Please try again.";

        latestContainer.textContent =
            "Unable to load latest headlines.";
    }

}

getnews();