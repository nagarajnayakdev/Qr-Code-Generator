

const Button = document.getElementById("But").addEventListener("click", () => {
    const input = document.getElementById("Inp").value.trim();
    const image = document.getElementById("Image");
    const division = document.getElementById("QR-img");
    image.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${input}`
});