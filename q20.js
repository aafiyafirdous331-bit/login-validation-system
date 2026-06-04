async function login() {
  try {
    throw new Error("Login Failed");
  } catch (error) {
    console.log(error.message);
  }
}

login();