🌍 Travel Guru – Authentication System

A modern and responsive authentication system for the Travel Guru website, built with React.js, Firebase Authentication, React Router, Tailwind CSS, and DaisyUI.

🚀 Features
Email & Password Authentication – Users can create accounts and log in using their email and password.
Google Authentication – Sign in or register using a Google account.
Facebook Authentication – Sign in or register using a Facebook account.
Private Routes – Protects restricted pages from unauthenticated users.
React Router – Provides seamless navigation between pages.
Responsive Design – Optimized for desktop, tablet, and mobile devices.
DaisyUI Components – Provides clean and reusable UI components.
Firebase Integration – Handles user authentication securely.
🛠️ Technologies Used
Technology	Purpose
React.js	Frontend library
React Router	Client-side routing
Firebase Authentication	User authentication
Tailwind CSS	Styling
DaisyUI	UI components
JavaScript	Application logic
📦 Installation

Follow these steps to run the project locally.

1. Clone the Repository
bash
git clone YOUR_REPOSITORY_URL

2. Navigate to the Project Directory
bash
cd travel-guru-auth

3. Install Dependencies
bash
npm install

4. Configure Firebase

Create a Firebase project and enable the following authentication providers:

Email/Password
Google
Facebook

Create a .env file in the root directory and add your Firebase configuration:

env
VITE_apiKey=your_api_key
VITE_auth