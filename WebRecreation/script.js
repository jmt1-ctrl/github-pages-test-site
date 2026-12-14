// ===== Footer year (Lesson 5) =====
const yearSpan = document.querySelector("#year");

if(yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// ===== Copy email button (Lesson 6)=====
const copyEmailBtn = document.querySelector("#copy-email");

if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
        navigator.clipboard.writeText("example@live.wsd1.org");
        copyEmailBtn.textContent = "Copied!";
        setTimeout(() => {
        copyEmailBtn.textContent = "Copy Email";
        }, 2000);
    });
}

// ===== Tabs (Lesson 9) =====
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    tabPanels.forEach((p) => p.classList.remove("active"));
    
    button.classList.add("active");
    const panel = document.querySelector("#" + button.dataset.tab);
    panel.classList.add("active");

  });
});

// ===== Contact form (Lesson 10) =====
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if(contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#name").value;
    formStatus.textContent = `Thanks, ${name}! (Demo for: messages are not sent yet.)`;
    contactForm.reset();

    if(charCount) {
      //enter your code to change the count back to 0 / 300 here 
    }
    
    console.log("Form submitted!");
  });
}

//Character counter
const messageBox = document.querySelector("#message");
const charCount = document.querySelector("#char-count");

if(messageBox && charCount) {
  messageBox.addEventListener("input", () => {
    charCount.textContent = `${messageBox.value.length} / 300`;
  });
}

