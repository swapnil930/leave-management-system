import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { LeaveServices } from "../../services/LeaveServices";
import { Spinner } from "react-bootstrap";
import NavBar from "../NavBar/NavBar";
import "bootstrap/dist/css/bootstrap.min.css";
import { toast } from "react-toastify";

const LeaveRequestUpdate = ({ isDarkMode, toggleTheme }) => {
  const { requestId } = useParams();
  const navigate = useNavigate();
  const systemDate = new Date().toISOString().split("T")[0];

  const [storedUser, setStoredUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [leaveRequest, setLeaveRequest] = useState({
    date: systemDate,
    type: "",
    startDate: "",
    endDate: "",
    reason: "",
    status: "Pending",
    empId: "",
    empName: "",
  });

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("employee"));
    if (user) {
      setStoredUser(user);
      setLeaveRequest((prev) => ({
        ...prev,
        empId: user.id,
        empName: user.empName,
      }));
    }
  }, []);

  useEffect(() => {
    const fetchLeaveRequest = () => {
      LeaveServices.getLeaveRequest(requestId)
        .then((response) => {
          setLeaveRequest(response.data);
          setLoading(false)
        })
        .catch((error) => {
          alert("Something went wrong. Please try again.");
          console.log(error);
        })

    }
    fetchLeaveRequest();

  }, [requestId]);

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await LeaveServices.updateLeaveRequest(requestId, leaveRequest);
      toast.success("Leave request updated successfully!");
      navigate("/employee-dashboard", { replace: true });
    } catch (error) {
      alert("Error updating leave request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const updateHandler = (e) => {
    const { name, value } = e.target;
    setLeaveRequest((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <>
      <NavBar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />

      {/* Leave Request Update Form */}
      {loading ? (
        <Spinner />
      ) : (
        <div className={`container mb-5 `} style={{ marginTop: "90px" }}>
          <div className={`row col-md-6  p-4 rounded shadow ${isDarkMode ? "bg-dark text-light" : ""}`}>
            <div className={`${isDarkMode ? "bg-dark text-light" : ""}`}>
              <h3 className=" fw-bold">Edit Leave Request</h3>
              <p className="">Update the details of your leave request below.</p>
            </div>

            <form onSubmit={submitHandler} className="mt-3">
              <div className="mb-3">
                <label className="form-label">Leave Type</label>
                <select
                  name="type"
                  className="form-control"
                  value={leaveRequest.type}
                  onChange={updateHandler}
                >
                  <option value="">Select Type</option>
                  <option value="Casual">Casual</option>
                  <option value="Sick">Sick</option>
                  <option value="Annual">Annual</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Start Date</label>
                <input
                  type="date"
                  name="startDate"
                  className="form-control"
                  value={leaveRequest.startDate}
                  onChange={updateHandler}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">End Date</label>
                <input
                  type="date"
                  name="endDate"
                  className="form-control"
                  value={leaveRequest.endDate}
                  onChange={updateHandler}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Reason</label>
                <textarea
                  name="reason"
                  className="form-control"
                  rows="3"
                  value={leaveRequest.reason}
                  onChange={updateHandler}
                />
              </div>

              <div className="mb-3">
                <button type="submit" className="btn btn-success">Update</button>
                <Link to="/employee-dashboard" className="btn btn-danger ms-2">Cancel</Link>
              </div>
            </form>

          </div>
        </div>
      )}
    </>
  );
};

export default LeaveRequestUpdate;
