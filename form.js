import { User, loadUsers, saveUsers } from "./constructor.js";

const Form = document.getElementById("UserInformation");
const fname = document.getElementById("fname");
const lname = document.getElementById("lname");
const Loc = document.getElementById("location");
const email = document.getElementById("email");
const data = document.getElementById("Data");

const information = loadUsers();

information.forEach((user) => DataRetrieve(user));

Form.addEventListener("submit", function (e) {
  e.preventDefault();

  const firstName = fname.value
  const lastName = lname.value
  const userlocation = Loc.value
  const useremail = email.value
  

  const newUser = new User(
    firstName,
    lastName,
    userlocation,
    useremail
  );

  information.push(newUser);

  saveUsers(information);
  DataRetrieve(newUser);

  Form.reset();
});

function DataRetrieve(user) {
  const row = document.createElement("tr");

  row.innerHTML = `
        <td>${user.firstName} ${user.lastName}</td>
        <td>${user.userlocation}</td>
        <td>${user.useremail}</td>
    `;

  data.appendChild(row);
}
