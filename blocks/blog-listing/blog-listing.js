/**
 * Blog Listing block decorator
 * @param {Element} block
 */
export default async function decorate(block) {
  block.classList.add('blog-listing-block');
  const container = block.querySelector('.container') || block;
  const cards = Array.from(block.querySelectorAll('.card'));

  // Lazy-load images and ensure semantics
  cards.forEach((card) => {
    const img = card.querySelector('img');
    if (img) img.loading = 'lazy';
    card.setAttribute('role', 'article');
  });

  // Build simple client-side tag filter if tags present
  const tagSet = new Set();
  cards.forEach((card) => {
    const tagsEl = card.querySelector('.tags');
    if (!tagsEl) return;
    tagsEl.textContent.split(',').map((t) => t.trim()).forEach((t) => {
      if (t) tagSet.add(t);
    });
  });

  if (tagSet.size) {
    const filter = document.createElement('div');
    filter.className = 'blog-filter';
    const label = document.createElement('label');
    label.textContent = 'Filter by topic: ';
    const select = document.createElement('select');
    select.innerHTML = '<option value="">All</option>';
    Array.from(tagSet).sort().forEach((t) => {
      const option = document.createElement('option');
      option.value = t;
      option.textContent = t;
      select.appendChild(option);
    });
    select.addEventListener('change', (e) => {
      const v = e.target.value;
      cards.forEach((card) => {
        if (!v) card.style.display = '';
        else {
          const tags = (card.querySelector('.tags')?.textContent || '').split(',').map((s) => s.trim());
          card.style.display = tags.includes(v) ? '' : 'none';
        }
      });
    });
    filter.appendChild(label);
    filter.appendChild(select);
    container.insertBefore(filter, container.querySelector('.cards'));
  }
}
