import { OrderDetails } from '../types';

const BACKEND_URL = 'http://localhost:3001/api/send-order';

export const sendOrderEmail = async (order: OrderDetails) => {
  try {
    console.log(`Connecting to backend (${BACKEND_URL})...`);
    
    const response = await fetch(BACKEND_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(order),
    });

    if (!response.ok) {
      // If the backend is down (500) or unreachable (404), we don't want to crash the UI
      console.warn("Backend email service returned an error. Is the server running?");
      return true; // Return true to allow user to proceed to Payment page
    }

    const result = await response.json();
    console.log("Backend response:", result);
    return true;

  } catch (error) {
    // Network error (e.g., Server not started)
    console.error("Could not connect to backend server. Ensure 'node server/server.js' is running.");
    console.error("Error details:", error);
    return true; // Fail open (allow user to continue)
  }
};