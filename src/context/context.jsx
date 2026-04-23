import { createContext, useState } from "react";
import { sendMessage } from "../config/gemini";

export const Context = createContext();

const ContextProvider = ({ children }) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  const onSent = async (prompt) => {
    const userPrompt = prompt !== undefined ? prompt : input;
    if (!userPrompt.trim()) return;

    setResultData("");
    setLoading(true);
    setShowResult(true);
    setRecentPrompt(userPrompt);
    setPrevPrompts((prev) => [...prev, userPrompt]);

    try {
      const response = await sendMessage(userPrompt);
      setResultData(response);
    } catch (error) {
      setResultData("Something went wrong. Please try again.");
    }

    setLoading(false);
    setInput("");
  };

  const newChat = () => {
    setShowResult(false);
    setInput("");
    setResultData("");
  };

  const value = {
    input, setInput,
    recentPrompt,
    prevPrompts,
    showResult,
    loading,
    resultData,
    onSent,
    newChat,
  };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

export default ContextProvider;