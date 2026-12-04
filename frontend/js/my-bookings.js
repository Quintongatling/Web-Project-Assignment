// my-bookings.js
//
// Renders the list of bookings on my-bookings.html and lets the
// user cancel a booking. Use rooms.js as your reference.

async function renderBookings() {
  const container = document.getElementById("bookings-list");
  const bookings = await getBookings();
  if (bookings.length === 0) {
    container.innerHTML = "<p>You have no bookings yet.</p>";
    return;
  }
  const bookingItems = [];
  for (const booking of bookings) {
    const room = await getRoomById(booking.roomId);
    const item = `
  <div class="booking-item">
    <h3>${room.name}</h3>
    <p>Club: ${booking.clubName}</p>
    <p>Date: ${booking.date}</p>
    <p>Time: ${booking.startTime} - ${booking.endTime}</p>
    <p>Purpose: ${booking.purpose}</p>
    <button data-id="${booking.id}">Cancel</button>
  </div>
`;
  bookingItems.push(item);

  }

  // TODO:
  // 1. Call getBookings() from api.js
  // 2. If there are no bookings, show a friendly message
  // 3. Otherwise, build one .booking-item div per booking, each with:
  //    - room name / id, club name, date, start-end time, purpose
  //    - a "Cancel" button with a data-id attribute set to the booking id
  // 4. Set container.innerHTML to the joined HTML
  // 5. Attach click listeners to each "Cancel" button that call
  //    handleCancelClick(bookingId)

  container.innerHTML = bookingItems.join("");
  const cancelButtons = container.querySelectorAll("button[data-id]");
  for (const button of cancelButtons) {
    button.addEventListener("click", function () {
      handleCancelClick(button.dataset.id);
    });

  }
}

async function handleCancelClick(bookingId) {
  await deleteBooking(bookingId);
  await renderBookings();
  // TODO:
  // 1. Call deleteBooking(bookingId) from api.js
  // 2. Re-render the bookings list (call renderBookings() again)
}

document.addEventListener("DOMContentLoaded", renderBookings);
