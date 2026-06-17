const axios = require("axios");

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJyZXZhbnRoc2luZ2Ftc2V0dHk4ODNAZ21haWwuY29tIiwiZXhwIjoxNzgxNjgyODIyLCJpYXQiOjE3ODE2ODE5MjIsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI3YWM2MjA4NS1jY2EwLTRhZGEtYTA4Ni1iZGU4MDM4OWUwZTIiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJyZXZhbnRoIHNpbmdhbXNldHR5Iiwic3ViIjoiZTZlMzg3NjUtZTFhYi00OWE1LThiMzItZTVjZDFkM2YyMDM0In0sImVtYWlsIjoicmV2YW50aHNpbmdhbXNldHR5ODgzQGdtYWlsLmNvbSIsIm5hbWUiOiJyZXZhbnRoIHNpbmdhbXNldHR5Iiwicm9sbE5vIjoiMjYwMzQiLCJhY2Nlc3NDb2RlIjoianVGcGh2IiwiY2xpZW50SUQiOiJlNmUzODc2NS1lMWFiLTQ5YTUtOGIzMi1lNWNkMWQzZjIwMzQiLCJjbGllbnRTZWNyZXQiOiJQZFJkZWJlTnlLU3VjcG5HIn0.knwZpfQ0UBKMmlTP_n4aZ0laar9fa7oT3HDXVztPYuM";
async function sendLog() {
  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/logs",
      {
        stack: "backend",
        level: "info",
        package: "service",
        message: "Logger is working"
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    console.log(response.data);

  } catch (error) {
    console.log(error.response?.data || error.message);
  }
}

sendLog();