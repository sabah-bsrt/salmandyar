
import { useState } from "react";
import {
  ArrowLeft,
  MapPin,
  Phone,
  CheckCircle2,
  RefreshCw,
  Clock,
} from "lucide-react";

import BottomNav from "../components/BottomNav";
import SideMenu from "../components/SideMenu";

import {
  getCurrentUser,
  getDutyRequests,
  acceptDutyRequest,
} from "../utils/dutyStorage";

import "./AvailableRequests.css";

function AvailableRequests() {
  const [currentUser] = useState(() => getCurrentUser());
  const [requests, setRequests] = useState(() => getDutyRequests());
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [message, setMessage] = useState("");

  // Refresh requests from localStorage
  function refreshRequests() {
    setRequests(getDutyRequests());
    setMessage("");
  }

  // Accept a request
  function handleAccept(requestId) {
    if (!currentUser || currentUser.userType !== "student") {
      setMessage("Only students can accept requests.");
      return;
    }

    const result = acceptDutyRequest(requestId, currentUser);

    if (!result.success) {
      setMessage(result.message);
      refreshRequests();
      return;
    }

    setRequests(getDutyRequests());
    setMessage("You have successfully accepted this duty.");
  }

  if (!currentUser) {
    return (
      <div className="available-requests-page">
        Please log in first.
      </div>
    );
  }

  if (currentUser.userType !== "student") {
    return (
      <div className="available-requests-page">
        <h2>Access restricted</h2>
        <p>This page is only available for students.</p>
      </div>
    );
  }

  // Show pending requests and requests accepted by this student
  const visibleRequests = requests.filter((request) => {
    return (
      request.status === "pending" ||
      (
        request.status === "accepted" &&
        request.acceptedBy?.id === currentUser.id
      )
    );
  });

  return (
    <div className="available-requests-page">

      {/* Header */}
      <header className="available-requests-header">
        <button
          className="back-button"
          onClick={() => (window.location.href = "/home")}
          aria-label="Back to Home"
        >
          <ArrowLeft />
        </button>

        <h1>Available Duties</h1>

        <button
          className="requests-refresh-button"
          onClick={refreshRequests}
          aria-label="Refresh requests"
        >
          <RefreshCw size={19} />
        </button>
      </header>

      <main className="available-requests-content">

        <p className="requests-intro">
          Find a duty you would like to help with.
        </p>

        {message && (
          <div className="requests-message">
            {message}
          </div>
        )}

        {visibleRequests.length === 0 ? (
          <div className="no-available-requests">
            <Clock size={35} />
            <h3>No available duties</h3>
            <p>
              There are currently no pending requests.
              Please check again later.
            </p>
          </div>
        ) : (
          <div className="available-requests-list">

            {visibleRequests.map((request) => {
              const isAcceptedByMe =
                request.status === "accepted" &&
                request.acceptedBy?.id === currentUser.id;

              return (
                <div
                  className="available-request-card"
                  key={request.id}
                >

                  <div className="available-request-top">
                    <div>
                      <h3>{request.dutyTitle}</h3>
                      <p className="available-request-category">
                        {request.category}
                      </p>
                    </div>

                    <span
                      className={`request-status ${
                        isAcceptedByMe ? "accepted" : "pending"
                      }`}
                    >
                      {isAcceptedByMe ? "Accepted" : "Pending"}
                    </span>
                  </div>

                  <p className="request-date">
                    Requested:{" "}
                    {new Date(
                      request.requestedAt
                    ).toLocaleDateString()}
                  </p>

                  {isAcceptedByMe ? (
                    <>
                      <div className="elder-contact-details">
                        <h4>Elder Contact Information</h4>

                        <p>
                          <MapPin size={17} />
                          <span>
                            {request.elder.address || "Address not provided"}
                          </span>
                        </p>

                        <p>
                          <Phone size={17} />
                          <span>
                            {request.elder.phone || "Phone not provided"}
                          </span>
                        </p>
                      </div>

                      <div className="accepted-confirmation">
                        <CheckCircle2 size={18} />
                        <span>You accepted this duty.</span>
                      </div>
                    </>
                  ) : (
                    <div className="request-accept-area">
                      <p className="contact-hidden-message">
                        Elder contact details will be available
                        after accepting this request.
                      </p>

                      <button
                        className="accept-duty-button"
                        onClick={() => handleAccept(request.id)}
                      >
                        Accept Duty
                      </button>
                    </div>
                  )}

                </div>
              );
            })}

          </div>
        )}

      </main>

      <BottomNav />

      <SideMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />

    </div>
  );
}

export default AvailableRequests;
