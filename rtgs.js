document.getElementById("rtgsForm").addEventListener("submit", function (e) {
    e.preventDefault();

    alert("RTGS / NEFT Application submitted successfully.");

    this.reset();
});
