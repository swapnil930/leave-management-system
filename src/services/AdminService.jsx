import axios from "axios";

export class AdminService {
    static serverURL = 'http://localhost:8080';

    static adminRegistration(user) {
        let dataURL = `${this.serverURL}/admin`;
        return axios.post(dataURL, user);
    }
    
    static adminLogin(email, password) {
        let dataURL = `${this.serverURL}/admin?email=${email}&password=${password}`;
        return axios.get(dataURL);
    }

    static updateAdminInfo(userId, user) {
        let dataURL = `${this.serverURL}/admin/${userId}`;
        return axios.put(dataURL, user);
    }  
    
    
}
