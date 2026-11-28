# Salmandyar

**Smart Companionship for a Better Life**

Salmandyar is a responsive web application designed to support older adults by providing a simple, accessible, and user-friendly digital platform for senior assistance and companionship.

The project focuses on creating an intuitive experience that helps older adults navigate useful services, manage their profiles, and explore different categories of assistance.

## About the Project

The main goal of Salmandyar is to make digital services more accessible to older adults through a clear interface, straightforward navigation, and user-friendly design.

The application is being developed with a focus on usability, responsive layouts, and an accessible user experience across different screen sizes.

## Current Features

### User Authentication Interfaces
- Welcome page
- User Login page
- User Sign Up page
- Forgot Password page
- Form input validation
- User registration form with personal information fields

### Home & Navigation
- Personalized Home page interface
- Service categories with icons and labels:
  - House Duties
  - Financial Duties
  - Spending Time
  - Education
  - Others
- Reusable Bottom Navigation
- Side Menu for accessing additional sections

### Additional Sections
- Profile page with editable user information
- FAQ page with expandable questions and answers
- Favourites section
- Duties section
- Done Duties navigation option

### User Data
- Basic user information is stored locally using browser Local Storage.
- Registered user information is used to support the profile interface.
- Passwords are not stored in Local Storage.

### Responsive Design
- Mobile-first interface
- Responsive layouts for different screen sizes
- Consistent visual design and navigation components

## Technologies Used

- **React.js** – Building reusable UI components and application interfaces
- **JavaScript (ES6+)** – Application logic and interactions
- **HTML5** – Structuring application content
- **CSS3** – Styling and responsive layouts
- **Vite** – Development environment and build tool
- **Lucide React** – Icons and visual elements
- **Browser Local Storage** – Local storage of user information
- **Git & GitHub** – Version control and project management

## Project Structure

```text
Salmandyar/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── BottomNav.jsx
│   │   └── SideMenu.jsx
│   ├── pages/
│   │   ├── Welcome.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── ForgotPassword.jsx
│   │   ├── Home.jsx
│   │   ├── Profile.jsx
│   │   └── FAQ.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

*Note: The project structure may evolve as development continues.*

## Development Status

**Status: In Progress**

The project is currently focused on frontend development and user interface implementation.

The main pages, navigation components, profile interface, and FAQ section are being developed incrementally.

### Planned Improvements

- Backend development and database integration
- Secure user authentication and account management
- Functional password recovery
- Persistent user profile management
- Implementation of service and duty management features
- Functional favourites and completed duties sections
- Further accessibility and usability improvements

## Important Note

Salmandyar is currently a frontend prototype.

User registration and profile information are handled locally through browser Local Storage. Authentication, password recovery, and other account-related operations are not yet connected to a backend service.

Local Storage is intended for development and demonstration purposes only and is not suitable for securely storing sensitive personal information in a production application.

## Author

Developed as a personal software development project.
