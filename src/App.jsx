import { useState } from 'react';
import './App.css'

export default function App() {
  console.log("pp");
  const [count, setCount] = useState(0);

const onClickCountUp = ()=> {
  setCount(count + 1);
}

  return (
    <>
        <p>{count}</p>
        <button onClick={onClickCountUp}>カウントアップ</button>
    </>
  );
}