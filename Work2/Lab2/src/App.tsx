import "./App.css";

const foods: FoodItem[] = [
  {
    id: "krapao",
    categoryId: "main",
    name: "ผัดกะเพราหมูสับ",
    description: "ผัดกะเพราเนื้อแน่น เสิร์ฟพร้อมไข่ดาว",
    price: 55,
    imageUrl: "/images/krapao.svg",
  },
  {
    id: "khao-phat",
    categoryId: "main",
    name: "ข้าวผัดกุ้ง",
    description: "ข้าวผัดหอมกระเทียม กับกุ้งสด",
    price: 60,
    imageUrl: "/images/khao-phat.svg",
  },
  {
    id: "sukiyaki",
    categoryId: "main",
    name: "สุกี้แห้งหมู",
    description: "สุกี้แห้งรสจัด หมูนุ่ม ๆ",
    price: 65,
    imageUrl: "/images/sukiyaki.svg",
  },
  {
    id: "tom-yum",
    categoryId: "main",
    name: "ต้มยำกุ้ง",
    description: "ต้มยำกุ้งน้ำข้น ใส่กุ้งตัวใหญ่",
    price: 90,
    imageUrl: "/images/tom-yum.svg",
  },
  {
    id: "popia",
    categoryId: "snack",
    name: "ปอเปี๊ยะทอด",
    description: "ปอเปี๊ยะทอดกรอบ 3 ชิ้น พร้อมซอส",
    price: 35,
    imageUrl: "/images/popia.svg",
  },
  {
    id: "wing",
    categoryId: "snack",
    name: "ปีกไก่ทอด",
    description: "ปีกไก่ทอดกรอบ 4 ชิ้น",
    price: 45,
    imageUrl: "/images/wing.svg",
  },
  {
    id: "fries",
    categoryId: "snack",
    name: "มันฝรั่งทอด",
    description: "เฟรนช์ฟรายส์กรอบ ๆ เกลือปรุงรส",
    price: 40,
    imageUrl: "/images/fries.svg",
  },
  {
    id: "sausage",
    categoryId: "snack",
    name: "ไส้กรอกย่าง",
    description: "ไส้กรอกย่าง 2 ชิ้น พร้อมซอสมะเขือเทศ",
    price: 30,
    imageUrl: "/images/sausage.svg",
  },
  {
    id: "soda",
    categoryId: "drink",
    name: "น้ำอัดลม",
    description: "โคล่าเย็น ๆ พร้อมน้ำแข็ง",
    price: 20,
    imageUrl: "/images/soda.svg",
  },
  {
    id: "juice",
    categoryId: "drink",
    name: "น้ำผลไม้สด",
    description: "น้ำส้มคั้นสด 1 แก้ว",
    price: 35,
    imageUrl: "/images/juice.svg",
  },
  {
    id: "bubble-tea",
    categoryId: "drink",
    name: "ชานมไข่มุก",
    description: "ชานมสด ใส่ไข่มุกนุ่มหนึบ",
    price: 45,
    imageUrl: "/images/bubble-tea.svg",
  },
  {
    id: "iced-coffee",
    categoryId: "drink",
    name: "กาแฟเย็น",
    description: "กาแฟเย็นเข้มข้น หอมมัน",
    price: 40,
    imageUrl: "/images/iced-coffee.svg",
  },
  {
    id: "ice-cream",
    categoryId: "dessert",
    name: "ไอศกรีม",
    description: "ไอศกรีมวนิลาโคน 2 ลูก",
    price: 39,
    imageUrl: "/images/ice-cream.svg",
  },
  {
    id: "mango-sticky",
    categoryId: "dessert",
    name: "ข้าวเหนียวมะม่วง",
    description: "ข้าวเหนียวมูนหนึบ กับมะม่วงสุก",
    price: 55,
    imageUrl: "/images/mango-sticky.svg",
  },
  {
    id: "brownie",
    categoryId: "dessert",
    name: "บราวนี่",
    description: "บราวนี่ช็อกโกแลตเข้มข้น",
    price: 49,
    imageUrl: "/images/brownie.svg",
  },
  {
    id: "egg-tart",
    categoryId: "dessert",
    name: "ทาร์ตไข่",
    description: "ทาร์ตไข่หอมเนย 2 ชิ้น",
    price: 35,
    imageUrl: "/images/egg-tart.svg",
  },
];

interface FoodItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

function App() {
  return (
    <>
      <div className="App">
        <Header />
        <main className="content">
          <section className="menu-section">
            <div className="food-grid">
              <FoodCard />
            </div>
          </section>
        </main>
      </div>
    </>
  );
}

function Header() {
  return (
    <header className="header">
      <h1>Food Ordering System</h1>
    </header>
  );
}

function FoodCard() {
  return (
    <>
      {foods.map((food: FoodItem) => (
        <div className="food-card" key={food.id}>
          <img src={food.imageUrl} alt={food.name} className="food-image" />
          <div className="food-body">
            <h3 className="food-name">{food.name}</h3>
            <p className="food-description">{food.description}</p>
            <div className="food-footer">
              <span className="food-price">{food.price}</span>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}

export default App;
