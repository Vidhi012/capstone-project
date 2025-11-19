// Basic JS for the capstone: navigation helpers + API integration (Quotable)
// Keep script simple and well-commented for your submission.

document.addEventListener('DOMContentLoaded', () => {
  // Smooth back-to-top link
  const topLink = document.getElementById('topLink');
  topLink.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /***********************
   * QUOTE API (Quotable)
   * Public API: https://api.quotable.io/random
   * No API key required and CORS-enabled
   ***********************/
  const quoteEl = document.getElementById('quote');
  const authorEl = document.getElementById('author');
  const fetchBtn = document.getElementById('fetchQuote');
  const copyBtn = document.getElementById('copyQuote');

  async function fetchQuote() {
    try {
      quoteEl.textContent = 'Loading quote…';
      authorEl.textContent = '';
      const res = await fetch('https://api.quotable.io/random?maxLength=120');
      if (!res.ok) throw new Error('Network response not ok');
      const data = await res.json();
      quoteEl.textContent = `"${data.content}"`;
      authorEl.textContent = data.author ? '— ' + data.author : '';
    } catch (err) {
      quoteEl.textContent = 'Failed to load quote. Try again.';
      console.error('Quote fetch error:', err);
    }
  }

  // initial fetch
  fetchQuote();

  // events
  fetchBtn.addEventListener('click', fetchQuote);

  copyBtn.addEventListener('click', async () => {
    const text = quoteEl.textContent + (authorEl.textContent ? ' ' + authorEl.textContent : '');
    try {
      await navigator.clipboard.writeText(text);
      copyBtn.textContent = 'Copied!';
      setTimeout(() => (copyBtn.textContent = 'Copy Quote'), 1100);
    } catch (e) {
      copyBtn.textContent = 'Copy';
      alert('Copy not supported in this browser');
    }
  });

  /***********************
   * Optional: Progressive enhancement
   * Add simple form validation (client-side) for contact form
   ***********************/
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', (e) => {
    // basic check: email & name
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    if (!name || !email) {
      e.preventDefault();
      alert('Please fill your name and email before sending (demo).');
      return false;
    }
    // mailto will open default mail client — fine for demo
    return true;
  });
});
