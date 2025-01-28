import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
const { REACT_APP_API_KEY } = process.env;

const useSendMessage = ({ setInputMessage = () => {} }) => {
  const [isMessageLoading, setIsMessageLoading] = useState(false);
  const [messageList, setMessageList] = useState([]);
  const [isMessageSending, seIsMesageSending] = useState(false);

  const selectedUser = useSelector((state) => state.selectedUser);

  const { id } = selectedUser || {};

  const getMessageList = useCallback(async () => {
    setIsMessageLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      const res = await axios.get(`${REACT_APP_API_KEY}/api/v1/mmu/chat`, {
        params: { userId: id },
        headers: {
          Authorization: `Bearer ${token}`,
          "ngrok-skip-browser-warning": "hgs",
        },
      });
      setMessageList(res.data);
    } catch (error) {
      console.log(error, "error");
    } finally {
      setIsMessageLoading(false);
    }
  }, [id]);

  const onAddMessage = async (inputMessage) => {
    seIsMesageSending(true);
    try {
      const token = localStorage.getItem("authToken");
      const res = await axios.post(
        `${REACT_APP_API_KEY}/api/v1/mmu/chat`,
        {
          message: inputMessage?.message,
          userId: id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      getMessageList();
      setInputMessage({ message: "", document: [] });
      console.log(res.data, "res");
    } catch (error) {
      console.log(error, "error");
    } finally {
      seIsMesageSending(false);
    }
  };

  useEffect(() => {
    if (id !== undefined) {
      getMessageList();
    }
  }, [getMessageList, id]);

  return { onAddMessage, isMessageLoading, isMessageSending, messageList };
};

export default useSendMessage;
