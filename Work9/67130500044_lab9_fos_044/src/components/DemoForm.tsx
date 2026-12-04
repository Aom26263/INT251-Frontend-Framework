import { useState } from 'react';

export default function DemoForm() {
  const [name, setName] = useState<string>('');
  return (
  <>
  <input type="text" name="name" value={name} onChange={(e) => setName(e.target.value)} />
  <p>{name}</p>
  </>
  )
}