// Read the original data and controls without changing the V1 implementation.
window.portfolioV2 = {
  projects: PROJECTS,
  images: previewImages,
  gallery: typeof previewGalleries !== "undefined" ? previewGalleries : {},
  open: openModal,
  additional: [...document.querySelectorAll('#compact-list .compact-row')].map(row => ({
    id: row.dataset.id,
    title: row.querySelector('.ttl').textContent,
    category: row.querySelector('.yr').textContent,
    description: row.querySelector('.row-hook').innerHTML,
    cats: row.dataset.cats.split(' '),
    lab: 'lab' in row.dataset
  })),
  featured: tracks.map(track => ({
    id: track.dataset.id,
    title: track.querySelector('.track-t').textContent,
    category: [...track.querySelectorAll('.track-meta span')].map(span => span.textContent.trim()).join(' '),
    description: track.querySelector('.track-d').innerHTML
  }))
};
