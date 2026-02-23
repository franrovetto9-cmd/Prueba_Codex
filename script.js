const tabs = Array.from(document.querySelectorAll('.tab'));
const cards = Array.from(document.querySelectorAll('.solution-card'));

const setFilter = (filter) => {
  cards.forEach((card) => {
    const shouldShow = filter === 'all' || card.dataset.category === filter;
    card.classList.toggle('is-hidden', !shouldShow);
  });
};

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((button) => {
      button.classList.remove('is-active');
      button.setAttribute('aria-selected', 'false');
    });

    tab.classList.add('is-active');
    tab.setAttribute('aria-selected', 'true');
    setFilter(tab.dataset.filter);
  });
});
