import { useEffect, useState } from 'react';
import axios from 'axios';

type HealthResponse = {
  success : boolean;
  message : string;
}

function App (){
  const [message,setMessage] = useState("backend kontrol ediliyor");
  const [error,setError] = useState("");

  useEffect(() => {
    axios 
      .get<HealthResponse>("http://localhost:5001/api/healt")
      .then((ressponse) => {
        setMessage(ressponse.data.message);
      })
      .catch(() => {
        setError("backend hatasi baglanti kurulamadi");
      })
  },[])

    return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>React Togris Admin Dashboard</h1>

      {error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : (
        <p style={{ color: "green" }}>{message}</p>
      )}
    </main>
  );
  
}

export default App;

