const register = document.getElementById("register");
const output = document.getElementById("output");

document.getElementById("dateofBirth").addEventListener("change", calculateAge);
register.addEventListener("click", displayAll);

function calculateAge() {
  const dob = document.getElementById("dateofBirth").value;
  if (!dob) return;

  const birthYear = new Date(dob).getFullYear();
  const currentYear = new Date().getFullYear();

  document.getElementById("age").value = currentYear - birthYear;
}

function validatePhone(phone) {
  const phoneRegex = /^(?:\+251|0)(9|7)\d{8}$/;
  return phoneRegex.test(phone);
}

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validateURL(url) {
  const urlRegex =
    /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(\/\S*)?$/;
  return urlRegex.test(url);
}

function validatePassword(password) {
  const passwordRegex =
    /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;
  return passwordRegex.test(password);
}

function displayAll(e) {
  e.preventDefault();

  const fullName = document.getElementById("fullName").value;
  const dateofBirth = document.getElementById("dateofBirth").value;
  const age = document.getElementById("age").value;
  const email = document.getElementById("email").value;
  const phoneNumber = document.getElementById("phoneNumber").value;
  const password = document.getElementById("password").value;
  const gender =
    document.querySelector('input[name="gender"]:checked')?.value || "";
  const coursesInterested = document.getElementById("courses").value;
  const favoriteColor = document.getElementById("favoriteColor").value;
  const expectedMarks = document.getElementById("expectedMarks").value;
  const url = document.getElementById("url").value;
  const searchedtext = document.getElementById("searchedtext").value;
  const address = document.getElementById("address").value;

  if (fullName === "") {
    alert("Full Name is required.");
    return;
  }

  if (dateofBirth === "") {
    alert("Date of Birth is required.");
    return;
  }

  if (!validatePhone(phoneNumber)) {
    alert(
      "Invalid Ethiopian phone number.\nUse formats like:\n0912345678\n0712345678\n+251912345678",
    );
    return;
  }

  if (!validateEmail(email)) {
    alert(
      "Invalid email address. Spaces and multiple @ symbols are not allowed.",
    );
    return;
  }

  if (!validatePassword(password)) {
    alert(
      "Password must contain:\n" +
        "- At least one uppercase letter\n" +
        "- At least one lowercase letter\n" +
        "- At least one digit\n" +
        "- At least one special character\n" +
        "- Minimum 8 characters",
    );
    return;
  }

  if (!validateURL(url)) {
    alert("Invalid portfolio URL.");
    return;
  }

  if (gender === "") {
    alert("Please select your gender.");
    return;
  }

  if (coursesInterested === "") {
    alert("Please select one or more courses.");
    return;
  }

  if (address === "") {
    alert("Please enter your address.");
    return;
  }

  console.log("Full Name: " + fullName);
  console.log("Date of Birth: " + dateofBirth);
  console.log("Age: " + age);
  console.log("Email: " + email);
  console.log("Phone Number: " + phoneNumber);
  console.log("Gender: " + gender);
  console.log("Courses Interested: " + coursesInterested);
  console.log("Favorite Color: " + favoriteColor);
  console.log("Expected Marks: " + expectedMarks);
  console.log("URL: " + url);
  console.log("Searched Text: " + searchedtext);
  console.log("Address: " + address);

  output.innerHTML = `
    <p>Full Name: ${fullName}</p>
    <p>Date of Birth: ${dateofBirth}</p>
    <p>Age: ${age}</p>
    <p>Email: ${email}</p>
    <p>Phone Number: ${phoneNumber}</p>
    <p>Gender: ${gender}</p>
    <p>Courses Interested: ${coursesInterested}</p>
    <p>Favorite Color: ${favoriteColor}</p>
    <p>Expected Marks: ${expectedMarks}</p>
    <p>URL: ${url}</p>
    <p>Searched Text: ${searchedtext}</p>
    <p>Address: ${address}</p>
  `;
}
