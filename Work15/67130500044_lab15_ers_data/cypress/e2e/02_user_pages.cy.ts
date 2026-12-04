// Task 5-8: API, EventListPage, EventCard link, EventDetailPage
import { API_URL } from "../support/commands";

describe("หน้าผู้ใช้ (Task 5-8)", () => {
  it("Task 5-6: EventListPage ดึงข้อมูลจาก json-server (GET /events)", () => {
    cy.intercept("GET", `${API_URL}/events`).as("getEvents");
    cy.visit("/events");
    cy.wait("@getEvents").then(({ response }) => {
      const events = response!.body as { name: string }[];
      cy.get(".event-card").should("have.length", events.length);
      cy.get(".event-card").first().should("contain", events[0].name);
    });
  });

  it("Task 6: แสดงข้อมูลใหม่ที่เพิ่มใน json-server (ไม่ได้ใช้ eventData.ts)", () => {
    cy.apiCreateEvent({ name: "Only In Json Server" }).then((created) => {
      cy.visit("/events");
      cy.contains(".event-card", "Only In Json Server").should("exist");
      cy.apiDeleteEvent(created.id);
    });
  });

  it("Task 7: 'More details' เป็น link ไป /events/:id", () => {
    cy.visit("/events");
    cy.get(".event-card").first().find("a.event-card__more").should("have.attr", "href", "/events/1");
    cy.get(".event-card").first().find("a.event-card__more").click();
    cy.location("pathname").should("eq", "/events/1");
  });

  it("Task 8: EventDetailPage อ่าน id จาก path แล้วเรียก GET /events/:id", () => {
    cy.intercept("GET", `${API_URL}/events/2`).as("getEvent");
    cy.visit("/events/2");
    cy.wait("@getEvent").its("response.body.name").then((name) => {
      cy.contains(".detail-card h1", name as string);
      cy.get('.breadcrumb [aria-current="page"]').should("have.text", name);
    });
  });

  it("Task 8: breadcrumb 'Events' เป็น link ไป /events", () => {
    cy.visit("/events/1");
    cy.contains(".breadcrumb a", "Events").should("have.attr", "href", "/events").click();
    cy.location("pathname").should("eq", "/events");
  });

  it("Task 8: 'Back to events' กลับไปหน้าก่อนหน้า (navigate(-1))", () => {
    cy.visit("/events");
    cy.get(".event-card a.event-card__more").eq(2).click();
    cy.location("pathname").should("eq", "/events/3");
    cy.contains("button", "Back to events").click();
    cy.location("pathname").should("eq", "/events");
  });
});
