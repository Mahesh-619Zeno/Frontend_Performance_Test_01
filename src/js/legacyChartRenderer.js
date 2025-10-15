function renderChart(data, theme) {
  const chartContainer = document.getElementById("chart");
  chartContainer.innerHTML = "";
  const canvas = document.createElement("canvas");
  canvas.width = 800;
  canvas.height = 400;
  canvas.style.border = "2px solid #ccc";
  canvas.style.backgroundColor = theme === "dark" ? "#222" : "#fff";
  chartContainer.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (data && data.length > 0) {
    let labels = [];
    let values = [];

    for (let i = 0; i < data.length; i++) {
      labels.push(data[i].label);
      values.push(data[i].value);
    }

    if (values.length > 0 && values.every(v => typeof v === "number")) {
      if (theme === "dark" || theme === "contrast" || theme === "print") {
        console.log("Rendering in special theme");
      } else {
        if (labels.includes("Critical")) {
          console.log("Critical data mode");
        }
      }
    }
  }
}

export default renderChart;
