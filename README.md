Employee Leave management
This is a full-stack web application for managing users, built with ReactJS on the frontend and JSON on the backend. It allows users to Register, Login, apply leave, approve leave, reject leave, edit leave delete leave, create profile, edit profile, also have admin login to manage leaves and employee funtionality, The app is designed to be fast, responsive, and user-friendly.

Features
Frontend
Built using ReactJS with a modern, component-based architecture.
Interactive UI with live updates for Sigup, Login, users.
Bootstrap integration for an elegant, responsive design.
Error handling and loading states with spinners for a smooth user experience.
Backend
Powered by Node Js, with a scalable and efficient REST API.
json-server for quick mock API by serving a JSON file as a RESTful endpoint,.
JSON is used for database management.
Well-structured CRUD operations with proper HTTP status responses.
Setup and Installation
Backend (Json-server)
Clone the repository: You clone the project from GitHub to your local machine (download zip file and extract it in your system).
create server folder in location registeration-system/server (not in src folder)
Now to manage the Json server packages you need to install node_module folder inside server folder.
npm install
inside that add files/paste files from server folder (follow structure as shown in server folder)
eg. db.json, package.json
Now install json-server
npm i json-server --save
Frontend (ReactJS)
Open vsCode terminal (Use Following Commands)
In your project directory: install node_module folder using command
npm install
All defendancy setup done....
Now run application : npm start
Now change directory: cd server
Now run server: npm start
Technologies Used
ReactJS for building the user interface.
Axios for HTTP requests.
React Router for page navigation.
JSON-server for backend services.
Node Js for middleware services.
JSON for database management.
API Endpoints
POST /contacts: Add a new contact.
GET /contacts: Get all contacts.
GET /contacts/{id}: Get a contact by ID.
PUT /contacts/{id}: Update a contact by ID.
DELETE /contacts/{id}: Delete a contact by ID.
Make sure API will be same in both service component & Controller class.
