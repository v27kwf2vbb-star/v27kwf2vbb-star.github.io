const pendingCards = document.querySelectorAll('.is-pending');
const knowledgeEntry = document.querySelector('#knowledge-entry');
const knowledgeDetail = document.querySelector('#knowledge-detail');
const detailClose = document.querySelector('#detail-close');
const toast = document.querySelector('#toast');

let toastTimer;

function showToast() {
  window.clearTimeout(toastTimer);
  toast.classList.add('is-visible');
  toast.setAttribute('aria-hidden', 'false');

  toastTimer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
    toast.setAttribute('aria-hidden', 'true');
  }, 2400);
}

function openKnowledge() {
  knowledgeDetail.hidden = false;
  knowledgeEntry.setAttribute('aria-expanded', 'true');

  window.requestAnimationFrame(() => {
    knowledgeDetail.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function closeKnowledge() {
  knowledgeDetail.hidden = true;
  knowledgeEntry.setAttribute('aria-expanded', 'false');
  knowledgeEntry.scrollIntoView({ behavior: 'smooth', block: 'center' });
  knowledgeEntry.focus({ preventScroll: true });
}

pendingCards.forEach((card) => {
  card.addEventListener('click', showToast);
});

knowledgeEntry.addEventListener('click', openKnowledge);
detailClose.addEventListener('click', closeKnowledge);
