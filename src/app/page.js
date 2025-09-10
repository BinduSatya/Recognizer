"use client";
import { useEffect, useRef } from "react";
import * as coco from "@tensorflow-models/coco-ssd";
import "@tensorflow/tfjs";

export default function Home() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const detection = () => {
    const doesExist =
      navigator.mediaDevices.getUserMedia({ video: true }) instanceof Promise;
    if (!doesExist) {
      alert("Camera access is not available");
    } else {
      if (
        navigator &&
        navigator.mediaDevices &&
        navigator.mediaDevices.getUserMedia
      ) {
        const webCamStream = navigator.mediaDevices
          .getUserMedia({ video: { facingMode: "user" }, audio: false })
          .then((stream) => {
            let video = videoRef.current;
            if (video) {
              video.srcObject = stream;
              console.log("video", video);
              return new Promise((resolve, reject) => {
                video.onloadedmetadata = () => {
                  resolve();
                };
              });
            }
          });
        const modelPromise = coco.load();

        Promise.all([modelPromise, webCamStream]).then((values) => {
          const model = values[0];
          detectFrame(videoRef.current, model);
        });

        const detectFrame = (video, model) => {
          model.detect(video).then((predictions) => {
            renderPredictions(predictions);

            requestAnimationFrame(() => {
              detectFrame(video, model);
            });
          });
        };

        const renderPredictions = (predictions) => {
          const ctx = canvasRef.current.getContext("2d");

          ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

          const font = "16px sans-serif";
          ctx.font = font;
          ctx.textBaseline = "top";

          predictions.forEach((prediction) => {
            const [x, y, width, height] = prediction.bbox;
            console.log(x, y, width, height);

            ctx.strokeStyle = "#00FFFF";
            ctx.lineWidth = 4;
            ctx.strokeRect(x, y, width, height);

            ctx.fillStyle = "#00FFFF";
            const textWidth = ctx.measureText(prediction.class).width;
            const textHeight = parseInt(font, 10);
            ctx.fillRect(x, y, textWidth + 4, textHeight + 4);

            ctx.fillStyle = "#000000";
            ctx.fillText(prediction.class, x, y);
          });
        };
      }
    }
  };
  useEffect(() => {
    detection();
  }, []);

  return (
    <div className="relative flex justify-center items-center w-full h-screen bg-gray-200">
      <video
        autoPlay
        ref={videoRef}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        width="600"
        height="500"
      />
      <canvas
        ref={canvasRef}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        width="600"
        height="500"
      />
    </div>
  );
}
