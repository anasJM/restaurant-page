function showAboutContent() {
    // create home div
    const menuDiv = document.createElement("div");
    // home div style
    menuDiv.style.display = "flex";
    menuDiv.style.flexDirection = "column";
    menuDiv.style.justifyContent = "center";

    // create h1
    const title = document.createElement("h1");
    title.textContent = "About Us"
    title.style.textTransform = "uppercase"
    menuDiv.appendChild(title);
    return menuDiv;
}

export { showAboutContent }