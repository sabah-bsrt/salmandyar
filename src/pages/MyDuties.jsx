
import { useState } from "react";
import { Menu, CheckCircle2, Clock, Check, X,} from "lucide-react";

import BottomNav from "../components/BottomNav";
import SideMenu from "../components/SideMenu";

import {
  getCurrentUser,
  getDutyRequests,
  completeDutyRequest,
  cancelAcceptedDutyRequest,
  cancelPendingDutyRequest,
} from "../utils/dutyStorage";

import "./MyDuties.css";

function MyDuties() {
  const [currentUser] = useState(() => getCurrentUser());
  const [requests, setRequests] = useState(() => getDutyRequests());
  const [activeTab, setActiveTab] = useState("doing");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [confirmation, setConfirmation] = useState(null);
  if (!currentUser) {
    return (
      <div className="my-duties-page">
        <h2>Please log in to view your duties.</h2>
        <a href="/login">Go to Login</a>
      </div>
    );
  }

  const isStudent =
    currentUser.userType?.toLowerCase() === "student";

  const isElder =
    currentUser.userType?.toLowerCase() === "elder";

  // Get requests belonging to the current user.
  const userRequests = requests.filter((request) => {
    if (isElder) {
      return request.elder?.id === currentUser.id;
    }

    if (isStudent) {
      return request.acceptedBy?.id === currentUser.id;
    }

    return false;
  });

  // Show active requests in Doing and completed requests in Done.
  const displayedRequests = userRequests.filter((request) => {
    if (activeTab === "doing") {
      if (isElder) {
        return (
          request.status === "pending" ||
          request.status === "accepted"
        );
      }

      return request.status === "accepted";
    }

    return request.status === "completed";
  });

  function updateRequests() {
    setRequests(getDutyRequests());
  }

  function handleComplete(requestId) {
    setConfirmation({
      requestId,
      action: "complete",
      title: "Complete Duty",
      message: "Are you sure you want to mark this duty as completed?",
    });
  }

  function handleStudentCancel(requestId) {
    setConfirmation({
      requestId,
      action: "student-cancel",
      title: "Cancel Duty",
      message: "Are you sure you want to cancel this duty? It will become available to other students.",
    });
  }

  function handleElderCancel(requestId) {
    setConfirmation({
      requestId,
      action: "elder-cancel",
      title: "Cancel Request",
      message: "Are you sure you want to cancel this request?",
    });
  }

    function confirmAction() {
    if (!confirmation) return;

    if (confirmation.action === "complete") {
      completeDutyRequest(
        confirmation.requestId,
        currentUser.id
      );
    }

    if (confirmation.action === "student-cancel") {
      cancelAcceptedDutyRequest(
        confirmation.requestId,
        currentUser.id
      );
    }

    if (confirmation.action === "elder-cancel") {
      cancelPendingDutyRequest(
        confirmation.requestId,
        currentUser.id
      );
    }

    setRequests(getDutyRequests());
    setConfirmation(null);
  }

  function getStatusText(request) {
    if (isElder && request.status === "pending") {
      return "Waiting for a suitable person";
    }

    if (isElder && request.status === "accepted") {
      const studentName = [
        request.acceptedBy?.firstName,
        request.acceptedBy?.lastName,
      ]
        .filter(Boolean)
        .join(" ");

      return studentName
        ? `In progress by ${studentName}`
        : "Accepted by a student";
    }

    if (isStudent && request.status === "accepted") {
      return "You are doing this duty";
    }

    if (request.status === "completed") {
      const studentName = [
        request.acceptedBy?.firstName,
        request.acceptedBy?.lastName,
      ]
        .filter(Boolean)
        .join(" ");

      return studentName
        ? `Completed by ${studentName}`
        : "Completed";
    }

    return "";
  }

  return (
    <div className="my-duties-page">
      <header className="my-duties-header">
        <h1>Salmandyar</h1>

        <button
          type="button"
          className="menu-button"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu />
        </button>
      </header>
      
      <main className="my-duties-content">
        <h2>Duties</h2>

        <div className="duties-tabs">
          <button
            className={activeTab === "done" ? "selected" : ""}
            onClick={() => setActiveTab("done")}
          >
            Done
          </button>

          <button
            className={activeTab === "doing" ? "selected" : ""}
            onClick={() => setActiveTab("doing")}
          >
            Doing
          </button>
        </div>

        <div className="my-duties-list">
          {displayedRequests.length > 0 ? (
            displayedRequests.map((request) => (
              <div className="my-duty-card" key={request.id}>
                <div className="my-duty-details">
                  <h3>{request.dutyTitle}</h3>

                  <p className="my-duty-category">{request.category}</p>

                  <p className="my-duty-status">{getStatusText(request)}</p>

                  {isStudent && (
                    <>
                      <p className="my-duty-contact">
                        Elder: {request.elder?.firstName}{" "}
                        {request.elder?.lastName}
                      </p>

                      {request.status === "accepted" && (
                        <>
                          <p className="my-duty-contact">Address: {request.elder?.address || "Not provided"}</p>
                          <p className="my-duty-contact">Phone: {request.elder?.phone || "Not provided"}</p>
                        </>
                      )}
                    </>
                  )}

                  {isElder && request.status === "accepted" && (
                    <>
                      <p className="my-duty-contact">
                        Student: {request.acceptedBy?.firstName}{" "}
                        {request.acceptedBy?.lastName}
                      </p>

                      <p className="my-duty-contact">
                        Phone:{" "}
                        {request.acceptedBy?.phone || "Not provided"}
                      </p>
                    </>
                  )}

                  {isElder && request.status === "completed" && (
                    <p className="my-duty-contact">
                      Completed by:{" "}
                      {request.acceptedBy?.firstName}{" "}
                      {request.acceptedBy?.lastName}
                    </p>
                  )}

                  {/* Student actions for accepted duties */}
                  {isStudent &&
                    activeTab === "doing" &&
                    request.status === "accepted" && (
                      <div className="my-duty-actions">
                        <button
                          className="complete-duty-button"
                          onClick={() => handleComplete(request.id)}
                        >
                          <Check size={16} />
                          Complete
                        </button>

                        <button
                          className="cancel-duty-button"
                          onClick={() => handleStudentCancel(request.id)}
                        >
                          <X size={16} />
                          Cancel
                        </button>
                      </div>
                    )}

                  {/* Elder can cancel only pending requests */}
                  {isElder &&
                    activeTab === "doing" &&
                    request.status === "pending" && (
                      <div className="my-duty-actions">
                        <button
                          className="cancel-duty-button"
                          onClick={() => handleElderCancel(request.id)}
                        >
                          <X size={16} />
                          Cancel Request
                        </button>
                      </div>
                    )}
                </div>

                <div className="my-duty-icon">
                  {request.status === "completed" ? (
                    <CheckCircle2 />
                  ) : (
                    <Clock />
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="empty-duties">
              {activeTab === "doing" ? (
                <p>No duties are currently in progress.</p>
              ) : (
                <p>You haven't completed any duties yet.</p>
              )}
            </div>
          )}
        </div>
      </main>

      {confirmation && (
        <div
          className="confirmation-overlay"
          onClick={() => setConfirmation(null)}
        >
          <div
            className="confirmation-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="confirmation-icon">
              <CheckCircle2 />
            </div>

            <h3>{confirmation.title}</h3>

            <p>{confirmation.message}</p>

            <div className="confirmation-buttons">
              <button
                className="confirmation-yes"
                onClick={confirmAction}
              >
                Yes, Continue
              </button>

              <button
                className="confirmation-no"
                onClick={() => setConfirmation(null)}
              >
                No, Go Back
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />

      <SideMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />
    </div>
  );
}

export default MyDuties;
