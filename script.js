
// ===================================
// KIET EVENTSPHERE - JAVASCRIPT
// ===================================


// 1. SEARCH EVENTS

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

const eventCards = document.querySelectorAll(".event-card");
const noEvents = document.getElementById("noEvents");


function filterEvents() {

    const searchValue = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    let visibleEvents = 0;

    eventCards.forEach(function(card) {

        const eventName = card.querySelector("h3").textContent.toLowerCase();

        const eventCategory = card.dataset.category;

        const matchesSearch = eventName.includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            selectedCategory === eventCategory;

        if (matchesSearch && matchesCategory) {

            card.style.display = "block";
            visibleEvents++;

        } else {

            card.style.display = "none";

        }

    });

    if (visibleEvents === 0) {

        noEvents.hidden = false;

    } else {

        noEvents.hidden = true;

    }

}


// SEARCH INPUT EVENT
searchInput.addEventListener("input", filterEvents);


// CATEGORY FILTER EVENT
categoryFilter.addEventListener("change", filterEvents);


// 2. REGISTER BUTTONS


const registerButtons = document.querySelectorAll(".register-btn");

const selectedEvent = document.getElementById("selectedEvent");


registerButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const eventName = button.dataset.event;

        selectedEvent.value = eventName;

        document.getElementById("registration").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// 3. REGISTRATION FORM


const registrationForm = document.getElementById("registrationForm");

const successMessage = document.getElementById("successMessage");


registrationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();

    const email = document.getElementById("studentEmail").value.trim();

    const eventName = selectedEvent.value;


    if (name === "" || email === "" || eventName === "") {

        alert("Please fill in all the details!");

        return;

    }


    const registration = {

        name: name,

        email: email,

        event: eventName,

        date: new Date().toLocaleDateString()

    };


    // GET EXISTING REGISTRATIONS

    let registrations = JSON.parse(
        localStorage.getItem("eventRegistrations")
    ) || [];


    // ADD NEW REGISTRATION

    registrations.push(registration);


    // SAVE REGISTRATIONS

    localStorage.setItem(
        "eventRegistrations",
        JSON.stringify(registrations)
    );


    // DISPLAY SUCCESS MESSAGE

    successMessage.textContent =
        "Registration successful! Welcome to EventSphere, " + name + "!";


    // RESET FORM

    registrationForm.reset();

});


// 4. WEBSITE CONSOLE MESSAGE

console.log("Welcome to KIET EventSphere!");

console.log("EventSphere is running successfully.");
