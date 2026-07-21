function renderLibrary(collectionName) {
  const grid = document.querySelector('[data-media-grid]');
  if (!grid) return;

  const items = (window.SYK_MEDIA && window.SYK_MEDIA[collectionName]) || [];
  const empty = document.querySelector('[data-empty-state]');
  const buttons = [...document.querySelectorAll('[data-filter]')];

  function draw(filter = 'all') {
    const visible = filter === 'all' ? items : items.filter(item => item.type === filter);
    grid.innerHTML = '';
    if (empty) empty.hidden = visible.length > 0;

    visible.forEach(item => {
      const card = document.createElement('article');
      card.className = 'media-item';
      const safeTitle = item.title || 'Untitled';
      let preview = '<div class="file-icon" aria-hidden="true">⬇</div>';
      if (item.type === 'image') preview = `<img src="${item.src}" alt="${safeTitle}">`;
      if (item.type === 'video') preview = `<video controls preload="metadata"><source src="${item.src}"></video>`;
      const linkText = item.type === 'file' ? 'Download file' : 'Open original';
      card.innerHTML = `
        <div class="media-preview">${preview}</div>
        <div class="media-info">
          <div class="media-meta">${item.type || 'file'}${item.date ? ' · ' + item.date : ''}</div>
          <h3>${safeTitle}</h3>
          <p>${item.description || ''}</p>
          <a class="button secondary" href="${item.src}" ${item.type === 'file' ? 'download' : 'target="_blank" rel="noopener"'}>${linkText}</a>
        </div>`;
      grid.appendChild(card);
    });
  }

  buttons.forEach(button => button.addEventListener('click', () => {
    buttons.forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    draw(button.dataset.filter);
  }));
  draw();
}

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.library;
  if (page) renderLibrary(page);
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
});
