import React, { useEffect, useState } from "react";
import { getStations } from "../services/api";
import StationCard from "../components/StationCard";
import axios from "axios";

const Dashboard = () => {

  const [stations, setStations] = useState([]);
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    fetchStations();

    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval);

  }, []);

  const fetchStations = async () => {
    const res = await axios.get("http://192.168.1.4:5000/api/stations");
    console.log(res?.data)
    setStations(res.data);
  };

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-4">
        Charging Station Dashboard
      </h1>

      <p className="mb-4 text-gray-600">
        Current Time (updates every second): {time}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stations.map((station) => (
          <StationCard
            key={station.id}
            station={station}
          />
        ))}
      </div>

    </div>
  );
};

export default Dashboard;