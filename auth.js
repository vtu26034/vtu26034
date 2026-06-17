const axios = require("axios");

async function getToken() {
  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/auth",
      {
        email: "revanthsingamsetty883@gmail.com",
        name: "Revanth Singamsetty",
        rollNo: "26034",
        accessCode: "juFphv",
        clientID: "e6e38765-e1ab-49a5-8b32-e5cd1d3f2034",
        clientSecret: "PdRdebeNyKSucpnG"
      }
    );

    console.log(response.data);

  } catch (error) {
    console.log(error.response?.data || error.message);
  }
}

getToken();