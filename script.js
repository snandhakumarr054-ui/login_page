
function isMobile() {
  return window.innerWidth <= 900;
}


function login() {
  if (isMobile()) { showSignupMobile(); return; }

  document.getElementById("blackbox").classList.remove("animate-pbox");
  document.getElementById("blackbox").classList.add("animate-bbox");
  document.getElementById("win").classList.add("rein");
  document.getElementById("win").classList.remove("inn");
  document.getElementById("wup").classList.add("upp");
  document.getElementById("wup").classList.remove("reup");
}

function signup() {
  if (isMobile()) { showLoginMobile(); return; }

  document.getElementById("blackbox").classList.remove("animate-bbox");
  document.getElementById("blackbox").classList.add("animate-pbox");
  document.getElementById("win").classList.add("inn");
  document.getElementById("win").classList.remove("rein");
  document.getElementById("wup").classList.add("reup");
  document.getElementById("wup").classList.remove("upp");
}

function showLoginMobile() {
  document.getElementById("boxlogin").classList.remove("hidden");
  document.getElementById("boxsign").classList.add("hidden");
  document.getElementById("tab-login").classList.add("active");
  document.getElementById("tab-signup").classList.remove("active");
}

function showSignupMobile() {
  document.getElementById("boxsign").classList.remove("hidden");
  document.getElementById("boxlogin").classList.add("hidden");
  document.getElementById("tab-signup").classList.add("active");
  document.getElementById("tab-login").classList.remove("active");
}

window.addEventListener("resize", () => {
  if (!isMobile()) {
    document.getElementById("boxlogin").classList.remove("hidden");
    document.getElementById("boxsign").classList.remove("hidden");
  } else {
    showLoginMobile();
  }
});

window.addEventListener("DOMContentLoaded", () => {
  if (isMobile()) showLoginMobile();
});


function subup() {
}

function sublog() {
}
