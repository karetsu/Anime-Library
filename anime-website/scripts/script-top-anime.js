const topAnimeList = document.getElementById("top-anime-list");

async function fetchTopAnime() {
    try {
        const response = await fetch("https://api.jikan.moe/v4/top/anime?filter=bypopularity&limit=20");
        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error("Ошибка при загрузке топа аниме:", error);
        return [];
    }
}

async function renderTopAnime() {
    const topAnime = await fetchTopAnime();
    topAnimeList.innerHTML = topAnime.map(anime => `
        <div class="top-anime-item">
        <img src="${anime.images.jpg.image_url}" alt="${anime.title}">
        <h3>${anime.title}</h3>
        </div>
    `).join("");

    const items = topAnimeList.querySelectorAll('.top-anime-item');
    items.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });
}

document.addEventListener('DOMContentLoaded', async function() {
    await renderTopAnime();
})