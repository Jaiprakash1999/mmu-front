import axios from "axios";
import { useCallback, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import html2pdf from "html2pdf.js";
const { REACT_APP_API_KEY } = process.env || {};

const useSavePrescription = ({ method = "post", contentRef }) => {
  const [isPrescriptionSaving, setIsPrescriptionSaving] = useState(false);
  const prescriptionData = useSelector((state) => state.prescriptionData);
  const [pastPrescription, setPastPrescription] = useState([]);

  const patientData = useSelector((state) => state.patientDetails);

  const { name } = patientData || {};

  const {
    chiefComplaint = [],
    diagnosis = [],
    rxList = [],
    labInvestigations = [],
    // medicalHandoubts = [],
    instructions,
    lifeStyleRecommendations,
    // followUpDate,
    followUp,
  } = prescriptionData || {};

  const onSavePrescription = useCallback(
    async (id) => {
      setIsPrescriptionSaving(true);
      const token = localStorage.getItem("authToken");
      try {
        const res = await axios[method](
          `${REACT_APP_API_KEY}/api/v1/mmu/records/prescription`,
          method === "post"
            ? {
                chiefComplaint: chiefComplaint,
                followUp: followUp,
                lifeStyleRecommendations: lifeStyleRecommendations,
                instructions: instructions,
                diagnosis: diagnosis,
                labInvestigations: labInvestigations,
                rxList: rxList,
                visitId: id,
                // medicalHandoubts: medicalHandoubts,
              }
            : {
                params: {
                  // visitId: id,
                  patientId: id,
                },
                headers: {
                  Authorization: `Bearer ${token}`,
                  "ngrok-skip-browser-warning": "hgs",
                },
              },
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "ngrok-skip-browser-warning": "hgs",
            },
          }
        );

        if (method === "post") {
          toast.success("Prescription Generated Successfully!", {
            className: "w-max",
            position: "top-center",
          });
          const element = contentRef.current;
          const opt = {
            margin: 6,
            filename: `${name}_prescription.pdf`,
            image: { type: "jpeg", quality: 1 },
            html2canvas: { scale: 2, useCORS: true },
            jsPDF: {
              orientation: "p",
              unit: "mm",
              format: "a4",
              putOnlyUsedFonts: true,
              floatPrecision: 16, // or "smart", default is 16
            },
          };

          html2pdf().set(opt).from(element).save();
        }
        const newData = await res.data?.reverse();
        setPastPrescription(newData);
      } catch (error) {
        console.log(error, "error");
      }
      setIsPrescriptionSaving(false);
    },
    // eslint-disable-next-line
    [method]
  );

  return { onSavePrescription, isPrescriptionSaving, pastPrescription };
};

export default useSavePrescription;
