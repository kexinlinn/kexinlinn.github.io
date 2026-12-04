const photoViewer = document.querySelector('.photo-viewer');
const enlargedPhoto = photoViewer.querySelector('.photo-viewer-image');
const photoCaption = photoViewer.querySelector('figcaption');
const photoLinks = [...document.querySelectorAll('.happy-photos a')];
let currentPhoto = 0;

function showPhoto(index) {
  currentPhoto = (index + photoLinks.length) % photoLinks.length;
  const link = photoLinks[currentPhoto];
  enlargedPhoto.src = link.href;
  enlargedPhoto.alt = link.querySelector('img').alt;
  photoCaption.textContent = link.dataset.caption;
  photoCaption.lang = link.dataset.captionLang;
}

photoLinks.forEach((link, index) => {
  link.addEventListener('click', (event) => {
    // Keep ordinary image links available for new tabs and older browsers.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
        typeof photoViewer.showModal !== 'function') return;
    event.preventDefault();
    showPhoto(index);
    photoViewer.showModal();
  });
});

photoViewer.querySelector('.photo-viewer-close').addEventListener('click', () => photoViewer.close());
photoViewer.querySelector('.photo-viewer-prev').addEventListener('click', () => showPhoto(currentPhoto - 1));
photoViewer.querySelector('.photo-viewer-next').addEventListener('click', () => showPhoto(currentPhoto + 1));
photoViewer.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showPhoto(currentPhoto + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
photoViewer.addEventListener('click', (event) => {
  const bounds = photoViewer.getBoundingClientRect();
  if (event.target === photoViewer &&
      (event.clientX < bounds.left || event.clientX > bounds.right ||
       event.clientY < bounds.top || event.clientY > bounds.bottom)) {
    photoViewer.close();
  }
});
