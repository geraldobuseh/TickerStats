import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import DemoPage from './pages/DemoPage';
import NewMembersCourse from './pages/NewMembersCourse'; // ✅ Added
import reportWebVitals from './reportWebVitals';
import { Auth0Provider } from "@auth0/auth0-react"
import ProtectedRoute from './components/auth/ProtectedRoute';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
const domain = process.env.REACT_APP_AUTH0_DOMAIN;
const clientId = process.env.REACT_APP_AUTH0_CLIENT_ID;

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      authorizationParams={{
        redirect_uri: window.location.origin
      }}
      onRedirectCallback={(appState, user) => {
        localStorage.setItem("appState", JSON.stringify(appState));
      }}
    >
      <Router>
        <Routes>
          <Route path="/" element={<App />} />
          <Route
            path="/demo"
            element={
              <ProtectedRoute>
                <DemoPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/new-members-course"
            element={
              <ProtectedRoute>
                <NewMembersCourse />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </Auth0Provider>
  </React.StrictMode>
);

reportWebVitals();
