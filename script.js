document.getElementById("reserveForm").addEventListener("submit", function(e) {
    e.preventDefault();

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var date = document.getElementById("date").value;
    var time = document.getElementById("time").value;
    var guests = document.getElementById("guests").value;

    var whatsappNumber = "917819096765"; // Replace with your WhatsApp number

    var message = 
        "New Table Reservation:%0A" +
        "Name: " + name + "%0A" +
        "Email: " + email + "%0A" +
        "Date: " + date + "%0A" +
        "Time: " + time + "%0A" +
        "Guests: " + guests;

    var whatsappURL = "https://wa.me/" + whatsappNumber + "?text=" + message;

    window.open(whatsappURL, "_blank");
});