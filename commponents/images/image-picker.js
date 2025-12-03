"use client";

import { useRef } from "react";
import classes from "./image-picker.module.css";

export default function ImagePicker({ label, name }) {
  const imageInputRef = useRef();

  const handleButton = () => {
    imageInputRef.current.click();
  };

  return (
    <>
      <div className={classes.picker}>
        <label htmlFor={name}>{label}</label>

        <div className={classes.controls}>
          <input
            className={classes.input}
            type="file"
            id={name}
            accept="image/jpeg, image/png"
            name={name}
            ref={imageInputRef}
          />
          <button
            type="button"
            className={classes.button}
            onClick={handleButton}
          >
            Pick an Image
          </button>
        </div>
      </div>
    </>
  );
}
