import { useState, useEffect } from "react";
import bus from "../../utils/bus";

const Message = () => {
  const [visibility, setVisibility] = useState(false);
  const [message, setMessage] = useState("");
  const [type, setType] = useState("");

  useEffect(() => {
    bus.addListener("flash", ({ message, type }) => {
      setVisibility(true);
      setMessage(message);
      setType(type);

      setTimeout(() => {
        setVisibility(false);
      }, 2500);
    });
  }, []);

  return (
    visibility && (
      <div
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 p-4 rounded-lg shadow-lg border text-center min-w-75 transition-all
        ${
          type === "success"
            ? "bg-green-100 border-green-500 text-green-700"
            : "bg-red-100 border-red-500 text-red-700"
        }`}
      >
        {message}
      </div>
    )
  );
};

export default Message;
