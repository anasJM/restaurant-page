import "./style.css";
import { showHomeContent } from "./home.js";
import { showMenuContent } from "./menu.js";
import { showAboutContent } from "./about.js";

const content = document.querySelector(".content");

const homeButton = document.querySelector("#home-button");
const menuButton = document.querySelector("#menu-button");
const aboutButton = document.querySelector("#about-button");

homeButton.addEventListener("click", () => {
    content.innerHTML = "";
    content.appendChild(showHomeContent());
})

// default display
homeButton.click();

menuButton.addEventListener("click", () => {
    content.innerHTML = "";
    content.appendChild(showMenuContent());
})

aboutButton.addEventListener("click", () => {
    content.innerHTML = "";
    content.appendChild(showAboutContent());
})