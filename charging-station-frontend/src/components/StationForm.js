import React, { useState } from "react";

const StationForm = ({ onSubmit }) => {

  const [formData, setFormData] = useState({
    stationName: "",
    locationAddress: "",
    pinCode: "",
    connectorType: "",
    status: "",
    image: "",
    locationLink: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (

    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 shadow rounded space-y-4"
    >

      <input
        type="text"
        name="stationName"
        placeholder="Station Name"
        onChange={handleChange}
        className="w-full border p-2 rounded"
      />

      <input
        type="text"
        name="locationAddress"
        placeholder="Address"
        onChange={handleChange}
        className="w-full border p-2 rounded"
      />

      <input
        type="text"
        name="pinCode"
        placeholder="Pin Code"
        onChange={handleChange}
        className="w-full border p-2 rounded"
      />

      <input
        type="text"
        name="connectorType"
        placeholder="Connector Type"
        onChange={handleChange}
        className="w-full border p-2 rounded"
      />

      <select
        name="status"
        onChange={handleChange}
        className="w-full border p-2 rounded"
      >
        <option value="">Select Status</option>
        <option value="Operational">Operational</option>
        <option value="Maintenance">Maintenance</option>
      </select>

      <input
        type="text"
        name="image"
        placeholder="Image URL"
        onChange={handleChange}
        className="w-full border p-2 rounded"
      />

      <input
        type="text"
        name="locationLink"
        placeholder="Google Maps Link"
        onChange={handleChange}
        className="w-full border p-2 rounded"
      />

      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
      >
        Save Station
      </button>

    </form>
  );
};

export default StationForm;