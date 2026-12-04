// booking.js
//
// Handles the "Book a Room" form on booking.html.
// Use rooms.js as your reference for how to fetch data and build
// HTML with template strings.

async function populateRoomSelect() {
  const select = document.getElementById("room-select");
  const rooms = await getRooms();
  for (const room of rooms) {
    const option = document.createElement("option");
    option.value = room.id;
    option.textContent = room.name;
    select.appendChild(option);
  
    
  }

  // TODO:
  // 1. Call getRooms() from api.js
  // 2. For each room, create an <option value="ROOM_ID">ROOM_NAME</option>
  // 3. Append the options to `select`
}

async function handleBookingSubmit(event) {
  event.preventDefault();

  const statusEl = document.getElementById("form-status");
  const roomId = document.getElementById("room-select").value;
  const clubName = document.getElementById("club-name").value;
  const date = document.getElementById("date").value;
  const startTime = document.getElementById("start-time").value;
  const endTime = document.getElementById("end-time").value;
  const purpose = document.getElementById("purpose").value;
  const bookingData = {
    roomId: roomId,
    clubName: clubName,
    date: date,
    startTime: startTime,
    endTime: endTime,
    purpose: purpose
  };
  const booking = await createBooking(bookingData);
  if (booking) {
    statusEl.textContent = "Booking created successfully!";
    statusEl.classList.add("success");
    event.target.reset();
  } else {
    statusEl.textContent = "Unable to create booking.";
    statusEl.classList.add("error");
  }
  // TODO:
  // 1. Read the form values (roomId, clubName, date, startTime, endTime, purpose)
  //    Hint: use document.getElementById(...).value for each field
  // 2. Build a bookingData object matching the shape described in api.js
  // 3. Call createBooking(bookingData) from api.js
  // 4. On success, show a message in statusEl (add class "success")
  //    and consider resetting the form with event.target.reset()
  // 5. On failure, show an error message in statusEl (add class "error")

}

document.addEventListener("DOMContentLoaded", () => {
  populateRoomSelect();
  document
    .getElementById("booking-form")
    .addEventListener("submit", handleBookingSubmit);
});
