"use client";

import { useRef, useState } from "react";
import classes from "./image-picker.module.css";

export default function ImagePicker({ label, name }) {
  const [pickedImage, setPickedImage] = useState();
  const imageInputRef = useRef();

  const handleButton = () => {
    imageInputRef.current.click();
  };

  const handleImageChange = (event) => {
    if (event.target.files && event.target.files.length === 1) {
      const file = event.target.files[0];

      if (!file) {
        setPickedImage(null);
        return;
      }

      const fileReader = new FileReader();

      fileReader.onload = () => {
        setPickedImage(fileReader.result);
      };

      fileReader.readAsDataURL(file);
    }
  };

  return (
    <>
      <div className={classes.picker}>
        <label htmlFor={name}>{label}</label>

        <div className={classes.controls}>
          <div className={classes.preview}>
            {pickedImage ? (
              <img
                src={pickedImage}
                alt="The image is selected by the user"
                fill="true"
              />
            ) : (
              <p>No image picked yet.</p>
            )}
          </div>

          <input
            className={classes.input}
            type="file"
            id={name}
            accept="image/jpeg, image/png"
            name={name}
            ref={imageInputRef}
            onChange={handleImageChange}
            required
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
