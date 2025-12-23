const randomBtn = document.getElementById("random-btn");
const animeCover = document.getElementById("anime-cover");
const animeTitle = document.getElementById("anime-title");
const animeDesc = document.getElementById("anime-desc");
const animeGenre = document.getElementById("anime-genre");

async function fetchRandomAnime() {
    try {
        const response = await fetch("https://api.jikan.moe/v4/random/anime");
        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error("Ошибка при загрузке рандомного аниме:", error);
        return null;
    }
}

async function loadRandomAnime() {
    const anime = await fetchRandomAnime();
    if (anime) {
        animeCover.src = anime.images.jpg.image_url;
        animeTitle.textContent = anime.title;
        animeDesc.textContent = anime.synopsis || "Описание отсутствует";
        animeGenre.innerHTML = `<strong>Жанр:</strong> ${anime.genres?.map(g => g.name).join(", ") || "Не указан"}`;
    } else {
        animeTitle.textContent = "Ошибка загрузки";
    }
}
    
randomBtn.addEventListener('click', loadRandomAnime);

document.addEventListener('DOMContentLoaded', async function() {
    await loadRandomAnime();
})