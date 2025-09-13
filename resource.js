let totalBiogas = 0;
let biogasTarget = 0;
let greywaterTotal = 0;

function updateBiogas() {
  const input = document.getElementById("biogasInput").value;
  if (!input) return;
  totalBiogas += parseFloat(input);

 
  const kWh = totalBiogas * 2; 
  const cookingHours = totalBiogas * 1.5;
  const co2 = totalBiogas * 2.2;
  const lpg = (totalBiogas / 14).toFixed(1);
  const money = totalBiogas * 50; 
  const streetlightHours = totalBiogas * 5;

  const table = document.getElementById("biogasTable");
  table.rows[1].cells[1].innerText = totalBiogas + " m³";
  table.rows[2].cells[1].innerText = kWh + " kWh";
  table.rows[3].cells[1].innerText = cookingHours + " hrs";
  table.rows[4].cells[1].innerText = co2 + " kg";
  table.rows[5].cells[1].innerText = lpg;
  table.rows[6].cells[1].innerText = "₹" + money;
  table.rows[7].cells[1].innerText = streetlightHours + " hrs";
  table.rows[8].cells[1].innerText = Math.floor(streetlightHours / 10);
  table.rows[9].cells[1].innerText = Math.floor(streetlightHours / 100);

  updateBiogasChart();
  updateProgress();
}

function setTarget() {
  const input = document.getElementById("targetInput").value;
  biogasTarget = parseFloat(input);
  updateProgress();
}

function updateProgress() {
  if (biogasTarget > 0) {
    const percent = Math.min(100, (totalBiogas / biogasTarget) * 100);
    const fill = document.getElementById("progressFill");
    fill.style.width = percent + "%";
    fill.innerText = Math.round(percent) + "%";
  }
}

function updateBiogasChart() {
  if (!window.biogasChart) {
    const ctx = document.getElementById("biogasChart").getContext("2d");
    window.biogasChart = new Chart(ctx, {
      type: "line",
      data: {
        labels: [],
        datasets: [{
          label: "Biogas Production (m³)",
          data: [],
          borderColor: "#10b981",
          backgroundColor: "rgba(16, 185, 129, 0.2)"
        }]
      }
    });
  }
  const chart = window.biogasChart;
  const now = new Date().toLocaleTimeString();
  chart.data.labels.push(now);
  chart.data.datasets[0].data.push(totalBiogas);
  chart.update();
}

function updateGreywater() {
  const input = document.getElementById("greywaterInput").value;
  if (!input) return;
  greywaterTotal += parseFloat(input);
  document.getElementById("greywaterOutput").innerText =
    "Total Greywater: " + greywaterTotal + " L";
}


let generated = 120; // kWh
let used = 80;
let grid = generated - used;


document.getElementById("generated").innerText = generated;
document.getElementById("used").innerText = used;
document.getElementById("grid").innerText = grid;


const ctx = document.getElementById("solarChart").getContext("2d");
new Chart(ctx, {
    type: "doughnut",
    data: {
        labels: ["Used", "Sent to Grid"],
        datasets: [{
            data: [used, grid],
            backgroundColor: ["#f59e0b", "#10b981"]
        }]
    },
    options: { responsive: true, plugins: { legend: { position: "bottom" } } }
});
function calculate() {
  const N = parseFloat(document.getElementById("houses").value);
  const G = parseFloat(document.getElementById("greywater").value);
  const S = parseFloat(document.getElementById("supply").value);
  const D = parseFloat(document.getElementById("days").value);
  const eta = parseFloat(document.getElementById("efficiency").value) / 100;
  const H = parseFloat(document.getElementById("hours").value);
  const sf = parseFloat(document.getElementById("sf").value);

  if (N <= 0 || G < 0 || S < 0 || D <= 0 || eta <= 0 || H <= 0) {
    alert("⚠️ Please enter valid input values!");
    return;
  }

  const collected = N * G; 
  const usable = collected * eta;
  const totalSupply = N * S;  
  const reservoir = (N * S * D) / eta * sf; 
  const pumpFlow = totalSupply / (H * 60); 
  const perHouseFlow = S / (H * 60); 

  
  const energyFromCollected_kWh = (collected / 1000) * 6;
  const streetLights = Math.floor(energyFromCollected_kWh / 0.6); 

 
  document.getElementById("collected").textContent = collected.toFixed(0) + " L/day";
  document.getElementById("usable").textContent = usable.toFixed(0) + " L/day";
  document.getElementById("reservoir").textContent = Math.ceil(reservoir) + " L";
  document.getElementById("totalSupply").textContent = totalSupply.toFixed(0) + " L/day";
  document.getElementById("pumpFlow").textContent = pumpFlow.toFixed(2) + " L/min";
  document.getElementById("perHouseFlow").textContent = perHouseFlow.toFixed(3) + " L/min";
  document.getElementById("streetLights").textContent = streetLights + " lamps/night";

  document.getElementById("results").style.display = "block";
}

function resetForm() {
  document.getElementById("houses").value = 10;
  document.getElementById("greywater").value = 100;
  document.getElementById("supply").value = 80;
  document.getElementById("days").value = 2;
  document.getElementById("efficiency").value = 90;
  document.getElementById("hours").value = 4;
  document.getElementById("sf").value = 1.15;
  document.getElementById("results").style.display = "none";
}

function calculateSolar() {
  const panels = parseFloat(document.getElementById("panels").value);
  const panelRating = parseFloat(document.getElementById("panelRating").value);
  const sunlight = parseFloat(document.getElementById("sunlight").value);
  const consumption = parseFloat(document.getElementById("consumption").value);
  const price = parseFloat(document.getElementById("price").value);

  if (panels <= 0 || panelRating <= 0 || sunlight <= 0 || consumption < 0 || price < 0) {
    alert("⚠️ Please enter valid values!");
    return;
  }


  const generated = panels * panelRating * sunlight;
  
  const surplus = Math.max(generated - consumption, 0); 

  const revenue = surplus * price; 


  document.getElementById("generated").textContent = generated.toFixed(2) + " kWh/day";
  document.getElementById("consumed").textContent = consumption.toFixed(2) + " kWh/day";
  document.getElementById("surplus").textContent = surplus.toFixed(2) + " kWh/day";
  document.getElementById("revenue").textContent = "₹ " + revenue.toFixed(2) + " /day";

  document.getElementById("results").style.display = "block";
}

function resetForm() {
  document.getElementById("panels").value = 10;
  document.getElementById("panelRating").value = 0.4;
  document.getElementById("sunlight").value = 5;
  document.getElementById("consumption").value = 12;
  document.getElementById("price").value = 6;
  document.getElementById("results").style.display = "none";
}
