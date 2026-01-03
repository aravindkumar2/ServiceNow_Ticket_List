const params = new URLSearchParams(window.location.search);
const ticketNumber = params.get("ticket");

let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

let ticket = tickets.find(t => t.number === ticketNumber);

if (!ticket) {
  alert("Ticket not found");
  window.location.href = "ticket-list.html";
}

document.getElementById("ticketNumber").textContent = ticket.number;
document.getElementById("description").value = ticket.description;
document.getElementById("priority").value = ticket.priority;
document.getElementById("state").value = ticket.state;
document.getElementById("openedBy").value = ticket.openedBy;
document.getElementById("openedDate").value = ticket.openedDate;

function updateTicket() {
  ticket.description = document.getElementById("description").value;
  ticket.priority = document.getElementById("priority").value;
  ticket.state = document.getElementById("state").value;
  ticket.openedBy = document.getElementById("openedBy").value;
  ticket.openedDate = document.getElementById("openedDate").value;

  localStorage.setItem("tickets", JSON.stringify(tickets));
  window.location.href = "ticket-list.html";
}
