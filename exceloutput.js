const shapefile = require("shapefile");
const XLSX = require("xlsx");
const path = require("path");
const fs = require("fs");

// Función para leer shapefile y calcular áreas
async function extraerAreaPorAno(ano) {
  const shpPath = path.join(C:\Users\Estudiantes\Dashboard\Shapefiles, `${ano}.shp`);

  if (!fs.existsSync(shpPath)) {
    console.error(`El archivo para el año ${ano} no existe.`);
    return;
  }

  try {
    const areas = [];
    const source = await shapefile.open(shpPath);

    let result = await source.read();
    while (!result.done) {
      const geometry = result.value.geometry;

      // Solo funciona si es polígono o multipolígono
      if (geometry.type === "Polygon" || geometry.type === "MultiPolygon") {
        const area = calcularArea(geometry.coordinates);
        areas.push({ año: ano, área: area });
      }

      result = await source.read();
    }

    // Guardar en Excel
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(areas);
    XLSX.utils.book_append_sheet(wb, ws, "Áreas");
    XLSX.writeFile(wb, `areas_${ano}.xlsx`);

    console.log(`Archivo Excel generado: areas_${ano}.xlsx`);
  } catch (error) {
    console.error("Error al procesar el shapefile:", error);
  }
}

// Función simple para calcular área de polígono (solo ejemplo, en coordenadas planas)
function calcularArea(coordinates) {
  // Asumimos que coordinates es un array de anillos de polígono: [[ [x,y], [x,y], ... ]]
  let totalArea = 0;

  coordinates.forEach((polygon) => {
    polygon.forEach((ring, index) => {
      let area = 0;
      for (let i = 0; i < ring.length - 1; i++) {
        const [x1, y1] = ring[i];
        const [x2, y2] = ring[i + 1];
        area += x1 * y2 - x2 * y1;
      }
      area = Math.abs(area / 2);
      totalArea += area;
    });
  });

  return totalArea;
}

// Ejemplo de uso
const añoSolicitado = 2020;
extraerAreaPorAno(añoSolicitado);
