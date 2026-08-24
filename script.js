const form = document.getElementById("applicationForm");
const applicationList = document.getElementById("applicationList");
const filterStatus = document.getElementById("filterStatus");

let applications = JSON.parse(localStorage.getItem("applications")) || [];

function saveApplications() {
  localStorage.setItem("applications", JSON.stringify(applications));
}

function renderApplications() {
  const selectedStatus = filterStatus.value;

  let filteredApplications = applications;

  if (selectedStatus !== "Alle") {
    filteredApplications = applications.filter(function (application) {
      return application.status === selectedStatus;
    });
  }

  applicationList.innerHTML = "";

  if (filteredApplications.length === 0) {
    applicationList.innerHTML = '<p class="empty-message">Noch keine Bewerbungen vorhanden.</p>';
    return;
  }

  filteredApplications.forEach(function (application) {
    const card = document.createElement("div");
    card.className = "application-card";

    card.innerHTML = `
      <h3>${application.company}</h3>
      <p><strong>Position:</strong> ${application.position}</p>
      <p><strong>Datum:</strong> ${application.date}</p>
      <p><strong>Notizen:</strong> ${application.notes || "Keine Notizen"}</p>
      <span class="status">${application.status}</span>
      <br />
      <button class="delete-btn" onclick="deleteApplication(${application.id})">
        Löschen
      </button>
    `;

    applicationList.appendChild(card);
  });
}

function deleteApplication(id) {
  applications = applications.filter(function (application) {
    return application.id !== id;
  });

  saveApplications();
  renderApplications();
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const newApplication = {
    id: Date.now(),
    company: document.getElementById("company").value,
    position: document.getElementById("position").value,
    status: document.getElementById("status").value,
    date: document.getElementById("date").value,
    notes: document.getElementById("notes").value
  };

  applications.push(newApplication);
  saveApplications();
  renderApplications();

  form.reset();
});

filterStatus.addEventListener("change", renderApplications);

renderApplications();