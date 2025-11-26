import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  useEffect,
} from "react";
import { useLocation } from "react-router-dom";
import FlashMessage from "../components/FlashMessage";

const FlashMessageContext = createContext();
export const useFlashMessage = () => useContext(FlashMessageContext);

export const FlashMessageProvider = ({ children }) => {
  const [messageData, setMessageData] = useState(null);
  const timerRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMessageData(null);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, [location.pathname]);

  const showFlash = useCallback((message, type = "info", duration = 4000) => {
    if (timerRef.current) clearTimeout(timerRef.current);

    setMessageData({ message, type });

    timerRef.current = setTimeout(() => {
      setMessageData(null);
      timerRef.current = null;
    }, duration);
  }, []);

  const hideFlash = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
    setMessageData(null);
  }, []);

  return (
    <FlashMessageContext.Provider value={{ showFlash, hideFlash }}>
      {children}
      {messageData && <FlashMessage data={messageData} hideFlash={hideFlash} />}
    </FlashMessageContext.Provider>
  );
};
