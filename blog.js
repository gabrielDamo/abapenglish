/* blog.js */
const topicBtns = document.querySelectorAll('.topic-btn');
const postCards = document.querySelectorAll('.post-card');

topicBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    topicBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const topic = btn.dataset.topic;
    postCards.forEach((card, i) => {
      const match = topic === 'all' || card.dataset.topic === topic;
      if (match) {
        card.classList.remove('hidden');
        setTimeout(() => card.classList.add('visible'), i * 60);
      } else {
        card.classList.remove('visible');
        card.classList.add('hidden');
      }
    });
  });
});

const blogObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      blogObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

postCards.forEach((card, i) => {
  card.style.transitionDelay = `${i * 65}ms`;
  blogObs.observe(card);
});

document.querySelectorAll('.featured-card, .follow-inner').forEach(el => blogObs.observe(el));