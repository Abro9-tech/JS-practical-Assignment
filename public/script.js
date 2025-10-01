// Greeting on load
let studentName = prompt("Welcome to USIU! What's your first name?");
if (!studentName) studentName = "Student";

alert("Karibu, " + studentName + "!");
console.log("Student entered name:", studentName);

document.getElementById("greeting").textContent =
  "Hello, " + studentName + "! 🎓 Welcome to USIU Orientation Week!";


// Estimator function
function runEstimator() {
  const days = Number(prompt("How many days per week will you be on the Thika Road campus? (e.g., 3)"));
  const costPerTrip = Number(prompt("Average matatu or Uber cost per trip in KSh? (e.g., 120)"));
  const snacksPerDay = Number(prompt("How many canteen snacks do you usually buy per day? (e.g., 2)"));
  const snackPrice = Number(prompt("Average price of one snack (samosa, chapati, soda) in KSh? (e.g., 80)"));

  const transportWeekly = days * costPerTrip * 2;   // to & from
  const snacksWeekly = days * snacksPerDay * snackPrice;
  const totalWeekly = transportWeekly + snacksWeekly;
  const save10 = totalWeekly * 0.10;
  const totalWithSavings = totalWeekly - save10;

  console.log({
    days, costPerTrip, snacksPerDay, snackPrice,
    transportWeekly, snacksWeekly, totalWeekly, totalWithSavings
  });

  const summary = `
    Weekly Transport: KSh ${transportWeekly}
    Weekly Snacks:    KSh ${snacksWeekly}
    -------------------------------
    Weekly Total:     KSh ${totalWeekly}
    If you cut 10%:   KSh ${Math.round(totalWithSavings)}

    💡 Tip: Save by carpooling with classmates or reducing canteen visits.
    Generated for: ${studentName} (USIU Student)
  `;

  document.getElementById("summary").innerText = summary;
  alert("Check your summary on the page. Details also logged to console.");
}


// Theme toggle function
function toggleTheme() {
  const current = document.body.style.backgroundColor;

  if (current === "white" || current === "") {
    // Dark/USIU theme
    document.body.style.backgroundColor = "#002147"; // navy blue
    document.body.style.color = "#FFD700";          // gold text
  } else {
    // Light theme
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
  }

  console.log("Theme toggled. Background now:", document.body.style.backgroundColor);
}


// Reset button
document.getElementById("reset").addEventListener("click", function() {
  document.getElementById("summary").innerText = "Run the estimator to see your weekly plan…";
  console.log("Summary has been reset.");
});


// Wire up buttons
document.getElementById("run").addEventListener("click", runEstimator);
document.getElementById("theme").addEventListener("click", toggleTheme);
