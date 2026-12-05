
const USERS_KEY = "salmandyarUsers";
const CURRENT_USER_KEY = "salmandyarUser";
const DUTY_REQUESTS_KEY = "salmandyarDutyRequests";

// --------------------------------------------------
// USER MANAGEMENT
// --------------------------------------------------

// Get all registered users
export function getUsers() {
  const storedUsers = localStorage.getItem(USERS_KEY);

  let users = storedUsers ? JSON.parse(storedUsers) : [];

  // Migrate an existing current user if necessary
  const currentUser = localStorage.getItem(CURRENT_USER_KEY);

  if (currentUser) {
    const parsedCurrentUser = JSON.parse(currentUser);

    const alreadyExists = users.some(
      (user) => user.id === parsedCurrentUser.id
    );

    if (!alreadyExists) {
      users.push(parsedCurrentUser);
      saveUsers(users);
    }
  }

  return users;
}

// Save users
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Calculate age from date of birth
export function calculateAge(birthDate) {
  if (!birthDate) return 0;

  const today = new Date();
  const birth = new Date(birthDate);

  if (Number.isNaN(birth.getTime())) return 0;

  let age = today.getFullYear() - birth.getFullYear();

  const monthDifference = today.getMonth() - birth.getMonth();

  if (
    monthDifference < 0 ||
    (monthDifference === 0 &&
      today.getDate() < birth.getDate())
  ) {
    age--;
  }

  return age;
}

// Initialize demo accounts
export function initializeDemoUsers() {
  const users = getUsers();

  const demoAccounts = [
    {
      id: "demo-student-001",
      firstName: "Demo",
      lastName: "Student",
      email: "student@salmandyar.com",
      password: "Student123",
      userType: "student",
      dateOfBirth: "2005-06-15",
      age: 20,
      address: "",
      phone: "",
    },
    {
      id: "demo-elder-001",
      firstName: "Demo",
      lastName: "Elder",
      email: "elder@salmandyar.com",
      password: "Elder123",
      userType: "elder",
      dateOfBirth: "1960-04-20",
      age: 65,
      address: "",
      phone: "",
    },
  ];

  let updated = false;

  demoAccounts.forEach((demoAccount) => {
    const alreadyExists = users.some(
      (user) =>
        user.email?.toLowerCase() ===
        demoAccount.email.toLowerCase()
    );

    if (!alreadyExists) {
      users.push(demoAccount);
      updated = true;
    }
  });

  if (updated) {
    saveUsers(users);
  }
}

// Register a new user
export function registerUser(userData) {
  const users = getUsers();

  const email = userData.email?.trim().toLowerCase();

  if (!email) {
    return {
      success: false,
      message: "Please enter a valid email address.",
    };
  }

  const existingUser = users.find(
    (user) => user.email?.toLowerCase() === email
  );

  if (existingUser) {
    return {
      success: false,
      message: "An account with this email already exists.",
    };
  }

  const newUser = {
    ...userData,
    id: `user-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 7)}`,
    email,
    userType: userData.userType?.toLowerCase(),
  };

  users.push(newUser);

  saveUsers(users);

  localStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify(newUser)
  );

  return {
    success: true,
    user: newUser,
  };
}

// Login user
export function loginUser(email, password) {
  const users = getUsers();

  const normalizedEmail = email?.trim().toLowerCase();

  const user = users.find(
    (item) =>
      item.email?.toLowerCase() === normalizedEmail &&
      item.password === password
  );

  if (!user) {
    return {
      success: false,
      message: "Incorrect email or password.",
    };
  }

  localStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify(user)
  );

  return {
    success: true,
    user,
  };
}

// Get current logged-in user
export function getCurrentUser() {
  const storedUser = localStorage.getItem(CURRENT_USER_KEY);

  if (!storedUser) return null;

  const user = JSON.parse(storedUser);

  if (!user.id) {
    user.id = `user-${Date.now()}`;

    localStorage.setItem(
      CURRENT_USER_KEY,
      JSON.stringify(user)
    );

    const users = getUsers();

    const userIndex = users.findIndex(
      (item) => item.email === user.email
    );

    if (userIndex !== -1) {
      users[userIndex] = user;
      saveUsers(users);
    }
  }

  return user;
}

// Logout current user
export function logoutUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

// --------------------------------------------------
// DUTY REQUEST STORAGE
// --------------------------------------------------

// Get all duty requests
export function getDutyRequests() {
  const storedRequests = localStorage.getItem(DUTY_REQUESTS_KEY);

  if (!storedRequests) return [];

  try {
    return JSON.parse(storedRequests);
  } catch (error) {
    console.error("Could not read duty requests:", error);
    return [];
  }
}

// Save duty requests
function saveDutyRequests(requests) {
  localStorage.setItem(
    DUTY_REQUESTS_KEY,
    JSON.stringify(requests)
  );
}

// --------------------------------------------------
// CREATE DUTY REQUEST
// --------------------------------------------------

