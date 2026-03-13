import React from "react";

const StationCard = ({ station }) => {

  const statusColor =
    station.status === "Operational"
      ? "text-green-600"
      : "text-red-600";

  return (
    <div className="bg-white shadow-lg rounded-lg p-4 hover:scale-105 transition-transform duration-300">
      
      <img
        src={station.image}
        alt={station.stationName}
        className="w-full h-40 object-cover rounded"
      />

      <h2 className="text-xl font-bold mt-2">
        {station.stationName}
      </h2>

      <p className="text-gray-600">
        {station.locationAddress} - {station.pinCode}
      </p>

      <p className="text-sm">
        Connector: {station.connectorType}
      </p>

      <p className={`font-semibold ${statusColor}`}>
        {station.status}
      </p>

      <a
        href={station.locationLink}
        target="_blank"
        rel="noreferrer"
        className="text-blue-500 underline"
      >
        View Location
      </a>
    </div>
  );
};

export default StationCard;