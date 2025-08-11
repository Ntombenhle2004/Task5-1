document.addEventListener("DOMContentLoaded", () => {
  // Developer object (replace with your data)
  const developer = {
    name: "Byte Master",
    Bio: "With 8 years in the field, byteMaster is a Python and Django expert, skilled in creating robust back-end systems and managing complex databases with SQL.									",
    experience: "8 years",
    skills: ["Python", "Django", "SQL"],
    Phone: "667-372-5555",
    email: "master@example.com",
    image: "images/avatar (1).jpg",
  };

  // Create card container
  const card = document.createElement("div");
  card.className = "dev-card";

  // Card HTML with picture on top
  card.innerHTML = `
  <div class="card-container">
    <div class="image-container">
      <img src="${developer.image}" alt="${developer.name}" class="dev-image">
    </div>
    <div class="info-container">
      <h2>${developer.name}</h2>
      
      <li><strong>Experience:</strong> ${developer.experience}</li>
      <li><strong>Skills:</strong> ${developer.skills.join(", ")}</li>
      <li><strong>Phone:</strong> ${developer.Phone}</li>
      <li><strong>Email:</strong> <a href="mailto:${developer.email}">${
    developer.email
  }</a></li>
     <p> ${developer.Bio} </p>

    </div>
 </div>
  `;

  // Append to page
  document.body.appendChild(card);
});
