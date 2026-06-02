import React from 'react';
import { Navigate } from 'react-router-dom';

export default function SignInPage() {
  return <Navigate to="/home" replace />;
}

// import React from "react";

// export default function SignInPage() {
//   return (
//     <>
//       <style>{`
// :root {
//     --primary: #2563eb;
//     --primary-dark: #1d4ed8;
//     --bg: #0f172a;
//     --text: #f8fafc;
//     --muted: #94a3b8;
//     --card: #1e293b;
//     --border: #334155;
// }

// * {
//     margin: 0;
//     padding: 0;
//     box-sizing: border-box;
// }

// body {
//     font-family: Inter, system-ui, sans-serif;
//     background: var(--bg);
//     color: var(--text);
//     display: flex;
//     justify-content: center;
//     align-items: center;
//     height: 100vh;
// }

// /* CARD */
// .signup-container {
//     width: 100%;
//     max-width: 420px;
//     background: var(--card);
//     border: 1px solid var(--border);
//     border-radius: 16px;
//     padding: 2rem;
//     box-shadow: 0 10px 30px rgba(0,0,0,0.4);
// }

// /* TITLE */
// h1 {
//     text-align: center;
//     margin-bottom: 0.5rem;
// }

// p {
//     text-align: center;
//     color: var(--muted);
//     margin-bottom: 2rem;
// }

// /* FORM */
// .form-group {
//     margin-bottom: 1rem;
// }

// label {
//     display: block;
//     margin-bottom: 0.4rem;
//     color: var(--muted);
//     font-size: 0.9rem;
// }

// input {
//     width: 100%;
//     padding: 0.9rem;
//     border-radius: 10px;
//     border: 1px solid var(--border);
//     background: #0b1220;
//     color: var(--text);
//     outline: none;
// }

// input:focus {
//     border-color: var(--primary);
// }

// /* BUTTON */
// button {
//     width: 100%;
//     padding: 0.9rem;
//     border: none;
//     border-radius: 10px;
//     background: var(--primary);
//     color: white;
//     font-weight: 600;
//     cursor: pointer;
//     margin-top: 1rem;
// }

// button:hover {
//     background: var(--primary-dark);
// }

// /* LOGIN LINK */
// .bottom-text {
//     text-align: center;
//     margin-top: 1rem;
//     font-size: 0.9rem;
//     color: var(--muted);
// }

// .bottom-text a {
//     color: #60a5fa;
//     text-decoration: none;
// }
//       `}</style>

//       <div className="signup-container">
//         <h1>Create Account</h1>
//         <p>Start your SRE journey with Taomish</p>

//         <form
//           onSubmit={(e) => {
//             e.preventDefault();
//             alert("Sign up submitted (hook your API here)");
//           }}
//         >
//           <div className="form-group">
//             <label>Full Name</label>
//             <input type="text" placeholder="Enter your name" required />
//           </div>

//           <div className="form-group">
//             <label>Email</label>
//             <input type="email" placeholder="Enter your email" required />
//           </div>

//           <div className="form-group">
//             <label>Company</label>
//             <input type="text" placeholder="Your company name" />
//           </div>

//           <div className="form-group">
//             <label>Password</label>
//             <input type="password" placeholder="Create password" required />
//           </div>

//           <button type="submit">Sign Up</button>
//         </form>

//         <div className="bottom-text">
//           Already have an account?{" "}
//           <a href="/signin" target="_top">
//             Sign in
//           </a>
//         </div>
//       </div>
//     </>
//   );
// }