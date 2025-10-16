import axios from "axios";
export class EmployeeServices{
    static serverURL = 'http://localhost:8080';

    static employeeRegistration(user) {
        let dataURL = `${this.serverURL}/employee`;
        return axios.post(dataURL, user);
    }
    
    static employeeLogin(email, password) {
        let dataURL = `${this.serverURL}/employee?email=${email}&password=${password}`;
        return axios.get(dataURL); 
    }

    static updateEmployeeInfo(userId, user) {
        let dataURL = `${this.serverURL}/employee/${userId}`;
        return axios.put(dataURL, user);
    } 
    static getAllEmployeeInfo(){
       let dataURL=`${this.serverURL}/employee/`
       return axios.get(dataURL)
    }
    
}
