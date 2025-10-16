import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Spinner from '../NavBar/Spinner';  // Make sure this component exists
import { EmployeeServices } from '../../services/EmployeeServices';
import { AdminService } from '../../services/AdminService';
import { toast } from 'react-toastify';


const LoginPage = ({ setUserRole }) => {
  const navigate = useNavigate();
  const [loginType, setLoginType] = useState('employee');  // Default to Employee
  const [state, setState] = useState({
    loading: false,
    credentials: {
      email: '',
      password: ''
    },
    message: ''
  });
  const handleLogin = async (e) => {
    e.preventDefault();

    setState((prevState) => ({
      ...prevState,
      loading: true
    }));

    const { email, password } = state.credentials;

    try {
      let response;

      if (loginType === 'employee') {
        response = await EmployeeServices.employeeLogin(email, password);
      } else {
        response = await AdminService.adminLogin(email, password);
      }


      if (response?.data && response.data.length > 0) {
        const user = response.data[0];
        if (
          user?.email.trim().toLowerCase() === email.trim().toLowerCase() &&
          user?.password.trim() === password.trim()
        ) {
          localStorage.setItem(loginType, JSON.stringify(user));
          setUserRole(user.role);
          setState({
            loading: false,
            credentials: { email: '', password: '' },
            message: toast.success("Login successfully")
          });

          navigate(`/${loginType}-dashboard`);
        } else {
          setState({
            loading: false,
            credentials: { email: '', password: '' },
            message: 'Invalid username or password'
          });
          toast.error("Login failed")
        }

      } else {
        setState({
          loading: false,
          credentials: { email: '', password: '' },
          message: 'Invalid username or password'
        });
        toast.error("Invalid username or password")
      }
    } catch (error) {
      console.error('Login error:', error);
      setState({
        loading: false,
        credentials: { email: '', password: '' },
        message: 'Login failed. Network issue'
      });
      toast.error("Internal server error")
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState((prevState) => ({
      ...prevState,
      credentials: {
        ...prevState.credentials,
        [name]: value
      }
    }));
  };

  const { loading, message, credentials } = state;

  return (
    <div className="container-fluid">
      {loading ? (
        <Spinner />
      ) : (
        <>
          {message && <div className="alert alert-info text-center">{message}</div>}

          <div className="row justify-content-center mt-3 mb-5" style={{ height: "100vh" }}>
            <div className="col-md-5 d-flex justify-content-center">
              <div className="login-card mt-5" style={{ height: "400px" }}>
                <div className="login-header">
                  <span>LOG IN</span>
                </div>

                <form onSubmit={handleLogin}>
                  <div className="mb-3 d-flex justify-content-between">
                    <label>
                      <input
                        className="me-2"
                        type="radio"
                        value="employee"
                        checked={loginType === 'employee'}
                        onChange={() => setLoginType('employee')}
                      />
                      Employee Login
                    </label>
                    |
                    <label>
                      <input
                        className="me-2"
                        type="radio"
                        value="admin"
                        checked={loginType === 'admin'}
                        onChange={() => setLoginType('admin')}
                      />
                      Admin Login
                    </label>
                  </div>

                  <div className="container d-flex mb-3 align-items-center justify-content-between">
                    <i className="fa fa-user icon ms-3"></i>
                    <div className="ms-3">|</div>
                    <input
                      className="ms-1"
                      type="email"
                      value={credentials.email}
                      onChange={handleChange}
                      placeholder="Email"
                      name="email"
                      required
                    />
                  </div>

                  <div className="container d-flex mb-3 align-items-center justify-content-between">
                    <i className="fa fa-lock icon ms-3"></i>
                    <div className="ms-3">|</div>
                    <input
                      className="ms-1"
                      type="password"
                      value={credentials.password}
                      onChange={handleChange}
                      placeholder="Password"
                      name="password"
                      required
                    />
                  </div>

                  <input className="btn btn-primary w-100 mt-3" type="submit" value="LOG IN" />

                  <div className="text-center mt-2">
                    <p className="login-link">
                      Don't have an account?
                      <Link
                        to="/registeration-page"
                        style={{ color: '#23d5ab', marginLeft: '4px', textDecoration: 'none' }}
                      >
                        Sign Up
                      </Link>
                    </p>
                    <p>
                      <a href="#" className="text-light" style={{ textDecoration: 'none' }}>
                        Forgot your password?
                      </a>
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default LoginPage;
