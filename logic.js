const devlens_btn = document.getElementById("devlens");
const stylespy_btn = document.getElementById("stylespy");
const speedboost_btn = document.getElementById("speedboost");
const jsonwizard_btn = document.getElementById("jsonwizard");
const viewportbuddy_btn = document.getElementById("viewportbuddy");
const tabmaster_pro_btn = document.getElementById("tabmaster-pro");
const markup_notes_btn = document.getElementById("markup-notes");
const palette_picker_btn = document.getElementById("palette-picker");
const linkchecker_btn = document.getElementById("linkchecker");
const domsnapshot_btn = document.getElementById("domsnapshot");
const consoleplus_btn = document.getElementById("consoleplus");
const img_sun_btn = document.getElementById("img-sun");
const change_style = document.getElementById("change_style");

const switchBtn1 = document.getElementById("switch-devlens");
const slider1 = document.getElementById("slider-devlens");

switchBtn1.addEventListener("click", () => {
  pressed1 = !pressed1;

  if (pressed1) {
    slider1.style.transform = "translateX(20px)";
    switchBtn1.style.backgroundColor = "#ff5a5a";

    active_list.push("devlens");
    inactive_list = inactive_list.filter(item => item !== "devlens");

  }
  else {
    slider1.style.transform = "translateX(0px)";
    switchBtn1.style.backgroundColor = "hsl(226, 11%, 37%)";

    inactive_list.push("devlens");
    active_list = active_list.filter(item => item !== "devlens");
  }
});

const switchBtn2 = document.getElementById("switch-stylespy");
const slider2 = document.getElementById("slider-stylespy");

switchBtn2.addEventListener("click", () => {
  pressed2 = !pressed2;

  if (pressed2) {
    slider2.style.transform = "translateX(20px)";
    switchBtn2.style.backgroundColor = "#ff5a5a";

    active_list.push("stylespy");
    inactive_list = inactive_list.filter(item => item !== "stylespy");

  }
  else {
    slider2.style.transform = "translateX(0px)";
    switchBtn2.style.backgroundColor = "hsl(226, 11%, 37%)";

    inactive_list.push("stylespy");
    active_list = active_list.filter(item => item !== "stylespy");
  }
});


const switchBtn3 = document.getElementById("switch-speedboost");
const slider3 = document.getElementById("slider-speedboost");

switchBtn3.addEventListener("click", () => {
  pressed3 = !pressed3;

  if (pressed3) {
    slider3.style.transform = "translateX(20px)";
    switchBtn3.style.backgroundColor = "#ff5a5a";

    active_list.push("speedboost");
    inactive_list = inactive_list.filter(item => item !== "speedboost");

  }
  else {
    slider3.style.transform = "translateX(0px)";
    switchBtn3.style.backgroundColor = "hsl(226, 11%, 37%)";

    inactive_list.push("speedboost");
    active_list = active_list.filter(item => item !== "speedboost");
  }
});

const switchBtn4 = document.getElementById("switch-jsonwizard");
const slider4 = document.getElementById("slider-jsonwizard");

switchBtn4.addEventListener("click", () => {
  pressed4 = !pressed4;

  if (pressed4) {
    slider4.style.transform = "translateX(20px)";
    switchBtn4.style.backgroundColor = "#ff5a5a";

    active_list.push("jsonwizard");
    inactive_list = inactive_list.filter(item => item !== "jsonwizard");

  }
  else {
    slider4.style.transform = "translateX(0px)";
    switchBtn4.style.backgroundColor = "hsl(226, 11%, 37%)";

    inactive_list.push("jsonwizard");
    active_list = active_list.filter(item => item !== "jsonwizard");
  }
});

const switchBtn5 = document.getElementById("switch-viewportbuddy");
const slider5 = document.getElementById("slider-viewportbuddy");

