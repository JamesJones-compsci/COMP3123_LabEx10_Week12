# Lab 10 – React Redux + JWT Demo (MERN Stack)

## Overview

This project is a small MERN-style application that demonstrates:

- **React + Classic Redux** for state management.
- **JWT (JSON Web Token)** for authentication.
- A simple **Node.js + Express** backend that issues and verifies JWTs.

The goal is to clearly demonstrate the six core Redux concepts required in the lab:

1. **State**  
2. **Store**  
3. **Reducer**  
4. **Action**  
5. **Dispatch**  
6. **Subscribe**

and how they work together with JWT-based authentication.

---

## Why Redux and JWT Matter (Industry Context)

### 🔐 JWT Authentication  
JWT is used across the software industry for stateless authentication in single-page applications, mobile apps, REST APIs, and microservices. It allows a backend to:

- Verify the identity of clients securely  
- Avoid storing server-side sessions  
- Protect routes by requiring a valid token  

Companies like Netflix, Meta, and Spotify all use JWT or similar token-based authentication mechanisms.

### 🔁 Redux State Management  
Redux is a predictable state container widely used in enterprise-level React applications. It allows teams to:

- Maintain global application state  
- Debug state changes easily  
- Keep UI in sync across deeply nested components  
- Centralize logic instead of scattering it around React components  

Redux is commonly used for authentication state, user profiles, UI flags, cached API responses, and more.

Understanding **Redux + JWT together** is essential because real-world React apps almost always require:

- Global state management (Redux)
- Secure authentication + protected routes (JWT)

---

## Project Structure

```text
lab10-redux-jwt/
  backend/
    package.json
    server.js
  frontend/
    package.json
    src/
      index.js
      App.js
      store.js
      actions/
        authActions.js
      reducers/
        index.js
        authReducer.js
      components/
        Login.js
        Dashboard.js
  README.md
