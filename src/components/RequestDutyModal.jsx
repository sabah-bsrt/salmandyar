
import { useState } from "react";
import { X, HandHelping } from "lucide-react";

import {
  createDutyRequest,
  getCurrentUser,
} from "../utils/dutyStorage";

import "./RequestDutyModal.css";

function RequestDutyModal({ duty, onClose, onSuccess }) {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = () => {
    const currentUser = getCurrentUser();

    if (!currentUser) {
      setMessage("Please log in first.");
      return;
    }

    if (currentUser.userType !== "elder") {
      setMessage("Only elderly users can request help.");
      return;
    }

    setIsSubmitting(true);

    const result = createDutyRequest(
      duty,
      currentUser
    );

    setIsSubmitting(false);

    if (!result.success) {
      setMessage(result.message);
      return;
    }

    onSuccess?.();
  };

  return (
    <div className="request-modal-overlay" onClick={onClose}>
      <div
        className="request-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="request-modal-close"
          onClick={onClose}
          aria-label="Close"
        >
          <X size={22} />
        </button>

        <div className="request-modal-icon">
          <HandHelping size={30} />
        </div>

        <h2>Request Help</h2>

        <p className="request-modal-description">
          Would you like to request help with this duty?
        </p>

        <div className="request-duty-summary">
          <span>Selected Duty</span>
          <h3>{duty.title}</h3>
          <p>{duty.category}</p>
        </div>

        {message && (
          <p className="request-modal-message">
            {message}
          </p>
        )}

        <div className="request-modal-actions">
          <button
            className="request-cancel-button"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="request-confirm-button"
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Confirm Request"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default RequestDutyModal;