switchBtn5.addEventListener("click", () => {
  pressed5 = !pressed5;

  if (pressed5) {
    slider5.style.transform = "translateX(20px)";
    switchBtn5.style.backgroundColor = "#ff5a5a";

    active_list.push("viewportbuddy");
    inactive_list = inactive_list.filter(item => item !== "viewportbuddy");

  }
  else {
    slider5.style.transform = "translateX(0px)";
    switchBtn5.style.backgroundColor = "hsl(226, 11%, 37%)";

    inactive_list.push("viewportbuddy");
    active_list = active_list.filter(item => item !== "viewportbuddy");
  }
});


const switchBtn6 = document.getElementById("switch-tabmaster-pro");
const slider6 = document.getElementById("slider-tabmaster-pro");

switchBtn6.addEventListener("click", () => {
  pressed6 = !pressed6;

  if (pressed6) {
    slider6.style.transform = "translateX(20px)";
    switchBtn6.style.backgroundColor = "#ff5a5a";

    active_list.push("tabmaster-pro");
    inactive_list = inactive_list.filter(item => item !== "tabmaster-pro");

  }
  else {
    slider6.style.transform = "translateX(0px)";
    switchBtn6.style.backgroundColor = "hsl(226, 11%, 37%)";

    inactive_list.push("tabmaster-pro");
    active_list = active_list.filter(item => item !== "tabmaster-pro");
  }
});


const switchBtn7 = document.getElementById("switch-markup-notes");
const slider7 = document.getElementById("slider-markup-notes");

switchBtn7.addEventListener("click", () => {
  pressed7 = !pressed7;

  if (pressed7) {
    slider7.style.transform = "translateX(20px)";
    switchBtn7.style.backgroundColor = "#ff5a5a";

    active_list.push("markup-notes");
    inactive_list = inactive_list.filter(item => item !== "markup-notes");

  }
  else {
    slider7.style.transform = "translateX(0px)";
    switchBtn7.style.backgroundColor = "hsl(226, 11%, 37%)";

    inactive_list.push("markup-notes");
    active_list = active_list.filter(item => item !== "markup-notes");
  }
});

const switchBtn8 = document.getElementById("switch-palette-picker");
const slider8 = document.getElementById("slider-palette-picker");

switchBtn8.addEventListener("click", () => {
  pressed8 = !pressed8;

  if (pressed8) {
    slider8.style.transform = "translateX(20px)";
    switchBtn8.style.backgroundColor = "#ff5a5a";

    active_list.push("palette-picker");
    inactive_list = inactive_list.filter(item => item !== "palette-picker");

  }
  else {
    slider8.style.transform = "translateX(0px)";
    switchBtn8.style.backgroundColor = "hsl(226, 11%, 37%)";

    inactive_list.push("palette-picker");
    active_list = active_list.filter(item => item !== "palette-picker");
  }
});


const switchBtn9 = document.getElementById("switch-linkchecker");
const slider9 = document.getElementById("slider-linkchecker");

switchBtn9.addEventListener("click", () => {
  pressed9 = !pressed9;

  if (pressed9) {
    slider9.style.transform = "translateX(20px)";
    switchBtn9.style.backgroundColor = "#ff5a5a";

    active_list.push("linkchecker");
    inactive_list = inactive_list.filter(item => item !== "linkchecker");

  }
  else {
    slider9.style.transform = "translateX(0px)";
    switchBtn9.style.backgroundColor = "hsl(226, 11%, 37%)";

    inactive_list.push("linkchecker");
    active_list = active_list.filter(item => item !== "linkchecker");
  }
});


const switchBtn10 = document.getElementById("switch-domsnapshot");
const slider10 = document.getElementById("slider-domsnapshot");

switchBtn10.addEventListener("click", () => {
  pressed10 = !pressed10;

  if (pressed10) {
    slider10.style.transform = "translateX(20px)";
    switchBtn10.style.backgroundColor = "#ff5a5a";

    active_list.push("domsnapshot");
    inactive_list = inactive_list.filter(item => item !== "domsnapshot");

  }
  else {
    slider10.style.transform = "translateX(0px)";
    switchBtn10.style.backgroundColor = "hsl(226, 11%, 37%)";

    inactive_list.push("domsnapshot");
    active_list = active_list.filter(item => item !== "domsnapshot");
  }
});


