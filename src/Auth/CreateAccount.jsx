import React, { useState } from "react";
import { SignUpServices } from "../Services/SignUpServices";
import { Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const CreateAccount = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    userName: "",
    emailId: "",
    phoneNumber: "",
    passWord: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try{
      if(formData.phoneNumber.length != 10) {
        toast.error("please enter valid number")
        return;
      }; 
      if (!formData.userName || !formData.emailId || !formData.phoneNumber || !formData.passWord) 
      {
        toast.error("Please fill all fields");
        return; 
      }
      const data = await SignUpServices(formData);
      toast.success("Account created Successfully");
      navigate("/Sign-up?");
    } catch (error){
      console.log("error while creating account", error);
      toast.error("error while creating account");

    }
  };

  return (
    <div className=" justify-center items-center min-h-screen bg-black font-sans grid grid-cols-2">
         <div className="w-full mx-auto max-w-md bg-white rounded-lg shadow-lg p-6">
        {/* Heading */}
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Create Your <span className="text-orange-600">IRCTC Account</span>
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="userName" className="block text-sm font-medium text-gray-700">
              Username
            </label>
            <input
              id="userName"
              name="userName"
              type="text"
              placeholder="eg: user123"
              value={formData.userName}
              onChange={handleChange}
              className="w-full mt-1 px-3 py-2 border rounded-md bg-gray-50 focus:ring-orange-500 focus:border-orange-500 outline-none"
            />
          </div>

          <div>
            <label htmlFor="emailId" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              id="emailId"
              name="emailId"
              type="email"
              placeholder="eg: user@mail.com"
              value={formData.emailId}
              onChange={handleChange}
              className="w-full mt-1 px-3 py-2 border rounded-md bg-gray-50 focus:ring-orange-500 focus:border-orange-500 outline-none"
            />
          </div>

          <div>
            <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700">
              Phone Number
            </label>
            <input
              id="phoneNumber"
              name="phoneNumber"
              type="number"
              placeholder="eg: 9876543210"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="w-full mt-1 px-3 py-2 border rounded-md bg-gray-50 focus:ring-orange-500 focus:border-orange-500 outline-none"
            />
          </div>

          <div>
            <label htmlFor="passWord" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="passWord"
              name="passWord"
              type="password"
              placeholder="Enter secure password"
              value={formData.passWord}
              onChange={handleChange}
              className="w-full mt-1 px-3 py-2 border rounded-md bg-gray-50 focus:ring-orange-500 focus:border-orange-500 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-orange-600 text-white py-2 rounded-md font-semibold hover:bg-orange-700 transition duration-200"
          >
            Create Account
          </button>
        </form>

        {/* Footer */}
        <p className="text-sm text-center text-gray-600 mt-6">
          Already a user?{" "}
          <a href="/Sign-up?" className="text-orange-600 hover:underline">
            Login here
          </a>
        </p>
      </div>
     <div className="bg-[url(../src/Resource/CA_PIC.jpg)] bg-cover bg-center h-full w-full">
     </div>
    </div>
  );
};

export default CreateAccount;
