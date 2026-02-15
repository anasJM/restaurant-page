function showHomeContent() {
    // create home div
    const homeDiv = document.createElement("div");
    // home div style
    homeDiv.style.display = "flex";
    homeDiv.style.flexDirection = "column";
    homeDiv.style.justifyContent = "center";

    // create h1
    const title = document.createElement("h1");
    title.textContent = "welcome to my restaurent!"
    title.style.textTransform = "uppercase"
    homeDiv.appendChild(title);
    return homeDiv;
}

export { showHomeContent }