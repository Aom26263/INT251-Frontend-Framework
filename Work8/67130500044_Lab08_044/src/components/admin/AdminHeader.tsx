import type { ReactNode } from "react";

export default function AdminHeader({ children, openAddForm }: { children: ReactNode; openAddForm: () => void; }) {
  return (
    <>
      <div className="admin-header">
        <div>
          <h2 className="admin-title">จัดการรายการอาหาร</h2>
          <p className="admin-subtitle">{children}</p>
        </div>
        <button className="admin-button primary" onClick={openAddForm}>+ เพิ่มรายการอาหาร</button>
      </div>
    </>
  );
}
