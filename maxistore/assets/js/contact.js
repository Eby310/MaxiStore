/* ============================================
   CONTACT.JS — Contact page
   ============================================ */

(function () {
  /* WhatsApp chat button */
  var chatBtn = document.getElementById("contact-whatsapp-btn");
  if (chatBtn) {
    chatBtn.addEventListener("click", function (e) {
      e.preventDefault();
      var msg = encodeURIComponent("Hi Maxistore! I saw your contact page and I'd like to make an enquiry.");
      window.open("https://wa.me/" + STORE.whatsapp + "?text=" + msg, "_blank");
    });
  }

  /* Call button */
  var callBtn = document.getElementById("contact-call-btn");
  if (callBtn) {
    callBtn.addEventListener("click", function (e) {
      e.preventDefault();
      window.location.href = "tel:+2348012345678";
    });
  }

  /* Email button */
  var emailBtn = document.getElementById("contact-email-btn");
  if (emailBtn) {
    emailBtn.addEventListener("click", function (e) {
      e.preventDefault();
      window.location.href = "mailto:hello@maxistore.ng";
    });
  }
})();
