import axios from "axios";
import { useCallback, useContext, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setPatientVisitList } from "../../../../../../redux-store/slice/patientVisitList";
import { filterListContext } from "../HIPdashboard";
import { toast } from "react-toastify";
const { REACT_APP_API_KEY } = process.env || {};

const useGetAllVisit = () => {
  const dispatch = useDispatch();
  const currentDate = useSelector((state) => state.patientVisitDate);
  const [isPatientVisitLoading, setIsPatientVisitLoading] = useState(true);
  const filterState = useContext(filterListContext);
  const { selectedFilters } = filterState || {};

  const {
    visitStatus = [],
    visitType = [],
    tags = [],
    department = [],
    serviceType = [],
    gender = [],
  } = selectedFilters || {};

  const params = useMemo(() => {
    const searchParams = new URLSearchParams();
    const appendArrayToParams = (key, array) => {
      array.forEach((item) => {
        searchParams.append(key, item.value);
      });
    };
    searchParams.append("visitDate", currentDate);
    appendArrayToParams("visitStatus", visitStatus);
    appendArrayToParams("visitType", visitType);
    appendArrayToParams("tags", tags);
    appendArrayToParams("gender", gender);
    appendArrayToParams("department", department);
    appendArrayToParams("serviceType", serviceType);

    return searchParams;
  }, [
    currentDate,
    visitStatus,
    visitType,
    tags,
    department,
    gender,
    serviceType,
  ]);

  const getAllPatientVisit = useCallback(async () => {
    try {
      const token = localStorage.getItem("authToken");
      const res = await axios.get(
        `${REACT_APP_API_KEY}/api/v1/mmu/visit/search`,
        {
          params: params,
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      dispatch(setPatientVisitList(res.data.visits));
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
      dispatch(setPatientVisitList([]));
    }
    setIsPatientVisitLoading(false);
  }, [dispatch, params]);

  return {
    isPatientVisitLoading,
    getAllPatientVisit,
    params,
  };
};

export default useGetAllVisit;
