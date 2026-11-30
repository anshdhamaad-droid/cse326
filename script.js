const bookingForm = document.getElementById("booking-form");

if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        const pickup = document.getElementById("pickup").value;
        const dropoff = document.getElementById("dropoff").value;

        if (dropoff <= pickup) {

            event.preventDefault();

            alert("Drop-off date must be after pickup date!");

        }

    });

}



(function() {

    const bookingParams = new URLSearchParams(window.location.search);

    const userLocation = bookingParams.get("location");
    const pickupDate = bookingParams.get("pickup");
    const dropoffDate = bookingParams.get("dropoff");


    // Find the journey details section

    const tripDetails = document.getElementById("trip-details");

    if (tripDetails) {

        document.getElementById("show-location").textContent = userLocation;

        document.getElementById("show-pickup").textContent = pickupDate;

        document.getElementById("show-dropoff").textContent = dropoffDate;

    }

})();

// STEP 5: SELECT A VEHICLE

const vehicleButtons = document.querySelectorAll(".select-vehicle");

vehicleButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get journey details from the URL

        const params = new URLSearchParams(window.location.search);

        const location = params.get("location");
        const pickup = params.get("pickup");
        const dropoff = params.get("dropoff");


        // Get vehicle details from the button

        const vehicleName = button.dataset.name;

        const vehicleCategory = button.dataset.category;

        const pricePerDay = Number(button.dataset.price);


        // Calculate rental days

        const pickupDate = new Date(pickup + "T00:00:00");

        const dropoffDate = new Date(dropoff + "T00:00:00");

        const rentalDays = Math.round(
            (dropoffDate - pickupDate) / (1000 * 60 * 60 * 24)
        );


        // Calculate total price

        const totalPrice = rentalDays * pricePerDay;


        // Create booking object

        const booking = {

            vehicleName: vehicleName,

            vehicleCategory: vehicleCategory,

            location: location,

            pickup: pickup,

            dropoff: dropoff,

            rentalDays: rentalDays,

            pricePerDay: pricePerDay,

            totalPrice: totalPrice

        };


        // Save booking information

        localStorage.setItem("rideEaseBooking", JSON.stringify(booking));


        // Return to main page

        window.location.href = "mainpage.html";

    });

});

// STEP 6: DISPLAY BOOKING DETAILS ON MAIN PAGE

const bookingSection = document.getElementById("booking-details");

if (bookingSection) {

    // Retrieve saved booking

    const savedBooking = localStorage.getItem("rideEaseBooking");

    if (savedBooking) {

        const booking = JSON.parse(savedBooking);

        const tableContainer = document.getElementById("booking-table-container");


        // Create a table

        const table = document.createElement("table");

        table.className = "booking-table";


        // Function to add rows to the table

        function addRow(heading, value) {

            const row = document.createElement("tr");

            const headingCell = document.createElement("th");

            const valueCell = document.createElement("td");

            headingCell.textContent = heading;

            valueCell.textContent = value;

            row.appendChild(headingCell);

            row.appendChild(valueCell);

            table.appendChild(row);

        }


        // Add booking information

        addRow("Vehicle", booking.vehicleName);

        addRow("Category", booking.vehicleCategory);

        addRow("Pickup Location", booking.location);

        addRow("Pickup Date", booking.pickup);

        addRow("Drop-off Date", booking.dropoff);

        addRow("Rental Days", booking.rentalDays);

        addRow("Price Per Day", "₹" + booking.pricePerDay);

        addRow("Total Amount", "₹" + booking.totalPrice);


        // Display the table

        tableContainer.appendChild(table);

        bookingSection.hidden = false;


        // Clear booking button

        const clearButton = document.getElementById("clear-booking");

        clearButton.addEventListener("click", function() {

            localStorage.removeItem("rideEaseBooking");

            bookingSection.hidden = true;

        });

    }

}