$(document).ready(function() {
    // Smooth scroll to the About section
    $("a[href='#about']").on('click', function(event) {
        event.preventDefault();
        $('html, body').animate({
            scrollTop: $("#about").offset().top
        }, 1000);
    });
});

$(document).ready(function () {
    $("form").submit(function (e) {
        e.preventDefault(); // Stop page refresh

        // Collect form data
        let name = $("input[placeholder='Your Name']").val().trim();
        let email = $("input[placeholder='Your Email']").val().trim();
        let type = $("select").val();
        let date = $("input[type='date']").val();
        let message = $("textarea").val().trim();

        // Basic validation
        if (name === "" || email === "" || type === null || date === "") {
            alert("⚠️ Please fill in all required fields.");
            return;
        }

        // Simulate successful submission
        alert("✅ Thank you, " + name + "! Your booking request has been sent.");

        // Reset the form
        $("form")[0].reset();
    });
});

