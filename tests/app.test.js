import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";

import app from "../src/app.js";

let server;
let baseURL;

before(async () => {
  server = app.listen(0, "127.0.0.1");

  await once(server, "listening");

  const port = server.address().port;

  baseURL = `http://127.0.0.1:${port}`;
});

after(() => {
  server.close();
});

test("GET / returns a welcome message", async () => {
  const response = await fetch(`${baseURL}/`);

  assert.equal(response.status, 200);

  const data = await response.json();

  assert.equal(data.message, "Welcome to AZ Slot Booking");
});

test("GET /health returns server health", async () => {
  const response = await fetch(`${baseURL}/health`);

  assert.equal(response.status, 200);

  const data = await response.json();

  assert.equal(data.status, "ok");
  assert.equal(data.service, "az-booking");
});

test("GET /mentors returns a list of mentors", async () => {
  const response = await fetch(`${baseURL}/mentors`);

  assert.equal(response.status, 200);

  const mentors = await response.json();

  assert.equal(mentors.length, 2);
  assert.equal(mentors[0].subject, "Graphs");
});
