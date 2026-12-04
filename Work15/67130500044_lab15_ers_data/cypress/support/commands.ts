/// <reference types="cypress" />

// URL ของ json-server
export const API_URL = "http://localhost:3000";

// ข้อมูลตัวอย่างสำหรับสร้าง event ในการทดสอบ
export const sampleEvent = {
  name: "Cypress Test Event",
  organizer: "INT251 Team",
  eventType: "Workshop",
  description: "Event created by Cypress for automated testing.",
  location: "Bangkok",
  venue: "KMUTT Auditorium",
  startDate: "2026-12-01",
  endDate: "2026-12-02",
  startTime: "09:00",
  endTime: "16:00",
  capacity: 100,
  enrolledQuantity: 10,
  registrationDeadline: "2026-11-25",
  likes: 5,
  image: "/images/event-05.jpg",
};

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      /** สร้าง event ผ่าน json-server โดยตรง แล้วคืนค่า event ที่สร้าง */
      apiCreateEvent(overrides?: Partial<typeof sampleEvent>): Chainable<{ id: string; name: string }>;
      /** ลบ event ผ่าน json-server โดยตรง (ไม่ error ถ้าไม่พบ) */
      apiDeleteEvent(id: string): Chainable<void>;
    }
  }
}

Cypress.Commands.add("apiCreateEvent", (overrides = {}) => {
  return cy
    .request("POST", `${API_URL}/events`, { ...sampleEvent, ...overrides })
    .its("body");
});

Cypress.Commands.add("apiDeleteEvent", (id: string) => {
  cy.request({
    method: "DELETE",
    url: `${API_URL}/events/${id}`,
    failOnStatusCode: false,
  });
});
