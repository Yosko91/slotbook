// CH-11 (Issue #44): the BR-10 rule of CH-09 (booking closes 3 hours before the start) is written
// on "Find a session" and above the move list. TEST-98 (E2E, AC-67).
// Screenshots go to CH11_SHOTS (default test-results/ch11, not in Git).
import { expect, test } from "@playwright/test";
import { STUDENT, TUTOR, apiAs, calculusId, createSlot, login, resetE2EData } from "./helpers";

const SHOTS = process.env.CH11_SHOTS ?? "test-results/ch11";
const HINT = "You can book a slot until 3 hours before it starts.";

test.beforeAll(resetE2EData);

test("TEST-98 Find a session and the move list say that booking closes 3 hours before the start (AC-67)", async ({ page }) => {
  // Ploy has a booking 5 days ahead, and a second open slot exists for the move list
  const tutorApi = await apiAs(TUTOR.email);
  const scheduleId = await calculusId(tutorApi);
  const slot = await createSlot(tutorApi, scheduleId, 5);
  await createSlot(tutorApi, scheduleId, 6);
  const ploy = await apiAs(STUDENT.email);
  const booked = await ploy.post("/api/bookings", { data: { slotId: slot.id, topic: "Derivatives of trig functions" } });
  expect(booked.status()).toBe(201);
  const bookingId = (await booked.json()).id;

  await login(page, STUDENT.email);
  await page.goto("/slots");
  await page.getByLabel("Subject").selectOption({ label: "Calculus I" });
  await expect(page.getByText(HINT)).toBeVisible();
  await page.screenshot({ path: `${SHOTS}/CH11-01-find-session-hint.png`, fullPage: true });

  await page.goto(`/bookings/${bookingId}`);
  await page.getByRole("button", { name: "Move to another slot" }).click();
  await expect(page.getByRole("heading", { name: /Move to another slot/ })).toBeVisible();
  await expect(page.getByText(HINT)).toBeVisible();
  await page.screenshot({ path: `${SHOTS}/CH11-02-move-list-hint.png`, fullPage: true });

  await ploy.dispose();
  await tutorApi.dispose();
});
