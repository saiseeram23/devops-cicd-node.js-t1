
const test = require("node:test");
const assert = require("node:assert/strict");
const app = require("../src/server");

let server;
let baseUrl;

test("Start test server", async (t) => {
  server = app.listen(0);

  await new Promise((resolve) => {
    server.once("listening", resolve);
  });

  baseUrl = `http://127.0.0.1:${server.address().port}`;

  t.after(async () => {
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) reject(error);
        else resolve();
      });
    });
  });

  await t.test("GET / should return OpsDesk information", async () => {
    const response = await fetch(baseUrl);
    const data = await response.json();

    assert.equal(response.status, 200);
    assert.equal(data.application, "OpsDesk");
  });

  await t.test("GET /health should return healthy status", async () => {
    const response = await fetch(`${baseUrl}/health`);
    const data = await response.json();

    assert.equal(response.status, 200);
    assert.equal(data.status, "healthy");
  });

  await t.test("GET /health/ready should return ready status", async () => {
    const response = await fetch(`${baseUrl}/health/ready`);
    const data = await response.json();

    assert.equal(response.status, 200);
    assert.equal(data.status, "ready");
  });

  await t.test("POST /api/incidents should create an incident", async () => {
    const response = await fetch(`${baseUrl}/api/incidents`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: "Production API unavailable",
        description: "API returning HTTP 500 errors",
        severity: "P1"
      })
    });

    const data = await response.json();

    assert.equal(response.status, 201);
    assert.equal(data.incident.title, "Production API unavailable");
    assert.equal(data.incident.severity, "P1");
  });

  await t.test("GET /api/incidents should list incidents", async () => {
    const response = await fetch(`${baseUrl}/api/incidents`);
    const data = await response.json();

    assert.equal(response.status, 200);
    assert.ok(data.total >= 1);
  });

  await t.test("GET /api/metrics should return incident metrics", async () => {
    const response = await fetch(`${baseUrl}/api/metrics`);
    const data = await response.json();

    assert.equal(response.status, 200);
    assert.ok(data.totalIncidents >= 1);
  });

  await t.test("Unknown routes should return 404", async () => {
    const response = await fetch(`${baseUrl}/unknown`);

    assert.equal(response.status, 404);
  });
});
