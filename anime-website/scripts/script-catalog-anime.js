const applyBtn = document.getElementById('apply-filters');
const resetBtn = document.getElementById('reset-filters');
const statusFilters = document.querySelectorAll('input[name="status"]');
const filterAnimeList = document.getElementById('catalog-anime-list');

let currentFilters = {
    status: 'all',
    order_by: 'score',
    sort: 'desc'
};

async function filterAnime(filters) {
    const params = new URLSearchParams();
    
    if (filters.status !== 'all') {
        params.append('status', filters.status);
    }

    params.append('order_by', filters.order_by);
    params.append('sort', filters.sort);
    params.append('limit', 24);
    
    const response = await fetch(`https://api.jikan.moe/v4/anime?${params}`);
    return response.json();
}

async function renderFilterAnime(filters) {
    const filteredAnime = await filterAnime(filters);
    filterAnimeList.innerHTML = filteredAnime.data.map(anime => `
        <div class="catalog-anime-item">
        <img src="${anime.images.jpg.image_url}" alt="${anime.title}">
        <h3>${anime.title}</h3>
        </div>
        `).join("");
        
        const items = filterAnimeList.querySelectorAll('.catalog-anime-item');
        items.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.1}s`;
    });
}
    
statusFilters.forEach(radio => {
    radio.addEventListener('change', (e) => {
        currentFilters.status = e.target.value;
    });
});

applyBtn.addEventListener('click', () => {
    renderFilterAnime(currentFilters);
});

resetBtn.addEventListener('click', () => {
    document.querySelector('input[name="status"][value="all"]').checked = true;
    currentFilters.status = 'all';
});

document.addEventListener('DOMContentLoaded', async function() {
    await renderFilterAnime(currentFilters);
})