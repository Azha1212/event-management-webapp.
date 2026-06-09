const eventForm = document.getElementById("eventForm");
const eventsList = document.getElementById("eventsList");
const warningMessage = document.getElementById("warningMessage");
const searchInput = document.getElementById("searchInput");
const currentYear = document.getElementById("currentYear");

const events = [
  {
    name: "Spring Networking Meetup",
    date: "2026-04-20",
    description: "Connect with local professionals in a casual networking environment.",
  },
  {
    name: "Summer Product Launch",
    date: "2026-08-10",
    description: "Introducing the newest event planning tools and services.",
  },
  {
    name: "Autumn Workshop Series",
    date: "2025-11-15",
    description: "Hands-on training on event marketing and audience growth strategies.",
  },
];

function formatDate(value) {
  const options = { year: "numeric", month: "long", day: "numeric" };
  return new Date(value).toLocaleDateString(undefined, options);
}

function isPastDate(dateString) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const eventDate = new Date(dateString);
  return eventDate < today;
}

function sortEvents() {
  events.sort((a, b) => new Date(a.date) - new Date(b.date));
}

function renderEvents(filter = "") {
  sortEvents();
  eventsList.innerHTML = "";

  const normalizedFilter = filter.trim().toLowerCase();
  const filteredEvents = events.filter((event) => {
    const nameMatch = event.name.toLowerCase().includes(normalizedFilter);
    const dateMatch = event.date.includes(normalizedFilter);
    return !normalizedFilter || nameMatch || dateMatch;
  });

  if (filteredEvents.length === 0) {
    eventsList.innerHTML = "<p class='no-events'>No events match your search.</p>";
    return;
  }

  filteredEvents.forEach((event, index) => {
    const card = document.createElement("article");
    const past = isPastDate(event.date);
    card.className = `event-card ${past ? "past" : "upcoming"}`;
    card.innerHTML = `
      <h3 class="event-title">${event.name}</h3>
      <div class="event-meta">
        <span>${formatDate(event.date)}</span>
        <span>${past ? "Past event" : "Upcoming event"}</span>
      </div>
      <p class="event-description">${event.description}</p>
      <div class="event-actions">
        <button type="button" class="btn btn-delete" data-index="${index}">Delete</button>
      </div>
    `;

    eventsList.appendChild(card);
  });
}

function clearForm() {
  eventForm.reset();
}

function showWarning(message) {
  warningMessage.textContent = message;
}

function addEvent(event) {
  event.preventDefault();
  const name = document.getElementById("eventName").value.trim();
  const date = document.getElementById("eventDate").value;
  const description = document.getElementById("eventDescription").value.trim();

  if (!name || !date || !description) {
    showWarning("Please complete all fields before adding an event.");
    return;
  }

  events.push({ name, date, description });
  clearForm();
  showWarning("");
  renderEvents(searchInput.value);
}

function deleteEvent(event) {
  const button = event.target.closest("button[data-index]");
  if (!button) {
    return;
  }

  const index = Number(button.dataset.index);
  events.splice(index, 1);
  renderEvents(searchInput.value);
}

function handleSearch() {
  renderEvents(searchInput.value);
}

function bootstrap() {
  currentYear.textContent = new Date().getFullYear();
  eventForm.addEventListener("submit", addEvent);
  eventsList.addEventListener("click", deleteEvent);
  searchInput.addEventListener("input", handleSearch);
  renderEvents();
}

bootstrap();
