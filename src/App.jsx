import { useState } from "react";
import axios from "./api/axios";

function App() {
  const [data, setData] = useState({});
  const [location, setLocation] = useState("");

  const API_KEY = import.meta.env.VITE_WEATHER_KEY;

  const searchLocation = async (event) => {
    if (event.key === "Enter") {
      if (!location.trim()) return;

      try {
        const response = await axios.get(
          `/weather?q=${location}&units=metric&appid=${API_KEY}`
        );

        setData(response.data);
      } catch (error) {
        alert("Kota tidak ditemukan!");
        setData({});
      }

      setLocation("");
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center pt-20 px-4">
      <h1 className="text-4xl font-bold mb-8">Weather App</h1>

      <input
        type="text"
        value={location}
        onChange={(event) => setLocation(event.target.value)}
        onKeyDown={searchLocation}
        placeholder="Masukkan nama kota..."
        className="w-full max-w-sm rounded-2xl border border-white/20 bg-white/10 px-5 py-4 outline-none focus:border-blue-400"
      />

      {data.name && (
        <div className="mt-10 w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 text-center shadow-2xl backdrop-blur-md">
          <h2 className="text-3xl font-semibold">{data.name}</h2>

          <p className="mt-6 text-7xl font-bold">
            {data.main?.temp.toFixed()}°C
          </p>

          <p className="mt-4 text-xl uppercase tracking-widest text-blue-300">
            {data.weather?.[0]?.main}
          </p>

          <div className="mt-8 flex justify-between border-t border-white/10 pt-6">
            <div>
              <p className="text-sm text-gray-400">Kelembapan</p>
              <p className="text-lg font-bold">
                {data.main?.humidity}%
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-400">Angin</p>
              <p className="text-lg font-bold">
                {data.wind?.speed} MPH
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;