const switchBtn11 = document.getElementById("switch-consoleplus");
const slider11 = document.getElementById("slider-consoleplus");

switchBtn11.addEventListener("click", () => {
  pressed11 = !pressed11;

  if (pressed11) {
    slider11.style.transform = "translateX(20px)";
    switchBtn11.style.backgroundColor = "#ff5a5a";

    active_list.push("consoleplus");
    inactive_list = inactive_list.filter(item => item !== "consoleplus");

  }
  else {
    slider11.style.transform = "translateX(0px)";
    switchBtn11.style.backgroundColor = "hsl(226, 11%, 37%)";

    inactive_list.push("consoleplus");
    active_list = active_list.filter(item => item !== "consoleplus");
  }
});


const switchBtn12 = document.getElementById("switch-gridguides");
const slider12 = document.getElementById("slider-gridguides");

switchBtn12.addEventListener("click", () => {
  pressed12 = !pressed12;

  if (pressed12) {
    slider12.style.transform = "translateX(20px)";
    switchBtn12.style.backgroundColor = "#ff5a5a";

    active_list.push("gridguides");
    inactive_list = inactive_list.filter(item => item !== "gridguides");

  }
  else {
    slider12.style.transform = "translateX(0px)";
    switchBtn12.style.backgroundColor = "hsl(226, 11%, 37%)";

    inactive_list.push("gridguides");
    active_list = active_list.filter(item => item !== "gridguides");
  }
});


const btn_active = document.getElementById("btn-active");
const btn_all = document.getElementById("btn-all");
const btn_inactive = document.getElementById("btn-inactive");
const remove_devlens_btn = document.getElementById("remove-devlens-btn");
const img_logo = document.getElementById("img-logo");
const allItems = document.querySelectorAll("#devlens, #stylespy, #speedboost, #jsonwizard, #tabmaster-pro, #markup-notes, #gridguides, #palette-picker, #viewportbuddy,#linkchecker, #domsnapshot, #consoleplus");
let active_list = [];
let inactive_list = [
  "devlens", "stylespy", "speedboost", "jsonwizard", "tabmaster-pro", "markup-notes", "gridguides", "palette-picker", "linkchecker", "domsnapshot", "consoleplus","viewportbuddy"
];


let pressed1 = false;
let pressed2 = false;
let pressed3 = false;
let pressed4 = false;
let pressed5 = false;
let pressed6 = false;
let pressed7 = false;
let pressed8 = false;
let pressed9 = false;
let pressed10 = false;
let pressed11 = false;
let pressed12 = false;


img_sun_btn.addEventListener("click", () => {
      
  if (change_style.href.includes("style-dark.css")) {
    change_style.href = "style-light.css";
    img_sun_btn.src = "images/icon-moon.svg";
    img_logo.src ="images/logo_white.png";  
  } 
  else{
    change_style.href = "style-dark.css";
    img_sun_btn.src = "images/icon-sun.svg";
  img_logo.src ="images/logo_dark.png";   
  }
});




btn_active.addEventListener("click", () => {
  allItems.forEach(item => {
    if (active_list.includes(item.id)) {
      item.style.display = "flex";
    } else {
      item.style.display = "none";
    }
  });
});

btn_all.addEventListener("click",()=>{
allItems.forEach(item =>{
item.style.display="flex";
});
});

btn_inactive.addEventListener("click",() => {
  allItems.forEach(item => {
  if(inactive_list.includes(item.id)){
    item.style.display = "flex";
  } 
  else {
    item.style.display = "none";
  }
  
});
});

remove_devlens_btn.addEventListener("click",()=>{
devlens_btn.remove();
});



