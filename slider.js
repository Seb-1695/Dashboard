// Obtener el slider y el span que mostrará el año
    const slider = document.getElementById("yearSlider");
    const yearValue = document.getElementById("yearValue");

    // Variable resultado que siempre tiene el año actual del slider
    let resultado = slider.value;

    // Mostrar el valor inicial
    yearValue.textContent = resultado;

    // Escuchar cambios en el slider
    slider.addEventListener("input", () => {
      // Actualizar resultado
      resultado = slider.value;

      // Actualizar el span para que el usuario vea el año
      yearValue.textContent = resultado;

      // Para depuración, podemos mostrarlo en consola
      console.log("Año seleccionado:", resultado);
    });

