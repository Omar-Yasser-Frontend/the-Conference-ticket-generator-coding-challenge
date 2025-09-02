const uploadOverlay = document.getElementById("upload-overlay");
const uploadInput = document.getElementById("upload-image");
const fullNameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email-address");
const githubUsernameInput = document.getElementById("github-username");
const uploadHolder = document.getElementsByClassName("upload-img-holder")[0];
const imageHolder = document.getElementById("image-holder");
const errorsMessage = document.getElementsByClassName("error");
const uploadHolderClone = uploadHolder.cloneNode(true);
const templates = document.querySelectorAll("template");
let overlayCounter = 0;

// const copy = imagebtnsTemplate.cloneNode(true);

const renderImage = (files) => {
  if (files[0]) {
    imageHolder.src = URL.createObjectURL(files[0]);
    imageHolder.style.width = imageHolder.style.height = "50px";

    console.log(uploadHolder.children[1].tagName === "P");

    if (uploadHolder.children[1].tagName === "P") {
      uploadHolder.removeChild(uploadHolder.children[1]);
      const content = templates[0].content.cloneNode(true);
      const btns = content.childNodes[1].children;
      btns[0].addEventListener("click", function (e) {
        e.preventDefault();
        uploadInput.value = "";
        renderImage(uploadInput.files);
        removeEventListener("click", this);
      });
      uploadHolder.append(content);
    }
  } else {
    imageHolder.src = "../assets/images/icon-upload.svg";
    imageHolder.style.width = imageHolder.style.height = "30px";
    const element = uploadHolder.children[1];
    console.log(element);
    if (element.tagName === "DIV") {
      console.log("Enter Here...");
      uploadHolder.removeChild(element);
      const paragraph = document.createElement("p");
      paragraph.innerHTML = "Drag and drop or click to upload";
      uploadHolder.append(paragraph);
    }
  }
};

renderImage(uploadInput.files);

uploadInput.addEventListener("input", (e) => {
  renderImage(e.target.files);
});

uploadOverlay.append(uploadHolderClone);

const fullNameValidation = (e) => {
  if (e.target.value === "") {
    errorsMessage[1].innerHTML = "Name is required";
    return false;
  }

  if (!/^[A-Za-z]+(?: [A-Za-z]+)*$/.test(e.target.value)) {
    errorsMessage[1].innerHTML =
      "Invalid Name Full Name must be text sperated with spaces no";
    return false;
  }

  if (errorsMessage[1].innerHTML) errorsMessage[1].innerHTML = "";

  return true;
};

const emailValidation = (e) => {
  if (!/^[\w.-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(e.target.value)) {
    errorsMessage[2].innerHTML = "Invalid Email Address";
    return false;
  }
  if (errorsMessage[2].innerHTML) errorsMessage[2].innerHTML = "";
  return true;
};

const usernameValidation = (e) => {
  if (!/^@[A-Za-z0-9_]+$/.test(e.target.value)) {
    errorsMessage[3].innerHTML =
      'Invalid Github Username, it must start with "@" followed by username';
    return false;
  }
  if (errorsMessage[3].innerHTML) errorsMessage[3].innerHTML = "";
  return true;
};

fullNameInput.addEventListener("input", fullNameValidation);
emailInput.addEventListener("input", emailValidation);
githubUsernameInput.addEventListener("input", usernameValidation);

const showOverlayByCounter = () => {
  if (overlayCounter > 0) {
    uploadOverlay.style.display = "flex";
  } else {
    uploadOverlay.style.display = "none";
  }
};

window.addEventListener("drop", (e) => {
  e.preventDefault();
  uploadInput.files = e.dataTransfer.files;
  overlayCounter = 0;
  showOverlayByCounter();
  renderImage(e.dataTransfer.files);
});

window.addEventListener("dragenter", (e) => {
  e.preventDefault();
  if (e.dataTransfer.items[0].type.startsWith("image")) {
    ++overlayCounter;
    showOverlayByCounter();
  }
});

window.addEventListener("dragover", (e) => e.preventDefault());

window.addEventListener("dragleave", (e) => {
  e.preventDefault();
  if (e.dataTransfer.items[0].type.startsWith("image")) {
    --overlayCounter;
    showOverlayByCounter();
  }
});

document.forms[0].addEventListener("submit", (e) => {
  e.preventDefault();
  const fullNameValue = fullNameInput.value;
  const emailValue = emailInput.value;
  const usernameValue = githubUsernameInput.value;

  console.log(uploadInput.files[0]);
  if (!uploadInput.files[0])
    return (errorsMessage[0].innerHTML = "Image is required");
  else errorsMessage[0].innerHTML = "";
  if (
    !fullNameValidation({ target: { value: fullNameValue } }) ||
    !emailValidation({ target: { value: emailValue } }) ||
    !usernameValidation({ target: { value: usernameValue } })
  ) {
    return;
  }

  thanksPage({
    image: URL.createObjectURL(uploadInput.files[0]),
    fullName: fullNameValue,
    email: emailValue,
    username: usernameValue,
  });
});
// ________________________

function thanksPage(data) {
  const mainEl = document.querySelector("main");
  document.body.removeChild(mainEl);
  const thanksPageTemplate = templates[1].content.cloneNode(true);

  const thanksPage = thanksPageTemplate.childNodes[1];

  // injecting full name

  for (const el of [...thanksPage.getElementsByClassName("fullname")]) {
    el.innerHTML = data.fullName;
  }

  console.log(thanksPage);

  thanksPage.querySelector("#date").innerHTML = `${new Date().toISOString()}`;

  thanksPage.querySelector("#username").innerHTML = data.username;

  thanksPage.querySelector("#user-image").src = data.image;

  thanksPage.querySelector("#email").src = data.email;

  document.body.prepend(thanksPage);
}
