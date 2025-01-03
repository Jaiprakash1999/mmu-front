import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

const AlertButton = ({
  buttonName = "Button",
  onClick = () => {},
  showIcon = false,
  icon = faPlus,
  disabled = false,
  type = "button",
}) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className="bg-[#C81E1E] w-full disabled:bg-[#E5E7EB] disabled:border-[#E5E7EA] disabled:text-[#1F2A37] flex justify-center border border-[#C81E1E] item-center px-4 py-2 rounded-lg text-sm text-[#FFFFFF]"
      onClick={onClick}
    >
      {buttonName}
      {showIcon && (
        <span className="ms-4">
          <FontAwesomeIcon icon={icon} />
        </span>
      )}
    </button>
  );
};

export default AlertButton;
