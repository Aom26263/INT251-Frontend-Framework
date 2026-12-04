// Task 10-14: AdminEventListPage, links, delete + ConfirmDialog
import { API_URL } from "../support/commands";
describe("หน้าผู้ดูแล: รายการ (Task 10-14)", () => {
  it("Task 10: AdminEventListPage ดึงข้อมูลจาก GET /events", () => {
    cy.intercept("GET", `${API_URL}/events`).as("getEvents");
    cy.visit("/admin/events");
    cy.wait("@getEvents").then(({ response }) => {
      const n = (response!.body as unknown[]).length;
      cy.get(".event-table tbody tr").should("have.length", n);
      cy.get(".page__subtitle").should("contain", `${n} events in the system`);
    });
  });

  it("Task 11: 'Add Event +' เป็น link ไป /admin/events/new", () => {
    cy.visit("/admin/events");
    cy.contains("a", "Add Event").should("have.attr", "href", "/admin/events/new").click();
    cy.location("pathname").should("eq", "/admin/events/new");
  });

  it("Task 12: 'View' ไป /admin/events/:id และแสดงรายละเอียด", () => {
    cy.visit("/admin/events");
    cy.get(".event-table tbody tr").first().contains("a", "View").click();
    cy.location("pathname").should("eq", "/admin/events/1");
    cy.get(".detail-card h1").should("not.be.empty");
    cy.contains(".breadcrumb a", "Manage events").should("have.attr", "href", "/admin/events");
  });

  it("Task 13: 'Edit' ไป /admin/events/:id/edit", () => {
    cy.visit("/admin/events");
    cy.get(".event-table tbody tr").first().contains("a", "Edit").click();
    cy.location("pathname").should("eq", "/admin/events/1/edit");
  });

  describe("Task 14: Delete + ConfirmDialog", () => {
    let id = "";
    beforeEach(() => {
      cy.apiCreateEvent({ name: "Event To Delete" }).then((e) => (id = e.id));
    });
    afterEach(() => cy.apiDeleteEvent(id));

    it("กด Delete แสดง ConfirmDialog พร้อม message ของ event ที่เลือก", () => {
      cy.visit("/admin/events");
      cy.get(".dialog").should("not.exist");
      cy.contains("tr", "Event To Delete").contains("button", "Delete").click();
      cy.get(".dialog").should("be.visible");
      cy.get("#dialog-title").should("have.text", "Delete this event?");
      cy.get(".dialog p").should("contain", "Event To Delete").and("contain", "Bangkok");
    });

    it("กด Cancel ซ่อน dialog และไม่ลบข้อมูล (handleCancelDelete)", () => {
      cy.intercept("DELETE", `${API_URL}/events/*`).as("delete");
      cy.visit("/admin/events");
      cy.contains("tr", "Event To Delete").contains("button", "Delete").click();
      cy.get(".dialog").contains("button", "Cancel").click();
      cy.get(".dialog").should("not.exist");
      cy.contains("tr", "Event To Delete").should("exist");
      cy.get("@delete.all").should("have.length", 0);
    });

    it("กด Confirm ลบผ่าน API, ซ่อน dialog และลบแถวออก (handleConfirmDelete)", () => {
      cy.intercept("DELETE", `${API_URL}/events/*`).as("delete");
      cy.visit("/admin/events");
      cy.contains("tr", "Event To Delete").contains("button", "Delete").click();
      cy.get(".dialog .button--primary, .dialog .button--danger").last().click();
      cy.wait("@delete").its("request.url").should("match", new RegExp(`/events/${id}$`));
      cy.get(".dialog").should("not.exist");
      cy.contains("tr", "Event To Delete").should("not.exist");
      cy.request({ url: `${API_URL}/events/${id}`, failOnStatusCode: false })
        .its("status")
        .should("eq", 404);
    });
  });
});
