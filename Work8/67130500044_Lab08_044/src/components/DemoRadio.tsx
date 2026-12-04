import { useState } from "react";
export default function DemoRadio() {
  const [gender, setGender] = useState<string>("");
  return (
    <>
      <input
        name="myGender"
        type="radio"
        value="male"
        checked={gender == "male"}
        onChange={(e) => setGender(e.target.value)}
      />
      <label>Male</label>
      <br />
      <input
        name="myGender"
        type="radio"
        value="female"
        checked={gender == "female"}
        onChange={(e) => setGender(e.target.value)}
      />
      <label>Female</label>
      <br />
    </>
  );
}
