import { useCallback, useEffect, useState } from "react";

const useGetMMUunitSync = () => {
  const [isMMUsyncing, setIsMMUsyncing] = useState(false);
  const [mmuUnitData, setMmuUnitData] = useState({});

  const getMMUunitData = useCallback(async () => {
    setIsMMUsyncing(true);
    const token = localStorage.getItem("authToken");
    try {
      const response = await axios.get(
        `${REACT_APP_API_KEY}/api/v1/mmu/data-backup/mmu`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      setMmuUnitData(response.data);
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
        if (error.response?.data?.statusCode === 401) {
          localStorage.removeItem("authToken");
          setTimeout(() => {
            navigate("/");
          }, 1000);
        }
      }
    } finally {
      setIsMMUsyncing(false);
    }
  }, [navigate]);

  useEffect(() => {
    getMMUunitData();
  }, [getMMUunitData]);

  return {
    isMMUsyncing,
    mmuUnitData,
  };
};

export default useGetMMUunitSync;
