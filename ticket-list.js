/* ===============================
   SAFE LOGIN USER RESOLVER
================================ */
function getLoggedInUser() {
  try {
    const user = JSON.parse(localStorage.getItem("loggedInUser")) || {};
    return {
      name: user.name || user.fullName || user.username || "Guest User",
      role: user.role || user.userRole || "End User"
    };
  } catch {
    return { name: "Guest User", role: "End User" };
  }
}

const loggedInUser = getLoggedInUser();

/* ===============================
   SAMPLE DATA (FIRST LOAD ONLY)
================================ */
if (!localStorage.getItem("tickets")) {
  const sampleTickets = [
    {
      number: "TCK-001",
      description: "Login page not loading",
      priority: "High",
      state: "Open",
      openedBy: loggedInUser.role,
      openedDate: "2025-01-02 10:00"
    },
    {
      number: "TCK-002",
      description: "Email notifications delayed",
      priority: "Medium",
      state: "In Progress",
      openedBy: loggedInUser.role,
      openedDate: "2025-01-01 09:30"
    }
  ];
  localStorage.setItem("tickets", JSON.stringify(sampleTickets));
}

/* ===============================
   USER INFO (TOP RIGHT)
================================ */
document.getElementById("username").textContent = loggedInUser.name;
document.getElementById("userAvatar").textContent =
  loggedInUser.name.charAt(0).toUpperCase();

/* ===============================
   STATE
================================ */
let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

const searchInput = document.getElementById("searchInput");
const priorityFilter = document.getElementById("priorityFilter");
const stateFilter = document.getElementById("stateFilter");
const tableContainer = document.getElementById("tableContainer");

/* ===============================
   DATE FORMATTER
================================ */
function formatOpenedDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (isNaN(d)) return dateStr;

  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");

  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}

/* ===============================
   RENDER TICKETS
================================ */
function renderTickets() {
  const searchText = searchInput.value.toLowerCase();
  const priority = priorityFilter.value;
  const state = stateFilter.value;

  const filteredTickets = tickets.filter(t =>
    (
      t.number +
      t.description +
      t.openedBy +
      t.openedDate
    ).toLowerCase().includes(searchText) &&
    (priority === "" || t.priority === priority) &&
    (state === "" || t.state === state)
  );

  if (!filteredTickets.length) {
    tableContainer.innerHTML = `
      <div class="empty-state">
        <h2>No tickets found</h2>
        <p>Create a new ticket to get started</p>
      </div>
    `;
    return;
  }

  tableContainer.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Number</th>
          <th>Description</th>
          <th>Priority</th>
          <th>State</th>
          <th>Opened By</th>
          <th>Opened Date</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        ${filteredTickets.map((t, i) => `
          <tr>
            <td data-label="Number">
              <a href="ticket-detail.html?ticket=${t.number}">
                ${t.number}
              </a>
            </td>
            <td data-label="Description">${t.description}</td>
            <td data-label="Priority">${t.priority}</td>
            <td data-label="State">${t.state}</td>
            <td data-label="Opened By">${t.openedBy}</td>
            <td data-label="Opened Date">${formatOpenedDate(t.openedDate)}</td>
            <td data-label="Actions">
              <button onclick="deleteTicket(${i})">Delete</button>
            </td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

/* ===============================
   DELETE
================================ */
function deleteTicket(index) {
  Swal.fire({
    title: "Delete ticket?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#EF4444"
  }).then(res => {
    if (res.isConfirmed) {
      tickets.splice(index, 1);
      localStorage.setItem("tickets", JSON.stringify(tickets));
      renderTickets();
    }
  });
}

/* ===============================
   EVENTS
================================ */
searchInput.addEventListener("input", renderTickets);
priorityFilter.addEventListener("change", renderTickets);
stateFilter.addEventListener("change", renderTickets);

/* ===============================
   INIT
================================ */
renderTickets();
