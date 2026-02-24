import React, { useEffect, useState } from "react";
import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, onValue } from "firebase/database";
import "./App.css";

/* ---------- FIREBASE CONFIG ---------- */
const firebaseConfig = {
  apiKey: "AIzaSyAy0xW7XeL1IrtXWcHSdNS9lYkEct3yilM",
  authDomain: "ledcontrol-92456.firebaseapp.com",
  databaseURL:
    "https://ledcontrol-92456-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "ledcontrol-92456",
  storageBucket: "ledcontrol-92456.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};

/* ---------- INIT FIREBASE ---------- */
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

function App() {
  const [ledState, setLedState] = useState(0);

  /* ---------- READ FROM FIREBASE ---------- */
  useEffect(() => {
    const ledRef = ref(db, "led");

    const unsubscribe = onValue(ledRef, (snapshot) => {
      const value = snapshot.val();
      setLedState(value);
    });

    return () => unsubscribe();
  }, []);

  /* ---------- WRITE TO FIREBASE ---------- */
  const toggleLED = () => {
    const newState = ledState === 1 ? 0 : 1;
    set(ref(db, "led"), newState);
  };

  return (
    <div className="container">
      <h1>ESP8266 LED Control</h1>

      <div className={`led-status ${ledState ? "on" : "off"}`}>
        {ledState ? "LED ON" : "LED OFF"}
      </div>

      <button onClick={toggleLED}>
        {ledState ? "Turn OFF" : "Turn ON"}
      </button>
    </div>
  );
}

export default App;