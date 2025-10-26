const hireBtn = document.querySelector(".hire-btn");
const cvBtn = document.querySelector(".dowload-cv-btn");
const instaBtn = document.querySelector(".instagram");
const facebookBtn = document.querySelector(".facebook");
const linkedInBtn = document.querySelector(".linkedIn");



//HIRE BUTTON FUNCTION

hireBtn.addEventListener("click", ()=>{
  console.log("button clicked");
  window.open("https://forms.gle/XLQRSrnsast1N1mV6")
});



// SMOOTH SCROLL FUNCTION

document.querySelector(".home-btn a").addEventListener("click", (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelector(".services-btn a").addEventListener("click", (e) => {
  e.preventDefault();
  document.querySelector(".services").scrollIntoView({ behavior: "smooth" });
});

document.querySelector(".projects-btn a").addEventListener("click", (e) => {
  e.preventDefault();
  document.querySelector(".projects").scrollIntoView({ behavior: "smooth" });
});

document.querySelector(".about-btn a").addEventListener("click", (e) => {
  e.preventDefault();
  document.querySelector(".about-me").scrollIntoView({ behavior: "smooth" });
});

document.querySelector(".contact-btn a").addEventListener("click", (e) => {
  e.preventDefault();
  document.querySelector(".contact-info").scrollIntoView({ behavior: "smooth" });
});

// DOWNLOAD CV FUNCTION

// cvBtn.addEventListener("click", () => {
//     const cvUrl = "./assets/CV(Rima).pdf"; 
//     const link = document.createElement("a");
//     link.href = cvUrl;
//     link.download = ".assets/CV(Rima).pdf"; 
//     link.click();
//   });


cvBtn.addEventListener("click", () => {
  
  const cvUrl = "./assets/CV(Rima).pdf";
  window.open(cvUrl, "_blank"); 
});


// SOCIAL MEDIA BUTTON FUNCTION

instaBtn.addEventListener("click", ()=>{
  window.open("https://www.instagram.com/rimaheikham?igsh=MTgyZmdoeXh3anhscw==&utm_source=ig_contact_invite")
});
facebookBtn.addEventListener("click", ()=>{
  window.open("https://www.facebook.com/share/16tP5NngC7/")
});
linkedInBtn.addEventListener("click", ()=>{
  window.open("https://www.linkedin.com/in/rima-heikham-5550b135b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app")
});