// --- Protein & Calorie Calculator ---
function calculate() {
  const name = document.getElementById("username").value;
  const weight = parseFloat(document.getElementById("weight").value);
  const goal = document.getElementById("goal").value;
  let protein = 0;
  let calories = 0;

  if (!name || isNaN(weight)) {
    document.getElementById("results").innerHTML = 
      "<p style='color:red;'>Please enter your name and weight.</p>";
    return;
  }

  switch (goal) {
    case "maintain":
      protein = weight * 1.6;   

  document.getElementById("results").innerHTML = `
    <h3>Hi ${name} 👋</h3>
    <p>For your goal (<strong>${goal}</strong>):</p>
    <ul>
      <li>Protein: <strong>${protein.toFixed(1)} g/day</strong></li>
      <li>Calories: <strong>${calories.toFixed(0)} kcal/day</strong></li>
    </ul>
  `;
}
}

// --- Gym & Food Plans ---
const gymPlans = [
  ["Chest + Triceps", "Bench Press", "Push-ups", "Tricep Dips"],
  ["Back + Biceps", "Pull-ups", "Deadlifts", "Barbell Curls"],
  ["Legs", "Squats", "Lunges", "Leg Press"],
  ["Shoulders", "Overhead Press", "Lateral Raise", "Shrugs"],
  ["Cardio + Core", "Running", "Plank", "Crunches"]
];

const foodPlans = [
  ["Oats with banana", "Grilled chicken salad", "Paneer wrap", "Protein shake"],
  ["Boiled eggs", "Quinoa bowl", "Fish curry", "Greek yogurt"],
  ["Smoothie", "Tofu stir-fry", "Dal rice", "Mixed nuts"],
  ["Upma", "Chicken breast", "Veg sandwich", "Milk + almonds"],
  ["Poha", "Egg fried rice", "Chickpea salad", "Fruit bowl"]
];

// --- Display Today's Plan ---
const dayIndex = new Date().getDay() % gymPlans.length;

document.getElementById("gym-plan").innerHTML =
  gymPlans[dayIndex].map(item => `<li>${item}</li>`).join("");

document.getElementById("meal-plan").innerHTML =
  foodPlans[dayIndex].map(item => `<li>${item}</li>`).join("");

// --- Show Upcoming Plans ---
function showUpcomingPlans(daysAhead = 2) {
  let upcomingHTML = "";
  for (let i = 1; i <= daysAhead; i++) {
    const nextIndex = (dayIndex + i) % gymPlans.length;
    upcomingHTML += `
      <h3>Day ${i} Ahead</h3>
      <p><strong>Gym:</strong></p>
      <ul>${gymPlans[nextIndex].map(item => `<li>${item}</li>`).join("")}</ul>
      <p><strong>Meals:</strong></p>
      <ul>${foodPlans[nextIndex].map(item => `<li>${item}</li>`).join("")}</ul>
    `;
  }
  // Create container dynamically if not in HTML
  let container = document.getElementById("upcoming-plans");
  if (!container) {
    container = document.createElement("section");
    container.id = "upcoming-plans";
    container.innerHTML = "<h2>Upcoming Plans</h2>";
    document.body.appendChild(container);
  }
  container.innerHTML += upcomingHTML;
}

// Call it to show next 2 days
showUpcomingPlans(2);
// --- Weekly Calendar View ---
function showWeeklyCalendar() {
  let weeklyHTML = "<table class='calendar'><tr><th>Day</th><th>Gym Plan</th><th>Meal Plan</th></tr>";

  const daysOfWeek = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

  for (let i = 0; i < 7; i++) {
    const gym = gymPlans[i % gymPlans.length].map(item => `<li>${item}</li>`).join("");
    const food = foodPlans[i % foodPlans.length].map(item => `<li>${item}</li>`).join("");

    weeklyHTML += `
      <tr>
        <td><strong>${daysOfWeek[i]}</strong></td>
        <td><ul>${gym}</ul></td>
        <td><ul>${food}</ul></td>
      </tr>
    `;
  }

  weeklyHTML += "</table>";
  document.getElementById("weekly-plans").innerHTML = weeklyHTML;
}

showWeeklyCalendar();
function saveProgress(protein, calories) {
  const today = new Date().toLocaleDateString();
  let progress = JSON.parse(localStorage.getItem("progress")) || [];
  progress.push({ date: today, protein, calories });
  localStorage.setItem("progress", JSON.stringify(progress));

  showProgress();
}

function showProgress() {
  const progress = JSON.parse(localStorage.getItem("progress")) || [];
  const summary = document.getElementById("progress-summary");

  if (progress.length === 0) {
    summary.innerHTML = "<p>No progress recorded yet.</p>";
    return;
  }
  const last = progress[progress.length - 1];
  summary.innerHTML = `
    <p><strong>Last Entry:</strong> ${last.date}</p>
    <p>Protein: ${last.protein} g</p>
    <p>Calories: ${last.calories} kcal</p>
  `;
  const ctx = document.getElementById("progress-chart").getContext("2d");
  const labels = progress.map(p => p.date);
  const proteinData = progress.map(p => p.protein);
  const calorieData = progress.map(p => p.calories);

  new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Protein (g)",
          data: proteinData,
          borderColor: "blue",
          fill: false
        },
        {
          label: "Calories (kcal)",
          data: calorieData,
          borderColor: "red",
          fill: false
        }
      ]
    }
  });
}
let progressData = [];

function calculate() {
  const name = document.getElementById("username").value;
  const weight = parseFloat(document.getElementById("weight").value);
  const goal = document.getElementById("goal").value;
  let protein = 0;
  let calories = 0;

  if (!name || isNaN(weight)) {
    document.getElementById("results").innerHTML =
      "<p style='color:red;'>Please enter your name and weight.</p>";
    return;
  }
  switch (goal) {
    case "maintain":
      protein = weight * 1.6;
      calories = weight * 30;
      break;
    case "lose":
      protein = weight * 2.0;
      calories = weight * 25;
      break;
    case "gain":
      protein = weight * 2.2;
      calories = weight * 35;
      break;
  }
  document.getElementById("results").innerHTML = `
    <h3>Hi ${name} 👋</h3>
    <p>For your goal (<strong>${goal}</strong>):</p>
    <ul>
      <li>Protein: <strong>${protein.toFixed(1)} g/day</strong></li>
      <li>Calories: <strong>${calories.toFixed(0)} kcal/day</strong></li>
    </ul>
  `;

  // Save to progress data
  progressData.push({ name, weight, goal, protein, calories });
  updateProgressReport();
}

function updateProgressReport() {
  const summaryDiv = document.getElementById("progress-summary");
  summaryDiv.innerHTML = "<h3>Users' Progress</h3>";

  progressData.forEach((entry, index) => {
    summaryDiv.innerHTML += `
      <p><strong>${index + 1}. ${entry.name}</strong> (${entry.goal})</p>
      <ul>
        <li>Weight: ${entry.weight} kg</li>
        <li>Protein: ${entry.protein.toFixed(1)} g/day</li>
        <li>Calories: ${entry.calories.toFixed(0)} kcal/day</li>
      </ul>
    `;
  });
}

function resetProgress() {
  progressData = [];
  document.getElementById("progress-summary").innerHTML = "<p>No progress yet.</p>";
}