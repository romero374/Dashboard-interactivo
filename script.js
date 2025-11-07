// Esperar a que el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
  const yearSelect = document.getElementById("year");
  const categorySelect = document.getElementById("category");
  const applyBtn = document.getElementById("applyFilters");

  const months = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

  // Datos simulados
  const dataBase = {
    "2023": {
      ventas: [1200, 1500, 900, 1400, 2000, 2400, 2100, 2500, 1800, 1900, 2200, 2600],
      gastos: [800, 700, 950, 1100, 900, 1300, 1200, 1400, 1000, 1150, 900, 1300],
      beneficios: [400, 800, -50, 300, 1100, 1100, 900, 1100, 800, 750, 1300, 1300],
    },
    "2024": {
      ventas: [1800, 1700, 1600, 2100, 2500, 2900, 3100, 3300, 2700, 2600, 3000, 3200],
      gastos: [900, 1100, 950, 1200, 1300, 1400, 1500, 1550, 1400, 1350, 1450, 1500],
      beneficios: [900, 600, 650, 900, 1200, 1500, 1600, 1750, 1300, 1250, 1550, 1700],
    },
    "2025": {
      ventas: [2000, 2100, 2200, 2300, 2400, 2600, 2800, 2900, 3100, 3000, 3200, 3400],
      gastos: [1000, 1100, 1200, 1300, 1250, 1400, 1500, 1550, 1600, 1550, 1650, 1700],
      beneficios: [1000, 1000, 1000, 1000, 1150, 1200, 1300, 1350, 1500, 1450, 1550, 1700],
    },
  };

  // Función para obtener los datos actuales según filtros
  function getCurrentData() {
    const year = yearSelect.value;
    const category = categorySelect.value;
    return dataBase[year][category];
  }

  // Configuración base de las gráficas
  const barCtx = document.getElementById("barChart").getContext("2d");
  const lineCtx = document.getElementById("lineChart").getContext("2d");
  const pieCtx = document.getElementById("pieChart").getContext("2d");

  let barChart, lineChart, pieChart;

  // Función para crear o actualizar las gráficas
  function renderCharts() {
    const year = yearSelect.value;
    const category = categorySelect.value;
    const data = getCurrentData();

    const color =
      category === "ventas"
        ? "#22c55e"
        : category === "gastos"
        ? "#ef4444"
        : "#3b82f6";

    const label =
      category.charAt(0).toUpperCase() + category.slice(1) + " " + year;

    // Si ya existen, las destruimos antes de recrear
    if (barChart) barChart.destroy();
    if (lineChart) lineChart.destroy();
    if (pieChart) pieChart.destroy();

    // Gráfico de barras
    barChart = new Chart(barCtx, {
      type: "bar",
      data: {
        labels: months,
        datasets: [
          {
            label,
            data,
            backgroundColor: color + "99",
            borderColor: color,
            borderWidth: 1.5,
          },
        ],
      },
      options: {
        responsive: true,
        scales: { y: { beginAtZero: true } },
      },
    });

    // Gráfico de líneas
    lineChart = new Chart(lineCtx, {
      type: "line",
      data: {
        labels: months,
        datasets: [
          {
            label,
            data,
            borderColor: color,
            fill: false,
            tension: 0.3,
            borderWidth: 2,
            pointBackgroundColor: color,
          },
        ],
      },
      options: {
        responsive: true,
        scales: { y: { beginAtZero: true } },
      },
    });

    // Gráfico de pastel
    pieChart = new Chart(pieCtx, {
      type: "pie",
      data: {
        labels: months.slice(0, 6), // primeros 6 meses
        datasets: [
          {
            label,
            data: data.slice(0, 6),
            backgroundColor: [
              "#60a5fa",
              "#34d399",
              "#f87171",
              "#fbbf24",
              "#a78bfa",
              "#fb923c",
            ],
          },
        ],
      },
      options: { responsive: true },
    });
  }

  // Render inicial
  renderCharts();

  // Evento para aplicar filtros
  applyBtn.addEventListener("click", renderCharts);
});
