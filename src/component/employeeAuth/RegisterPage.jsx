import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AdminService } from '../../services/AdminService';
import { EmployeeServices } from '../../services/EmployeeServices';
import Spinner from '../NavBar/Spinner';

const RegisterPage = () => {
    const navigate = useNavigate();
    const [state, setState] = useState({
        loading: false,
        user: {
            empName: "",
            email: "",
            password: "",
            role: "",
            position: "",
        },
        message: ""
    });

    const updateHandle = (e) => {
        const { value, name } = e.target;
        setState((prevState) => ({
            ...prevState,
            user: {
                ...prevState.user,
                [name]: value
            }
        }));
    };

    const submitHandler = async () => {
        const { user } = state;
        setState((prevState) => ({ ...prevState, loading: true }));

        try {
            let response;
            if (user.role === "admin") {
                response = await AdminService.adminRegistration(user);
            } else {
                response = await EmployeeServices.employeeRegistration(user);
            }

            if (response && response.data) {
                console.log("Response from server:", response.data);
                setState((prevState) => ({
                    ...prevState,
                    loading: false,
                    message: "Signup successful!"
                }));
                navigate("/login-page", { replace: true });
            } else {
                throw new Error("Invalid response from server");
            }
        } catch (error) {
            console.error("Registration Error:", error.response ? error.response.data : error.message);
            setState((prevState) => ({
                ...prevState,
                loading: false,
                message: "Something went wrong. Data not posted."
            }));
            alert("Something went wrong. Data not posted. Check console for details.");
        }
    };

    const validatePassword = () => {
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirm-password").value;
        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return false;
        }
        return true;
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        if (validatePassword()) {
            await submitHandler();
        }
    };

    const { user, loading, message } = state;

    return (
        <>
            {loading ? (<Spinner />) : (
                <div className="container-fluid">
                    {message && <div className="text-danger text-center mt-3">{message}</div>}
                    <div className="row justify-content-center mb-5">
                        <div className="col-md-5 d-flex justify-content-center mb-3">
                            <div className="login-card mt-5">
                                <div className="container-fluid rounded login-header align-items-center">
                                    <span>USER REGISTRATION</span>
                                </div>

                                <form onSubmit={handleFormSubmit}>
                                    <div className="container d-flex mb-3 align-items-center justify-content-between">
                                        <i className="fa fa-user icon ms-3"></i>
                                        <div className='ms-3'>|</div>
                                        <input className="ms-1" type="text" value={user.empName} onChange={updateHandle}
                                            placeholder="Name" name="empName" required
                                        />
                                    </div>

                                    <div className="container d-flex mb-3 align-items-center justify-content-between">
                                        <i className="fa fa-envelope icon ms-3"></i>
                                        <div className='ms-3'>|</div>
                                        <input className="ms-1" type="email" value={user.email} onChange={updateHandle}
                                            placeholder="Email" name="email" required
                                        />
                                    </div>

                                    <div className="container d-flex mb-3 align-items-center justify-content-between">
                                        <i className="fa fa-envelope icon ms-3"></i>
                                        <div className='ms-3'>|</div>
                                        <input className="ms-1" type="text" value={user.position} onChange={updateHandle}
                                            placeholder="Position" name="position" required
                                        />
                                    </div>

                                    <div className="container d-flex mb-3 align-items-center justify-content-between">
                                        <i className="fa fa-lock icon ms-3"></i>
                                        <div className='ms-3'>|</div>
                                        <input id="password" className="ms-1" type="password" value={user.password} onChange={updateHandle}
                                            placeholder="Password" name="password" required
                                        />
                                    </div>

                                    <div className="container d-flex mb-3 align-items-center justify-content-between">
                                        <i className="fa fa-lock icon ms-3"></i>
                                        <div className='ms-3'>|</div>
                                        <input id="confirm-password" className="ms-1" type="password"
                                            placeholder="Confirm Password" required
                                        />
                                    </div>

                                    {/* Dropdown for Role Selection */}
                                    <div className="container d-flex mb-3 align-items-center justify-content-between">
                                        <i className="fa fa-user-tag icon ms-3"></i>
                                        <div className='ms-3'>|</div>
                                        <select className="ms-1 border-none container" name="role" value={user.role} onChange={updateHandle} required>
                                            <option value="" selected disabled>Select Role</option>
                                            <option value="employee">Employee</option>
                                            <option value="admin">Admin</option>
                                        </select>
                                    </div>

                                    <input className='btn btn-primary' type="submit" value="SIGN UP" />

                                    <div className='text-center mt-2'>
                                        <p className="login-link">Already have an account?
                                            <Link to="/login-page" style={{ color: '#23d5ab', textDecoration: "none", marginLeft: '4px' }}>Log In</Link>
                                        </p>
                                        <p> <a href="#" className="" style={{ color: '#23d5ab', textDecoration: "none", marginLeft: '4px' }} >Forgot your password?</a></p>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default RegisterPage;
