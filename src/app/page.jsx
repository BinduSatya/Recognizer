"use client";
import { useEffect, useRef, useState } from "react";
import { handleImageUpload, classifyImage } from "./utils.js";
import Link from "next/link.js";

function Home() {
  const [imageURL, setImageURL] = useState(null);
  const [loading, setLoading] = useState(false);

  const imageRef = useRef(null);
  const outputRef = useRef(null);
  const inputRef = useRef(null);

  const stopActiveCamera = () => {
    if (typeof document === "undefined") return;
    const videos = document.querySelectorAll("video");
    videos.forEach((video) => {
      if (video.srcObject) {
        video.srcObject.getTracks().forEach((track) => track.stop());
        video.srcObject = null;
      }
    });
  };

  useEffect(() => {
    stopActiveCamera();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen max-h-screen max-w-screen bg-gray-200 py-2">
      {imageURL && (
        <button
          onClick={() => {
            setImageURL(null);
            inputRef.current.value = null;
            while (outputRef.current.lastChild) {
              outputRef.current.removeChild(outputRef.current.lastChild);
            }
          }}
          className="bg-red-500 text-white p-2 border rounded-lg border m-3 hover:opacity-70 cursor-pointer"
        >
          Clear
        </button>
      )}
      {imageURL && (
        <img
          src={imageURL}
          alt="Uploaded"
          ref={imageRef}
          id="image"
          className="max-w-[300px] max-h-[400px] m-4 rounded-xl shadow-md"
        />
      )}
      <div className="grid grid-cols-2">
        <label className="hover:cursor-pointer text-black p-2 border rounded-lg border-2 m-3 border-gray-400 ">
          <span className="">Upload Image</span>
          <input
            type="file"
            name="image"
            accept="image/*"
            src={imageURL}
            ref={inputRef}
            onChange={(event) =>
              handleImageUpload({ event, setImageURL, outputRef })
            }
            hidden
          />
        </label>
        {imageURL && (
          <button
            onClick={() => classifyImage({ setLoading, imageRef, outputRef })}
            className="bg-black text-white p-2 border rounded-lg border m-3 hover:opacity-70 cursor-pointer disabled:opacity-50"
            disabled={loading}
          >
            {loading ? "Classifying..." : "Classify"}
          </button>
        )}
      </div>
      <div className="flex flex-col text-black" ref={outputRef}></div>
      <div className="text-blue-700 underline text-sm top-5 right-10   absolute">
        <Link href="/live-recognition">Live Recognition</Link>
      </div>
    </div>
  );
}

export default Home;
