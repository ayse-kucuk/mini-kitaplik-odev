import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Login from "./login.jsx";

function App() {
  const [count, setCount] = useState(0);
  const users = [
    { id: 1, name: "Ayşe Yılmaz", role: "Developer" },
    { id: 2, name: "Mehmet Kaya", role: "Tasarımcı" },
    { id: 3, name: "Fatma Çelik", role: "Proje Yöneticisi" },
    { id: 4, name: "Ali Demir", role: "Analist" },
  ];
  const isim = "Ayse";
  const karsilama = {
    selamlama: "Merhaba ",
    isim: "Ayse",
  };
  // const [firstName, SetFirstName] = useState("NEO");

  return (
    <>
      <div>
        {/* {firstName} */}
        <h1>
          {karsilama.selamlama}
          {karsilama.isim}
        </h1>
      </div>
      <Login />
      <label htmlFor="Arama"> Ara: </label>
      <input id="Arama" type="text" />
      <h2>Kullanıcı Listesi</h2>
      <ul>
        {/* 2. map() Metodu ile Listeleme */}
        {users.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong> - {user.role}
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
