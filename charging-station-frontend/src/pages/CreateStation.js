import React from "react";
import StationForm from "../components/StationForm";
import { createStation } from "../services/api";
import { useNavigate } from "react-router-dom";

const CreateStation = () => {

  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    await createStation(data);
    navigate("/");
  };

  return (
    <div className="p-6">

      <h2 className="text-2xl font-bold mb-4">
        Add Charging Station
      </h2>

      <StationForm onSubmit={handleSubmit} />

    </div>
  );
};

export default CreateStation;