// AppStore Website - simple interactive behavior
document.addEventListener("DOMContentLoaded", function () {
  console.log("AppStore website loaded");

  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = document.getElementById("name").value;
      console.log("Contact form submitted by: " + name);
      document.getElementById("form-status").textContent =
        "Thank you, " + name + "! Your message has been sent.";
      form.reset();
    });
  }
});
