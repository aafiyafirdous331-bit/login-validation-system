async function getUser() {
  return "User Data Loaded";
}

async function fetchData() {
  let data = await getUser();
  console.log(data);
}

fetchData();