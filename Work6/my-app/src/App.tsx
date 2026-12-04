import { useState } from "react";
import "./App.css";

const initialFaqs = [
  {
    id: 1,
    question: "React คืออะไร?",
    answer:
      "React คือ Library ของ JavaScript สำหรับสร้าง UI แบบ Component-based พัฒนาโดย Meta",
  },
  {
    id: 2,
    question: "JSX คืออะไร?",
    answer:
      "JSX คือ syntax ที่ให้เขียน HTML ใน JavaScript ทำให้สร้าง UI ได้กระชับและอ่านง่ายขึ้น",
  },
  {
    id: 3,
    question: "Component ใน React คืออะไร?",
    answer:
      "Component คือฟังก์ชันหรือ Class ที่ return UI แบบ reusable นำมาประกอบกันเป็นแอปได้",
  },
  {
    id: 4,
    question: "Props คืออะไร?",
    answer:
      "Props คือข้อมูลที่ส่งจาก Parent ไป Child แบบ one-way ใช้สื่อสารและกำหนดค่าให้ Component",
  },
  {
    id: 5,
    question: "State คืออะไร?",
    answer:
      "State คือข้อมูลภายใน Component ที่เปลี่ยนค่าได้ เมื่อเปลี่ยน React จะ re-render อัตโนมัติ",
  },
  {
    id: 6,
    question: "useState ใช้ทำอะไร?",
    answer:
      "useState คือ Hook สำหรับเพิ่ม state ใน Functional Component คืนค่า [value, setter]",
  },
  {
    id: 7,
    question: "useEffect ใช้ทำอะไร?",
    answer:
      "useEffect ใช้จัดการ side effects เช่น fetch API, subscribe, ทำงานหลัง render ตาม dependencies",
  },
  {
    id: 8,
    question: "Virtual DOM คืออะไร?",
    answer:
      "Virtual DOM คือสำเนา DOM ในหน่วยความจำ React ใช้ diff ก่อนอัปเดต DOM จริงจึงเร็วขึ้น",
  },
  {
    id: 9,
    question: "Key ใน list สำคัญอย่างไร?",
    answer:
      "Key ช่วยให้ React ระบุ item แต่ละตัวได้ถูกต้อง เพิ่มประสิทธิภาพและป้องกันบั๊กตอนเพิ่ม/ลบ/เรียงลำดับ",
  },
  {
    id: 10,
    question: "Controlled Component คืออะไร?",
    answer:
      "Controlled Component คือ form ที่ค่า input ถูกควบคุมด้วย state ผ่าน value และ onChange",
  },
];

interface faq {
  id: number;
  question: string;
  answer: string;
}

function App() {
  const [faq, setFaq] = useState<faq[]>(initialFaqs);
  function toggleFaq(id: number) {
    setFaq((p: any[]) => p.map((faq) => faq.id === id ? {...faq, isOpen: !faq.isOpen} : faq))
  }
  return (
    <div>
      {faq.map((faqs: any) => (
        <dl key={faqs.id}>
          <dt onClick={() => toggleFaq(faqs.id)}>{faqs.question}</dt>
          <span>{faqs.isOpen ? '-' : '+'}</span>
          {faqs.isOpen && <dd>{faqs.answer}</dd>}
        </dl>
      ))}
    </div>
  );
}

export default App;
