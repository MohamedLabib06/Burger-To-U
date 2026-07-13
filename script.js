/* Burger To U - Shared JavaScript */

document.addEventListener('DOMContentLoaded', function () {
  // Contact form submit handler
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Thank you for your message!');
      contactForm.reset();
    });
  }

  // Menu page: filter by price (optional)
  const priceFilter = document.getElementById('priceFilter');
  const menuCards = document.querySelectorAll('.menu-item-card');

  if (priceFilter && menuCards.length) {
    priceFilter.addEventListener('change', function () {
      const value = this.value;
      menuCards.forEach(function (card) {
        const priceText = card.getAttribute('data-price');
        const price = priceText ? parseFloat(priceText) : 0;
        let show = true;
        if (value === 'under10' && price >= 10) show = false;
        if (value === '10to15' && (price < 10 || price > 15)) show = false;
        if (value === 'over15' && price <= 15) show = false;
        card.style.display = show ? '' : 'none';
      });
    });
  }
});
