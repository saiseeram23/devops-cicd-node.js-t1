
let incidents = [];
let nextId = 1;

function createIncident(data) {
  const incident = {
    id: nextId++,
    title: data.title,
    description: data.description,
    severity: data.severity,
    status: "OPEN",
    createdAt: new Date().toISOString(),
    resolvedAt: null
  };

  incidents.push(incident);
  return incident;
}

function getAllIncidents() {
  return incidents;
}

function updateIncident(id, updates) {
  const incident = incidents.find(item => item.id === id);

  if (!incident) return null;

  if (updates.status) {
    incident.status = updates.status;

    if (updates.status === "RESOLVED") {
      incident.resolvedAt = new Date().toISOString();
    }
  }

  return incident;
}

module.exports = {
  createIncident,
  getAllIncidents,
  updateIncident
};
