import axios from "axios";
import React, { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
const { REACT_APP_API_KEY } = process.env;

const useUploadData = () => {
  const [syncData, setSyncData] = useState({});
  const [isSyncDataLoading, setIsSyncDataLoading] = useState(false);

  const onSyncData = useCallback(async () => {
    setIsSyncDataLoading(true);
    const token = localStorage.getItem("authToken");
    try {
      const response = await axios.post(
        `${REACT_APP_API_KEY}/api/v1/mmu/data-backup`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      setSyncData(response.data);
    } catch (error) {
      console.error(error, "error");
      const errorMessage = error.response?.data?.message;
      if (!error.response) {
        toast.error("Oops, something went wrong");
      } else {
        const messageContent = Array.isArray(errorMessage) ? (
          <ul className="ms-2 list-disc">
            {errorMessage.map((msg, index) => (
              <li key={index}>{msg}</li>
            ))}
          </ul>
        ) : (
          errorMessage || "An unknown error occurred"
        );
        toast.error(messageContent);
      }
    } finally {
      setIsSyncDataLoading(false);
    }
  }, []);

  useEffect(() => {
    onSyncData();
  }, [onSyncData]);

  return {
    onSyncData,
    isSyncDataLoading,
    syncData,
  };
};

export default useUploadData;
