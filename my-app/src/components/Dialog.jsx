// import {useState} from 'react';    f
import { useForm } from "react-hook-form";
import { forwardRef } from "react";
import "./Dialog.css";
import { createPortal } from "react-dom";
// import { maxLength } from 'zod';
const Dialog = forwardRef(function Dialog({ onclose, onsubmit }, ref) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
    reset,
  } = useForm();
  async function handle(data) {
    const errorMessage = await onsubmit(data.zipcode, "IN");
    if (errorMessage) {
      setError("zipcode", {
        message: errorMessage,
      });
      return;
    }

    reset();
    onclose();
  }
  // const [zip,setZip]=useState("");
  // const [errors,setErrors]=useState("");
  // async function handle(e){
  //   e.preventDefault();
  //    if (!zip || !/^[1-9][0-9]{5}$/.test(zip)) {
  //     setErrors("please enter 6 digits zipcode");
  //     return;
  //   }
  //   setErrors("");
  //   const errorMessage=await onsubmit(zip, "IN");
  //   if(errorMessage){
  //     setErrors(errorMessage);
  //     return;
  //   }

  //   onclose();
  //   setErrors("");
  //   setZip("");
  // }

  return createPortal(
    <dialog ref={ref}>
      <form onSubmit={handleSubmit(handle)}>
        <label htmlFor="zip">Zip Code:</label>
        <input
          id="zip"
          type="text"
          {...register("zipcode", {
            required: "zip code is required",
            minLength: { value: 6, message: "Must be 6 digits" },
            maxLength: { value: 6, message: "enter only 6 digits" },
            pattern: {
              value: /^[1-9][0-9]{5}$/,
              message: "enter valid India zipcode",
            },
          })}
        />

        {/* // name="zip"
          
          // maxLength={6}
          // placeholder="Enter 6 digits"
          // value={zip}
          // onChange={(e) => setZip(e.target.value)} */}

        {errors.zipcode?.message && (
          <p style={{ color: "red" }}>{errors.zipcode.message}</p>
        )}
        <label htmlFor="country">Country:</label>
        <input id="country" name="country" value="IN" disabled />
        <div className="button-group">
          <button type="button" onClick={onclose}>
            close
          </button>
          <button type="submit">Submit</button>
        </div>
      </form>
    </dialog>,
    document.getElementById("modal")
  );
});
export default Dialog;
