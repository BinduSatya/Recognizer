import * as mobilenet from "@tensorflow-models/mobilenet";
import "@tensorflow/tfjs";

export const handleImageUpload = ({ event, setImageURL, outputRef }) => {
  const { files } = event.target;
  if (files.length > 0) {
    while (outputRef.current.lastChild) {
      outputRef.current.removeChild(outputRef.current.lastChild);
    }
    const url = URL.createObjectURL(files[0]);
    setImageURL(url);
  }
};

const classificationModel = async ({ setLoading, imageRef }) => {
  try {
    setLoading(true);
    if (imageRef.current != null) {
      console.log("imageRef", imageRef.current);
      const model = await mobilenet.load();
      const predictions = await model.classify(imageRef.current);
      return predictions;
    }
  } catch (error) {
    console.error("Error during image classification:", error);
    alert("An error occurred during image classification. Please try again.");
  } finally {
    setLoading(false);
  }
};

const createPredictionsList = ({ predictions, outputRef }) => {
  while (outputRef.current.lastChild) {
    outputRef.current.removeChild(outputRef.current.lastChild);
  }
  const ul = document.createElement("ul");
  outputRef.current.appendChild(ul);
  predictions.forEach((prediction) => {
    const li = document.createElement("li");
    li.innerText = `${prediction.className} - with ${Math.floor(
      prediction.probability * 100
    )}% confidence.`;
    ul.appendChild(li);
  });
};

export const classifyImage = async ({ setLoading, imageRef, outputRef }) => {
  const predictions = await classificationModel({ setLoading, imageRef });
  console.log("Predictions: ", predictions);
  if (predictions.length > 0) {
    createPredictionsList({ predictions, outputRef });
  }
};
