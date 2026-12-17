window.addEventListener("DOMContentLoaded", () => { pMain("others.html", "Button_Main_3"); });
// Color Palette Generator //
const generateColors = document.getElementById("generate-colors")
const paletteContainer = document.querySelector(".palette-container")
generateColors.addEventListener("click", generatePalette)
document.addEventListener("click", function (e) {
    const box = e.target.closest(".color-box")
    if (box) {
        const hexValue = box.querySelector(".hex-value").textContent
        navigator.clipboard.writeText(hexValue)
            .then(() => console.log("Copied:", hexValue))
            .catch(err => console.error("Copy failed", err))
    }
})
function generatePalette() {
    const colors = []
    for (let i = 0; i<5; i++) colors.push(generateRandomColor())
    updatePaletteDisplay(colors)
}
function generateRandomColor() {
    const letters = "0123456789ABCDEF"
    let color = "#"
    for (let i = 0; i<6; i++) color += letters[Math.floor(Math.random() * 16)]
    return color
}
function updatePaletteDisplay(colors) {
    const colorBoxes = document.querySelectorAll(".color-box")
    colorBoxes.forEach((box, index) => {
        const color = colors[index]
        const colorDiv = box.querySelector(".color")
        const hexValue = box.querySelector(".hex-value")
        colorDiv.style.backgroundColor = color;
        hexValue.textContent = color;
    })
}
// Finish //
generatePalette();
window.addEventListener("DOMContentLoaded", makePassword);