export function createDutyRequest(duty, elder) {
  const requests = getDutyRequests();

  // Prevent duplicate active requests by the same elder
  const existingRequest = requests.find(
    (request) =>
      request.elder?.id === elder.id &&
      request.dutyId === duty.id &&
      request.status !== "completed" &&
      request.status !== "cancelled"
  );

  if (existingRequest) {
    return {
      success: false,
      message: "You already have an active request for this duty.",
    };
  }

  const newRequest = {
    id: `request-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 7)}`,

    dutyId: duty.id,
    dutyTitle: duty.title,
    category: duty.category,

    elder: {
      id: elder.id,
      firstName: elder.firstName || "",
      lastName: elder.lastName || "",
      address: elder.address || "",
      phone: elder.phone || "",
    },

    status: "pending",

    requestedAt: new Date().toISOString(),

    acceptedBy: null,
    acceptedAt: null,
    completedAt: null,
    rating: null,
  };

  requests.push(newRequest);

  saveDutyRequests(requests);

  return {
    success: true,
    request: newRequest,
  };
}

// --------------------------------------------------
// ACCEPT DUTY REQUEST (STUDENT)
// --------------------------------------------------

export function acceptDutyRequest(requestId, student) {
  const requests = getDutyRequests();

  const requestIndex = requests.findIndex(
    (request) => request.id === requestId
  );

  if (requestIndex === -1) {
    return {
      success: false,
      message: "Request not found.",
    };
  }

  const request = requests[requestIndex];

  if (request.status !== "pending") {
    return {
      success: false,
      message: "This request is no longer available.",
    };
  }

  request.status = "accepted";

  request.acceptedBy = {
    id: student.id,
    firstName: student.firstName || "",
    lastName: student.lastName || "",
    phone: student.phone || "",
  };

  request.acceptedAt = new Date().toISOString();

  requests[requestIndex] = request;

  saveDutyRequests(requests);

  return {
    success: true,
    request,
  };
}

// --------------------------------------------------
// COMPLETE DUTY REQUEST (STUDENT)
// --------------------------------------------------

export function completeDutyRequest(requestId, studentId) {
  const requests = getDutyRequests();

  const requestIndex = requests.findIndex(
    (request) => request.id === requestId
  );

  if (requestIndex === -1) {
    return {
      success: false,
      message: "Request not found.",
    };
  }

  const request = requests[requestIndex];

  if (
    request.status !== "accepted" ||
    request.acceptedBy?.id !== studentId
  ) {
    return {
      success: false,
      message: "You cannot complete this duty.",
    };
  }

  request.status = "completed";
  request.completedAt = new Date().toISOString();

  requests[requestIndex] = request;

  saveDutyRequests(requests);

  return {
    success: true,
    request,
  };
}

// --------------------------------------------------
// CANCEL ACCEPTED DUTY REQUEST (STUDENT)
// --------------------------------------------------

export function cancelAcceptedDutyRequest(requestId, studentId) {
  const requests = getDutyRequests();

  const requestIndex = requests.findIndex(
    (request) => request.id === requestId
  );

  if (requestIndex === -1) {
    return {
      success: false,
      message: "Request not found.",
    };
  }

  const request = requests[requestIndex];

  if (
    request.status !== "accepted" ||
    request.acceptedBy?.id !== studentId
  ) {
    return {
      success: false,
      message: "You cannot cancel this duty.",
    };
  }

  // Return the request to pending status
  // so another student can accept it.
  request.status = "pending";
  request.acceptedBy = null;
  request.acceptedAt = null;

  requests[requestIndex] = request;

  saveDutyRequests(requests);

  return {
    success: true,
    request,
  };
}

// --------------------------------------------------
// CANCEL PENDING DUTY REQUEST (ELDER)
// --------------------------------------------------

export function cancelPendingDutyRequest(requestId, elderId) {
  const requests = getDutyRequests();

  const requestIndex = requests.findIndex(
    (request) => request.id === requestId
  );

  if (requestIndex === -1) {
    return {
      success: false,
      message: "Request not found.",
    };
  }

  const request = requests[requestIndex];

  if (
    request.status !== "pending" ||
    request.elder?.id !== elderId
  ) {
    return {
      success: false,
      message: "You cannot cancel this request.",
    };
  }

  request.status = "cancelled";

  requests[requestIndex] = request;

  saveDutyRequests(requests);

  return {
    success: true,
    request,
  };
}

// --------------------------------------------------
// RATE COMPLETED DUTY (ELDER)
// --------------------------------------------------

export function rateDutyRequest(requestId, elderId, rating) {
  const requests = getDutyRequests();

  const requestIndex = requests.findIndex(
    (request) => request.id === requestId
  );

  if (requestIndex === -1) {
    return {
      success: false,
      message: "Request not found.",
    };
  }

  const request = requests[requestIndex];

  if (
    request.status !== "completed" ||
    request.elder?.id !== elderId
  ) {
    return {
      success: false,
      message: "You cannot rate this duty.",
    };
  }

  if (
    !Number.isInteger(rating) ||
    rating < 1 ||
    rating > 5
  ) {
    return {
      success: false,
      message: "Rating must be between 1 and 5.",
    };
  }

  if (request.rating !== null) {
    return {
      success: false,
      message: "You have already rated this duty.",
    };
  }

  request.rating = rating;

  requests[requestIndex] = request;

  saveDutyRequests(requests);

  return {
    success: true,
    request,
  };
}
