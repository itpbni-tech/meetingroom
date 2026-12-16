
## Features
- User Authentication:
    - User registration
    - User login/logout
    - Change password
- Room Booking:
    - Search and filter rooms
    - Create bookings (admin cannot create bookings)
    - View past bookings
- Admin Dashboard:
    - Manage users (create, view, edit, delete)
    - View rooms
    - View bookings
    - Change own password

## Getting Started
To run the project locally, follow these steps:
1. Clone the repo
``` bash
git clone [repository-url]
cd react-room-booking-project
```
2. Install dependencies
``` bash
npm install
```
3. Create a .env file in the root directory and add your backend endpoint string:
```env
REACT_APP_DB_URL=[your_backend_url]
```
4. Set up the backend:
Ensure the backend API is running and accessible.
Create an admin in the database using the following format:
``` json
{
    "email": [adminEmail],
    "role": "admin",
    "password": [adminPassword]
}
```
5. Start the frontend development server:
``` bash
npm start
```
6. Open your browser and navigate to http://localhost:3000 to view the application.

## Tech Stack
- Frontend:
    - React
    - Material-UI (for styling and UI components)
    - React Hook Form (for form handling)
- Backend: The backend is available in 2 versions
    - 
    - 
- Database
  - pg
