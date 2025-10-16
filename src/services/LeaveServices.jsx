import axios from "axios";
import { toast } from "react-toastify";


export class LeaveServices {
  static serverURL = "http://localhost:8080";

  static getAllLeave() {
    const dataURL = `${this.serverURL}/leaveRequest`;
    return axios.get(dataURL);
  }

  static getUserLeaveRequests(empId) {
    const dataURL = `${this.serverURL}/leaveRequest?empId=${empId}`;
    return axios.get(dataURL);
  }

  static getLeaveRequest(leaveId) {
    const dataURL = `${this.serverURL}/leaveRequest/${leaveId}`;
    return axios.get(dataURL);
  }

  static addLeaveRequest(leaveRequest) {
    const dataURL = `${this.serverURL}/leaveRequest`;
    return axios.post(dataURL, leaveRequest);
  }

  static deleteLeaveRequest(leaveId) {
    const dataURL = `${this.serverURL}/leaveRequest/${leaveId}`;
    return axios.delete(dataURL);
  }

  static updateLeaveStatus(id, newStatus) {
  const dataURL = `${this.serverURL}/leaveRequest/${id}`;
  return axios.patch(dataURL, { status: newStatus });
}


static sendLeaveNotification(notificationData) {
    toast.info(`email sent to ${notificationData.email} for ${notificationData.empName}'s leave status: ${notificationData.status}`, {
    position: "top-right",
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
  });
}

static getLeaveRequestByManagerId(managerId){
  const dataURL=`${this.serverURL}/leaveRequest?managerId=${managerId}`;
  return axios.get(dataURL);
}

static updateLeaveRequest(leaveId, leaveRequest){
  const dataURL=`${this.serverURL}/leaveRequest/${leaveId}`;
  return axios.put(dataURL, leaveRequest)
}

}
