// Task 1-4, 9: BrowserRouter, Routes, Nested Route + AppLayout, AppHeader links
describe("Routing & Layout (Task 1-4, 9)", () => {
  it("Task 3: / redirect ไป /events", () => {
    cy.visit("/");
    cy.location("pathname").should("eq", "/events");
  });

  it("Task 4: ทุกหน้าใน Nested Route แสดง AppHeader อยู่ใน AppLayout", () => {
    const paths = [
      "/events",
      "/events/1",
      "/admin/events",
      "/admin/events/1",
      "/admin/events/new",
      "/admin/events/1/edit",
    ];
    paths.forEach((p) => {
      cy.visit(p);
      cy.get(".app-shell .app-header").should("have.length", 1);
      cy.get(".app-header__brand").should("have.text", "FlowFest");
      cy.get(".app-shell main.app-main .page").should("exist");
    });
  });

  it("Task 3: path ที่ไม่มี แสดง NotFoundPage (อยู่นอก AppLayout)", () => {
    cy.visit("/this-page-does-not-exist");
    cy.contains("h3", "Page not found").should("be.visible");
    cy.get(".app-header").should("not.exist");
    cy.contains("a", "Back to events").click();
    cy.location("pathname").should("eq", "/events");
  });

  it("Task 9: avatar ใน AppHeader เป็น link สลับหน้าผู้ใช้/ผู้ดูแล", () => {
    cy.visit("/events");
    cy.get(".app-header a.avatar").should("have.length", 2);
    cy.get('.app-header a.avatar[href="/admin/events"]').click();
    cy.location("pathname").should("eq", "/admin/events");
    cy.contains("h1", "Manage events");
    cy.get('.app-header a.avatar[href="/events"]').click();
    cy.location("pathname").should("eq", "/events");
    cy.get(".event-grid").should("exist");
  });
});
