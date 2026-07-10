const chartText = "#8da3bd";
const gridColor = "rgba(141, 163, 189, 0.12)";

Chart.defaults.color = chartText;
Chart.defaults.font.family = "Inter";

const attackTrendChart = new Chart(
  document.getElementById("attackTrendChart"),
  {
    type: "line",
    data: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      datasets: [
        {
          label: "Detected Attacks",
          data: [910, 1160, 1040, 1325, 1210, 1490, 1380],
          borderColor: "#36d1ff",
          backgroundColor: "rgba(54, 209, 255, 0.12)",
          fill: true,
          tension: 0.35,
          pointRadius: 4,
          pointHoverRadius: 7
        },
        {
          label: "Blocked Attacks",
          data: [820, 1030, 950, 1180, 1090, 1330, 1265],
          borderColor: "#35d07f",
          backgroundColor: "rgba(53, 208, 127, 0.05)",
          fill: false,
          tension: 0.35,
          pointRadius: 3
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: "index",
        intersect: false
      },
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            usePointStyle: true,
            padding: 20
          }
        }
      },
      scales: {
        x: {
          grid: { color: gridColor }
        },
        y: {
          beginAtZero: true,
          grid: { color: gridColor }
        }
      }
    }
  }
);

const attackTypeChart = new Chart(
  document.getElementById("attackTypeChart"),
  {
    type: "doughnut",
    data: {
      labels: ["Malware", "Phishing", "Ransomware", "DDoS", "Insider Threat"],
      datasets: [
        {
          data: [31, 28, 16, 15, 10],
          backgroundColor: [
            "#36d1ff",
            "#3b82f6",
            "#ff4d6d",
            "#ff9f43",
            "#35d07f"
          ],
          borderWidth: 0,
          hoverOffset: 10
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "66%",
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            usePointStyle: true,
            padding: 16,
            boxWidth: 10
          }
        }
      }
    }
  }
);

const industryChart = new Chart(
  document.getElementById("industryChart"),
  {
    type: "bar",
    data: {
      labels: ["Healthcare", "Banking", "Government", "Education", "Retail"],
      datasets: [
        {
          label: "Threat Incidents",
          data: [86, 74, 68, 57, 49],
          backgroundColor: [
            "rgba(54, 209, 255, 0.75)",
            "rgba(59, 130, 246, 0.75)",
            "rgba(255, 77, 109, 0.75)",
            "rgba(255, 159, 67, 0.75)",
            "rgba(53, 208, 127, 0.75)"
          ],
          borderRadius: 8
        }
      ]
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: {
          beginAtZero: true,
          grid: { color: gridColor }
        },
        y: {
          grid: { display: false }
        }
      }
    }
  }
);

const currentDate = document.getElementById("currentDate");
currentDate.textContent = new Date().toLocaleDateString("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric"
});

const refreshBtn = document.getElementById("refreshBtn");
refreshBtn.addEventListener("click", () => {
  const randomThreats = Math.floor(1400 + Math.random() * 250);
  const randomCritical = Math.floor(12 + Math.random() * 12);
  const randomCountries = Math.floor(38 + Math.random() * 10);
  const randomDevices = Math.floor(53000 + Math.random() * 1600);

  document.getElementById("threatCount").textContent = randomThreats.toLocaleString();
  document.getElementById("criticalCount").textContent = randomCritical;
  document.getElementById("countryCount").textContent = randomCountries;
  document.getElementById("deviceCount").textContent = randomDevices.toLocaleString();

  attackTrendChart.data.datasets[0].data = attackTrendChart.data.datasets[0].data.map(
    value => Math.max(700, value + Math.floor(Math.random() * 180 - 90))
  );
  attackTrendChart.data.datasets[1].data = attackTrendChart.data.datasets[1].data.map(
    value => Math.max(650, value + Math.floor(Math.random() * 150 - 75))
  );
  attackTrendChart.update();

  refreshBtn.textContent = "Data Refreshed";
  setTimeout(() => {
    refreshBtn.textContent = "Refresh Data";
  }, 1200);
});
