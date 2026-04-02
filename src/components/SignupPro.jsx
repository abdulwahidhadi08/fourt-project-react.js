import React, { useState } from "react";

const SignupPro = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [formErrors, setFormErrors] = useState(initialErrors);
  const  validate =(data)=>{
    let errors={};
    
    
  }
  return (
    <div className="h-screen w-full flex justify-center items-center">
      <form
        onSubmit={HandleSignup}
        className="border rounded-2xl shadow-2xl w-[45%] py-5 px-7 flex flex-col gap-4"
      >
        <h1 className="text-3xl text-center font-bold mb-5 ">login form</h1>
        <div className="flex flex-col gap-2">
          <label className="font-semibold" htmlFor="">
            username
          </label>
          <input
            className="border p-2 rounded-lg "
            placeholder="username"
            type="text"
            // onChange={(e) => setEmail(e.target.value)}
            onChange={handleChange}
            name="username"
            value={formData.username}
          />
          <p className="text-red-400">
            {formErrors.username && formErrors.username}
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-semibold" htmlFor="">
            email
          </label>
          <input
            className="border p-2 rounded-lg"
            placeholder="test@gmail.com"
            type="text"
            // onChange={(e) => setPassword(e.target.value)}
            onChange={handleChange}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-semibold" htmlFor="">
            password
          </label>
          <input
            className="border p-2 rounded-lg"
            placeholder="xxxxxx"
            type="text"
            // onChange={(e) => setPassword(e.target.value)}
            onChange={handleChange}
          />
        </div>
        <button className="border p-2 rounded-lg shadow hover:shadow-2xl my-5 cursor-pointer">
          sign upp
        </button>
      </form>
    </div>
  );
};

export default SignupPro;
