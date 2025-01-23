import { faCircleUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useRef, useState } from "react";
import { IoMdSend } from "react-icons/io";
import { FiPaperclip } from "react-icons/fi";
import useSendMessage from "./hooks/useSendMessage";
import { useSelector } from "react-redux";
import ListLoader from "../../common-components/ListLoader";

const MessageBox = () => {
  const [inputMessage, setInputMessage] = useState({
    message: "",
    document: [],
  });

  const selectedUser = useSelector((state) => state.selectedUser);

  console.log(selectedUser, "selecteduser");
  const [enteredInputMessage, setEnteredInputMessage] = useState({});

  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target || {};
    if (type === "file" && name === "document") {
      setInputMessage((prev) => ({
        ...prev,
        document: [...prev.document, ...Array.from(files)],
      }));
    } else {
      setInputMessage((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handlePaperClip = () => {
    fileInputRef.current.click();
  };
  const { onAddMessage, isMessageLoading, isMessageSending, messageList } =
    useSendMessage({ setInputMessage });

  const onSend = (e) => {
    e.preventDefault();
    onAddMessage(inputMessage);
  };

  return (
    <div
      className="w-full  h-[84vh] overflow-y-scroll relative p-5"
      style={{ boxShadow: "0px 0px 3px rgba(0,0,0,0.3)" }}
    >
      <div className="flex items-center rounded-lg bg-[#D8E3FF] p-2">
        <FontAwesomeIcon icon={faCircleUser} color="#2323" size="3x" />
        <h4 className="ms-2">{selectedUser?.name || "--"}</h4>
      </div>

      <div className="mb-4">
        {isMessageLoading ? (
          <ListLoader />
        ) : (
          messageList.map((item, index) => {
            return (
              <div key={index}>
                <div>{item.messege}</div>
              </div>
            );
          })
        )}
      </div>
      <div className="flex w-full pe-9 mb-5 items-center absolute bottom-0">
        <div className="w-full items-center flex relative">
          <textarea
            name="message"
            className="border text-sm p-2 outline-none w-full rounded-lg"
            placeholder="Type Text here "
            onChange={handleChange}
          />
          <div className=" absolute right-2 ">
            <button onClick={handlePaperClip}>
              <FiPaperclip />
            </button>
          </div>
          <input
            type="file"
            name="document"
            ref={fileInputRef}
            className="hidden"
            onChange={handleChange}
          />
        </div>
        <div className="ms-2">
          <button
            onClick={(e) => {
              onSend(e);
            }}
            disabled={isMessageSending}
            className="bg-[#4C6AF7] p-3 flex-shrink-0 flex-nowrap hover:border-[#D8E3FF] disabled:bg-[#F9FAFB] disabled:border-[#C6C7C9] disabled:text-[#A2A3A7] flex justify-center border border-[#4C6AF7] item-center rounded-lg text-sm text-[#FFFFFF]"
          >
            <IoMdSend color="white" className="h-7 w-7" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MessageBox;
