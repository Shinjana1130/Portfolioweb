$(document).ready(function() {
  // Explore button animation (from index page)
  $("#exploreBtn").click(function() {
    $(this).text("Loading...").fadeOut(800, function() {
      window.location.href = "resume.html";
    });
  });

  // Contact form submission
  $("#contactForm").submit(function(event) {
    event.preventDefault();
    $("#successMsg").hide();

    // Simulate a short delay before showing success
    setTimeout(function() {
      $("#successMsg").fadeIn(800);
      $("#contactForm")[0].reset();
    }, 800);
  });
});
