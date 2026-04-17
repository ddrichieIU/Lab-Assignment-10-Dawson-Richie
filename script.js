fetch("student.json")
  .then(response => response.json())
  .then(data => {
    const container = document.getElementById("student-container");

    data.forEach(student => {
      const studentDiv = document.createElement("div");

      studentDiv.innerHTML = `
        <h2>${student.name}</h2>
        <p>Major: ${student.major}</p>
        <p>Grade: ${student.grade}</p>
      `;

      container.appendChild(studentDiv);
    });
  })
  .catch(error => {
    console.error("Error loading student data:", error);
  });