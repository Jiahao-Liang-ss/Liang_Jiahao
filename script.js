function validateBookingForm() {
    var form = document.forms["bookingForm"];
    var firstName = form["fName"].value;
    var lastName = form["lName"].value;
    var email = form["email"].value;
    var phone = form["phone"].value;

    if (firstName == "") {
        alert("First name must be filled out");
        return false;
    }
    if (lastName == "") {
        alert("Last name must be filled out");
        return false;
    }
    if (email == "") {
        alert("Email must be filled out");
        return false;
    }
    if (phone == "") {
        alert("Phone number must be filled out");
        return false;
    }

    return true;
}
