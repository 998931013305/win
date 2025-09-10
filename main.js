function hisobla() {
  let width = document.getElementById("width").value;
  let height = document.getElementById("height").value;
  let material = document.getElementById("material").value;
  let natija = document.getElementById("natija");

  if (width <= 0 || height <= 0) {
    natija.innerHTML = "❌ To‘g‘ri o‘lcham kiriting!";
    natija.style.color = "red";
    return;
  }

  // Narx formulasi
  let maydon = width * height; 
  let asosiyNarx = maydon * 0.5;
  let umumiyNarx = asosiyNarx * material;

  natija.innerHTML = `📏 Maydon: ${maydon} sm² <br> 💰 Narx: ${umumiyNarx.toFixed(2)} so‘m`;
  natija.style.color = "#2d662d";
}
