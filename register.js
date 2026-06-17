const axios = require("axios");

async function register() {
  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/register",
      {
        email: "revanthsingamsetty883@gmail.com",
        name: "Revanth Singamsetty",
        mobileNo: "8074425272",
        githubUsername: "revanthsingamsetty",
        rollNo: "26034",
        accessCode: "juFphv"
      }
    );

    console.log(response.data);

  } catch (error) {
    console.log(error.response?.data || error.message);
  }
}

register();