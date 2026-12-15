
const tombol = document.getElementById("kabur");

// EFEK PERCIKAN BINTANG
document.addEventListener("click", function(e) {
  for (let i = 0; i < 15; i++) {
    const spark = document.createElement("span");

    spark.className = "spark";

    spark.innerHTML = ["✦", "✧", "✨", "★"][
      Math.floor(Math.random() * 4)
    ];

    spark.style.left = e.clientX + "px";
    spark.style.top = e.clientY + "px";

    spark.style.color =
      `hsl(${Math.random() * 360}, 100%, 75%)`;

    document.body.appendChild(spark);

    const angle = Math.random() * Math.PI * 2;
    const distance = 40 + Math.random() * 100;

    spark.animate([
      {
        transform: "translate(-50%, -50%) scale(0)",
        opacity: 1
      },
      {
        transform: `translate(
          calc(-50% + ${Math.cos(angle) * distance}px),
          calc(-50% + ${Math.sin(angle) * distance}px)
        ) scale(1.5)`,
        opacity: 0
      }
    ], {
      duration: 800,
      easing: "ease-out"
    });

    setTimeout(() => spark.remove(), 800);
  }
});

// TOMBOL BERPINDAH TEMPAT
function pindahTempat() {
  const maxX = window.innerWidth - tombol.offsetWidth - 20;
  const maxY = window.innerHeight - tombol.offsetHeight - 20;

  const x = 10 + Math.random() * Math.max(0, maxX);
  const y = 10 + Math.random() * Math.max(0, maxY);

  tombol.style.left = x + "px";
  tombol.style.top = y + "px";
  tombol.style.transform = "none";
}

// Mouse mendekati tombol
tombol.addEventListener("mouseenter", pindahTempat);

// Tombol diklik untuk menuju halaman kedua
tombol.addEventListener("click", function() {
  window.location.href = "halaman2.html";
});
