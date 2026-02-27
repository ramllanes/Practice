export class User {
  constructor(firstName, lastName, location, email) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.userlocation = location;
    this.useremail = email;
  }
}   


export function loadUsers() {
  return JSON.parse(localStorage.getItem("inform")) || [];
}

export function saveUsers(users) {
  localStorage.setItem("inform", JSON.stringify(users));
}