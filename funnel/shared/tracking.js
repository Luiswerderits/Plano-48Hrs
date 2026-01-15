document.querySelectorAll(".cta-track").forEach(btn => {
  btn.addEventListener("click", () => {
    console.log("Intent to checkout");

    // GA4:
    // gtag('event', 'begin_checkout');

    // Meta Pixel:
    // fbq('track', 'InitiateCheckout');
  });
});
