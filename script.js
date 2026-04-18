// Sample Data for Properties
const properties= [
{
  title:"Azure Heights Estate",
  price:"$5 Million",
  location:"Digital Valley",
  img:"images/azure.jpg"

}, 
{
   title:"The Onyx Penthouse",
   price:"$10 Million",
   location:"Skyline District",
   img:"images/onyx.jpg"
},
{
  title:"Crypto Creek Villa",
  price:"$15 Million",
  location:"Suburban Block",
  img:"images/crypto_Creek.jpg"
}
  ];

  
// Display Properties on Load
function showProperties() 
{
  const grid = document.getElementById('propertyGrid');
  grid.innerHTML = properties.map(prop => `
    <div class="property-card">
      <img src="${prop.img}" class="prop-img" alt="${prop.title}">
      <div class="prop-content">
        <h3>${prop.title}</h3>
        <p style="color: #d4af37; font-weight: bold;">${prop.price}</p>
        <p><i class="fas fa-map-marker-alt"></i> ${prop.location}</p>
      </div>
    </div>
  `).join('');
}
window.onload = showProperties;

// Modal Functions
function showContact() {
  document.getElementById('contactModal').style.display = 'block';
}

function closeModal() {
  document.getElementById('contactModal').style.display = 'none';
}

// Close modal if clicking outside the box
window.onclick = function(event) {
  let modal = document.getElementById('contactModal');
  if (event.target == modal) {
    modal.style.display = "none";
  }
}

// Social Login Placeholders
function loginFacebook() {
  alert("Connecting to Facebook secure gateway...");
}

function loginGoogle() {
  alert("Connecting to Google secure gateway...");
}

// Initialize properties
document.addEventListener('DOMContentLoaded', showProperties);