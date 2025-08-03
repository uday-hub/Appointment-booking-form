import React, { useState } from "react";
import "./Form.css";
import axios from "axios";

const Form = () => {
  const [isChecked, setIsChecked] = useState(true);

  // const [date, setDate] = useState("");
  // const [time, setTime] = useState("");

  // // Handler functions for input changes
  // const handleDateChange = (e) => setDate(e.target.value);
  // const handleTimeChange = (e) => setTime(e.target.value);

const initialFormState =
{
 UserId: "810459219",
    DoctorId: "45346070",
    ClinicId: "122990548",
    Title: "",
    AppointmentDate: "",
    AppointmentTime: "",
    AppointmentChannel: "Walk In",
    AppointmentType: "",
    FirstName: "Jhon",
    LastName: "Wick",
    BookedDate: new Date().toISOString().split("T")[0],
    Address: "",
    City: "",
    State: "",
    Pincode: "",
    Country: "",
    Patient_BP: "",
    Patient_Plus: "",
    Patient_SPO2: "",
    Patient_Temp: "",
    Patient_Weight: "",
    Patient_Height: "",
    ShortNote: "",
    PrescriptionNote: "",
}

  const [formData, setFormData] = useState(initialFormState);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === "checked" ? checked : value;

    setFormData((prev) => ({ ...prev, [name]: val }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:8080/api/appointment",
        formData
      );
      console.log("Submitted", res.data);
      alert("Appointment submitted successfully!");
      setFormData(initialFormState);
    } catch (err) {
      console.log("Error submitting", err);
      alert("Error occured while submitting.");
    }
  };

  return (
    <>
      <div className="max-w-5xl mx-auto mt-10 p-5">
        {/* heading section start */}
        <div className="heading text-blue-800 text-xl font-medium">
          Book Appointment
        </div>
        {/* heading section end */}

        {/* form section start */}
        <div className="border border-gray-200 rounded-lg shadow-md  mx-auto my-5 py-6 px-10 bg-white ">
          <form className="" onSubmit={handleSubmit}>
            <div className="border-b-1 border-gray-200 flex flex-col md:flex-row">
              <div className="md:w-1/2 md:border-r-1 border-gray-200 pb-4">
                <div className="heading">
                  <div className="text-lg font-semibold text-blue-700">
                    Details
                  </div>
                  <div className="content md:pe-10">
                    <div className="mb-4 mt-4">
                      <label
                        htmlFor="appointment_title"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Appointment Title
                      </label>
                      <input
                        type="text"
                        id="appointment_title"
                        name="Title"
                        onChange={handleChange}
                        value={formData.Title}
                        placeholder="Enter Appointment Title"
                        className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div className="mb-4 mt-4 relative">
                      <label
                        htmlFor="status"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Appointment Channel
                      </label>
                      <div className="relative">
                        <select
                          id="status"
                          name="AppointmentChannel"
                          disabled
                          onChange={handleChange}
                          value={formData.AppointmentChannel}
                          className="w-full appearance-none px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-10"
                        >
                          <option value="default">Select Type</option>
                          <option value="Walk In">WalkIn</option>
                          <option value="complete">Completed</option>
                          <option value="on_hold">Hold</option>
                          <option value="cancel">Cancelled</option>
                        </select>

                        {/* Custom arrow icon */}
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="mb-4 mt-4 relative">
                      <label
                        htmlFor="status"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Doctor
                      </label>
                      <div className="relative">
                        <select
                          id="status"
                          name="DoctorId"
                          disabled
                          onChange={handleChange}
                          value={formData.DoctorId}
                          className="w-full appearance-none px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option defaultChecked value="default">
                            Select Doctor
                          </option>
                          <option value="45346070">Dr. Peter Parker</option>
                          <option value="dr_strange">
                            Dr. Stephen Strange
                          </option>
                          <option value="dr_who">Dr. Who</option>
                          <option value="dr_meredith_grey">
                            Dr. Meredith Grey
                          </option>
                          <option value="dr_house">Dr. Gregory House</option>
                          <option value="dr_mcstuffins">Dr. McStuffins</option>
                          <option value="dr_dolittle">Dr. Dolittle</option>
                          <option value="dr_octavius">Dr. Otto Octavius</option>
                          <option value="dr_brown">Dr. Emmett Brown</option>
                          <option value="dr_jekyll">Dr. Henry Jekyll</option>
                        </select>

                        {/* Custom arrow icon */}
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:w-1/2 pb-4">
                <div className="heading">
                  <div className="content md:ps-10">
                    <div className="text-lg font-semibold text-blue-700">
                      Appointment Details
                    </div>
                    <div className="mb-4 mt-5 flex justify-between">
                      <label
                        htmlFor="appointment_title"
                        className="block text-md font-medium text-gray-700 mb-1"
                      >
                        Jhon Wick
                      </label>
                      <label
                        htmlFor="appointment_title"
                        className="block text-md font-medium text-gray-700 mb-1"
                      >
                        M-9848848222
                      </label>
                    </div>
                    <div className="mb-4 mt-5 flex justify-between">
                      <label
                        htmlFor="appointment_title"
                        className="block text-md font-medium text-blue-500 mb-1"
                      >
                        Walk-In Appointment
                      </label>
                      <label className="flex items-center space-x-4 cursor-pointer">
                        <div className="relative w-16 h-8">
                          <input
                            type="checkbox"
                            disabled
                            className="sr-only peer"
                            checked={isChecked}
                            onChange={() => setIsChecked(!isChecked)}
                          />

                          {/* Toggle Track */}
                          <div
                            className={`w-full h-full rounded-full transition-colors duration-300 ${
                              isChecked ? "bg-green-500/80" : "bg-red-500/80"
                            }`}
                          ></div>

                          {/* Toggle Thumb */}
                          <div
                            className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-300 ${
                              isChecked ? "translate-x-8" : ""
                            }`}
                          ></div>

                          {/* YES/NO Label */}
                          <div
                            className={`absolute top-1/2 w-full text-center text-xs font-bold text-white transform -translate-y-1/2 pointer-events-none z-10 ${
                              isChecked ? "right-3" : "left-3"
                            } `}
                          >
                            {isChecked ? "YES" : "NO"}
                          </div>
                        </div>
                      </label>
                    </div>
                    <div className="mb-4 mt-5 flex gap-7 justify-between items-center">
                      <div>
                        <label
                          htmlFor="appointment_title"
                          className="block text-md font-medium text-blue-500 mb-1"
                        >
                          Schdule
                        </label>
                      </div>
                      <div>
                        <div className="flex md:flex-row flex-col gap-2 space-x-4 max-w-xs mx-auto">
                          {/* Date Picker */}
                          <div className="flex-1 flex-col flex gap-1">
                            <label
                              htmlFor="date"
                              className="text-sm font-medium text-gray-700"
                            >
                              Select Date
                            </label>
                            <input
                              type="date"
                              name="AppointmentDate"
                              value={formData.AppointmentDate}
                              onChange={handleChange}
                              className="p-1  border border-gray-300 shadow-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 md:w-full"
                            />
                          </div>

                          {/* Time Picker */}
                          <div className="flex-1 flex-col flex gap-1">
                            <label
                              htmlFor="time"
                              className=" text-sm font-medium text-gray-700"
                            >
                              Select Time
                            </label>
                            <input
                              type="time"
                              name="AppointmentTime"
                              value={formData.AppointmentTime}
                              onChange={handleChange}
                              className="p-1 border border-gray-300 shadow-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 md:w-full"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mb-4 mt-4 relative">
                      <label
                        htmlFor="status"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Appointment Type
                      </label>
                      <div className="relative">
                        <select
                          id="status"
                          name="AppointmentType"
                          onChange={handleChange}
                          value={formData.AppointmentType}
                          className="w-full appearance-none px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-10"
                        >
                          <option value="">Select Type</option>
                          <option value="on_going">Ongoing</option>
                          <option value="complete">Completed</option>
                          <option value="on_hold">Hold</option>
                          <option value="cancel">Cancelled</option>
                        </select>

                        {/* Custom arrow icon */}
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="w-full py-4">
                <div className="heading">
                  <div className="content">
                    <div className="text-lg font-semibold text-blue-700">
                      Vital Information
                    </div>
                    <div className="boxes flex flex-col md:flex-row gap-3 py-4">
                      <div className="flex">
                        <span className="inline-flex items-center px-3 justify-center md:w-auto w-50 rounded-l-md border border-r-0 border-gray-300 bg-gray-100 text-gray-500 text-sm">
                          Blood Pressure
                        </span>
                        <input
                          type="text"
                          className="flex-1 w-20 px-2 py-2 border border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          onChange={handleChange}
                          value={formData.Patient_BP}
                          name="Patient_BP"
                        />
                      </div>
                      <div className="flex">
                        <span className="inline-flex items-center justify-center px-3 md:w-auto w-50 rounded-l-md border border-r-0 border-gray-300 bg-gray-100 text-gray-500 text-sm">
                          Height
                        </span>
                        <input
                          type="text"
                          className="flex-1 w-20 px-4 py-2 border border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          name="Patient_Height"
                          value={formData.Patient_Height}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="flex">
                        <span className="inline-flex items-center  justify-center px-3 md:w-auto w-50 rounded-l-md border border-r-0 border-gray-300 bg-gray-100 text-gray-500 text-sm">
                          SPo2
                        </span>
                        <input
                          type="text"
                          className="flex-1 w-20 px-4 py-2 border border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          onChange={handleChange}
                          name="Patient_SPO2"
                          value={formData.Patient_SPO2}
                        />
                      </div>
                      <div className="flex">
                        <span className="inline-flex items-center  justify-center px-3 md:w-auto w-50 rounded-l-md border border-r-0 border-gray-300 bg-gray-100 text-gray-500 text-sm">
                          Temp
                        </span>
                        <input
                          type="text"
                          className="flex-1 w-20 px-4 py-2 border border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          onChange={handleChange}
                          value={formData.Patient_Temp}
                          name="Patient_Temp"
                        />
                      </div>
                      <div className="flex">
                        <span className="inline-flex items-center md:w-auto w-50 justify-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-100 text-gray-500 text-sm">
                          Weight
                        </span>
                        <input
                          type="text"
                          className="flex-1 w-20 px-4 py-2 border border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          onChange={handleChange}
                          value={formData.Patient_Weight}
                          name="Patient_Weight"
                        />
                      </div>
                      <div className="flex">
                        <span className="inline-flex items-center md:w-auto w-50 justify-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-100 text-gray-500 text-sm">
                          Pulse Rate
                        </span>
                        <input
                          type="text"
                          className="flex-1 w-20 px-4 py-2 border border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          onChange={handleChange}
                          value={formData.Patient_Plus}
                          name="Patient_Plus"
                        />
                      </div>
                    </div>
                    <div className="textarea flex-col md:flex-row flex md:gap-6">
                      <div className="md:w-1/2 w-auto">
                        <div className="mb-4">
                          <label
                            htmlFor="note"
                            className="block text-sm font-medium text-gray-700 mb-1"
                          >
                            Reason
                          </label>
                          <textarea
                            id="note"
                            rows="4"
                            placeholder="Write your notes here..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                            onChange={handleChange}
                            value={formData.PrescriptionNote}
                            name="PrescriptionNote"
                          ></textarea>
                        </div>
                      </div>
                      <div className="md:w-1/2 w-auto">
                        <div className="mb-4">
                          <label
                            htmlFor="note"
                            className="block text-sm font-medium text-gray-700 mb-1"
                          >
                            Note for Doctor
                          </label>
                          <textarea
                            id="note"
                            rows="4"
                            placeholder="Write your notes here..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                            onChange={handleChange}
                            value={formData.ShortNote}
                            name="ShortNote"
                          ></textarea>
                        </div>
                      </div>
                    </div>
                    <div className="buttons flex justify-center gap-6">
                      <div>
                        <button
                          type="submit"
                          className="px-15 py-2 bg-blue-600 text-white rounded-3xl  hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          Book
                        </button>
                      </div>
                      <div>
                        <button className="px-15 py-2 bg-blue-600 text-white rounded-3xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
        {/* form section end */}
      </div>
    </>
  );
};

export default Form;
