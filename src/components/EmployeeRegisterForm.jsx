import React, { useState } from "react";

const EmployeeRegisterForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    cnic: null,
    designation: "",
    gender: "",
    hobbies: [],
    department: "",
    resume: null,
  });
  const [hobbies, setHobbies] = useState(["reading"]);
  let handlefiles = (event) => {
    console.log(event.target.files[0]);
  };
  let handlehobbies = (e) => {
    const { value, checked } = e.target;
    const filterhobbies = hobbies.filter((item) => {
      return item !== value;
    });
    if (checked) {
      setHobbies([...hobbies, value]);
    } else {
      setHobbies([...filterhobbies]);
    }
    //checked ? setHobbies([...hobbies,value]):sethobbies(filterhobbies);
  };
  console.log(hobbies);

  const handlegender = (e) => {
    const { name, value } = e.target;
    console.log("name:", name, "value:", value);
  };
  let handledepartment = (e) => {
    const { name, value } = e.target;
    console.log("name:", name, "value:", value);
  };
  return (
    <form className="border mt-10 mb-20 flex flex-col w-[40%] m-auto  gap-2  rounded-2xl shadow ">
      <h1 className="font-semi-bold text-center text-blue-500 text-3xl ">
        Employee Registration form
      </h1>
      <div className="flex flex-col gap-2">
        <label htmlFor="">name</label>
        <input
          className="border p-2 rounded focus:outline-none"
          type="text"
          name="name"
          id="name"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label className="" htmlFor="">
          CNIC:
        </label>
        <input
          className="border p-2 rounded focus:outline-none"
          type="text"
          name="CNIC"
          id="CNIC"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label className="" htmlFor="">
          designation
        </label>
        <input
          className="border p-2 rounded focus-outline-none "
          type="text"
          name="designation"
          id="designation"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="">gender:</label>
      </div>
      <div className="flex   gap-2 font-semibold">
        <input
          type="radio"
          onChange={handlegender}
          name="gender"
          value={"male"}
        />
        male
        <input
          type="radio"
          onChange={handlegender}
          name="gender"
          value={"female"}
        />
        female
      </div>
      <label className="uppercase flex flex-col" htmlFor="">
        hobbies:
      </label>
      <div className="flex font-semibold">
        <input
          type="checkbox"
          onChange={handlehobbies}
          name="hobbies"
          value={"reading"}
        />
        Reading
        <input
          type="checkbox"
          onChange={handlehobbies}
          name="hobbies"
          value={"travelling"}
        />
        Travelling
        <input
          type="checkbox"
          onChange={handlehobbies}
          name="hobbies"
          value={"sports"}
        />
        Sports
      </div>
      <div>
        <label htmlFor="">Department</label>
        <select
          className="border p-2 rounded focus:outline-none"
          name="department"
          id="deparment"
          onChange={handledepartment}
        >
          <option value={"Hr"}>hr</option>
          <option value={"it"}>it</option>
          <option value={"finance"}>finance</option>
        </select>
      </div>
      <div className="flex flex-col ">
        <label htmlFor="resume">upload resume </label>
        <input
          className="flex border p-2 rounded focus:outline-none"
          type="file"
          id="resume"
          name="resume"
          onChange={handlefiles}
        />
      </div>

      <button className="upercase rounded-2xl hover:bg-green-700 hover:text-white transition-all duration-500">
        register now
      </button>
    </form>
  );
};

export default EmployeeRegisterForm;
