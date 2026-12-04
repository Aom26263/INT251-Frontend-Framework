// Task 15-17: AdminEventFormPage + EventForm (create / edit / cancel)
import { API_URL, sampleEvent } from "../support/commands";

describe("หน้าผู้ดูแล: ฟอร์ม (Task 15-17)", () => {
  const createdIds: string[] = [];
  afterEach(() => {
    createdIds.splice(0).forEach((id) => cy.apiDeleteEvent(id));
  });

  it("Task 15: โหมดเพิ่ม แสดง nav/header ของ Add event", () => {
    cy.visit("/admin/events/new");
    cy.contains(".breadcrumb a", "Manage events").should("have.attr", "href", "/admin/events");
    cy.get('.breadcrumb [aria-current="page"]').should("have.text", "Add event");
    cy.get(".page__header h1").should("have.text", "Add event");
    cy.get(".page__subtitle").should("have.text", "Create a new event for the public event list.");
    cy.get('button[type="submit"]').should("have.text", "Create event");
  });

  it("Task 17: <select> ดึง eventTypes จาก GET /eventTypes", () => {
    cy.intercept("GET", `${API_URL}/eventTypes`).as("getTypes");
    cy.visit("/admin/events/new");
    cy.wait("@getTypes").then(({ response }) => {
      const types = response!.body as { name: string }[];
      cy.get("#eventType option").should("have.length", types.length + 1);
      types.forEach((t) => cy.get("#eventType").contains("option", t.name));
    });
  });

  it("Task 16: เพิ่มข้อมูล เรียก createEvent (POST) แล้วกลับไป /admin/events", () => {
    cy.intercept("POST", `${API_URL}/events`).as("create");
    cy.visit("/admin/events/new");
    const e = { ...sampleEvent, name: "Created By Form" };
    cy.get("#name").type(e.name);
    cy.get("#eventType").select(e.eventType);
    cy.get("#organizer").type(e.organizer);
    cy.get("#description").type(e.description);
    cy.get("#image").type(e.image);
    cy.get("#location").type(e.location);
    cy.get("#venue").type(e.venue);
    cy.get("#startDate").type(e.startDate);
    cy.get("#endDate").type(e.endDate);
    cy.get("#startTime").type(e.startTime);
    cy.get("#endTime").type(e.endTime);
    cy.get("#capacity").clear().type(String(e.capacity));
    cy.get("#enrolledQuantity").clear().type(String(e.enrolledQuantity));
    cy.get("#registrationDeadline").type(e.registrationDeadline);
    cy.get("#likes").clear().type(String(e.likes));
    cy.contains("button", "Create event").click();

    cy.wait("@create").then(({ request, response }) => {
      expect(request.body).to.include({ name: e.name, eventType: e.eventType, location: e.location });
      createdIds.push(response!.body.id);
    });
    cy.location("pathname").should("eq", "/admin/events");
    cy.contains("tr", "Created By Form").should("exist");
  });

  it("Task 15-16: โหมดแก้ไข ดึงข้อมูลด้วย getEvent แล้วแสดงในฟอร์ม", () => {
    cy.apiCreateEvent({ name: "Event To Edit" }).then((created) => {
      createdIds.push(created.id);
      cy.visit(`/admin/events/${created.id}/edit`);
      cy.get('.breadcrumb [aria-current="page"]').should("have.text", "Event To Edit");
      cy.get(".page__header h1").should("have.text", "Edit event");
      cy.get(".page__subtitle").should("contain", "Update the detail").and("contain", "Event To Edit");
      cy.get("#name").should("have.value", "Event To Edit");
      cy.get("#eventType").should("have.value", sampleEvent.eventType);
      cy.get("#organizer").should("have.value", sampleEvent.organizer);
      cy.get("#location").should("have.value", sampleEvent.location);
      cy.get("#startDate").should("have.value", sampleEvent.startDate);
      cy.get("#capacity").should("have.value", String(sampleEvent.capacity));
      cy.get('button[type="submit"]').should("have.text", "Save changes");
    });
  });

  it("Task 16: แก้ไขข้อมูล เรียก updateEvent (PUT /events/:id) แล้วกลับไป /admin/events", () => {
    cy.apiCreateEvent({ name: "Before Update" }).then((created) => {
      createdIds.push(created.id);
      cy.intercept("PUT", `${API_URL}/events/${created.id}`).as("update");
      cy.visit(`/admin/events/${created.id}/edit`);
      cy.get("#name").should("have.value", "Before Update").clear().type("After Update");
      cy.get("#venue").clear().type("New Venue");
      cy.contains("button", "Save changes").click();
      cy.wait("@update").its("request.body").should("include", { name: "After Update", venue: "New Venue" });
      cy.location("pathname").should("eq", "/admin/events");
      cy.contains("tr", "After Update").should("exist");
      cy.contains("tr", "Before Update").should("not.exist");
    });
  });

  it("Task 17: ปุ่ม Cancel กลับไปหน้าก่อนหน้า", () => {
    cy.visit("/admin/events");
    cy.contains("a", "Add Event").click();
    cy.location("pathname").should("eq", "/admin/events/new");
    cy.contains("button", "Cancel").click();
    cy.location("pathname").should("eq", "/admin/events");
  });
});
