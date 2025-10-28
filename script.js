
document.querySelector("form").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.querySelector('input[type="text"]').value;
  const country = document.querySelector("select").value;

  const preview = document.querySelector(".card p");
  preview.innerHTML = `Hello ${name}! You selected ${country}.`;
});






const priceRange = document.getElementById("priceRange");
  const distanceRange = document.getElementById("distanceRange");
  const priceValue = document.getElementById("priceValue");
  const distanceValue = document.getElementById("distanceValue");

  priceRange.addEventListener("input", () => {
    priceValue.textContent = priceRange.value;
  });

  distanceRange.addEventListener("input", () => {
    distanceValue.textContent = distanceRange.value;
  });
