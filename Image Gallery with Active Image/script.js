
const thumbnails = document.querySelectorAll('.thumb');
const mainImage = document.getElementById('mainImage');


thumbnails.forEach(thumbnail => {
    thumbnail.addEventListener('click', () => {
        mainImage.src = thumbnail.src;
    });
});
