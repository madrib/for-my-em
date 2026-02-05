
const completed = [false, false, false, false];

function checkAnswer(index, correctAnswer) {
  const input = document.getElementById(`q${index}`).value
    .trim()
    .toLowerCase();

  if (input === correctAnswer) {
    completed[index] = true;

    // Hide current section
    document.getElementById(`section-${index}`).classList.remove("active");

    // Show next section if it exists
    const nextSection = document.getElementById(`section-${index + 1}`);
    if (nextSection) {
      nextSection.classList.add("active");
    }

    // If all completed, show QR
    if (completed.every(Boolean)) {
      document.getElementById("qr").style.display = "block";
    }
  } else {
    alert("Try again ml");
  }
}