async function getPersonajes() {
  try {
    let nombreAPI = prompt("Hola, ¿Cuál personaje deseas buscar?");
    
    // 1. Buscar el personaje por nombre
    let linkSearch = `https://superheroapi.com/api.php/adb4ac28e3af564328e08017cacfee0c/search/${nombreAPI}`;
    let response = await fetch(linkSearch);
    let data = await response.json();
    
    if (data.response === "success") {
      const personaje = data.results[0]; // el primer resultado
      
      // 2. Usar el id para pedir la biografía
      let linkBio = `https://superheroapi.com/api.php/adb4ac28e3af564328e08017cacfee0c/${personaje.id}/biography`;
      let responseBio = await fetch(linkBio);
      let bioData = await responseBio.json();
            
      // 3. Mostrar información
      alert(`El personaje que buscas es: ${personaje.name} con id: ${personaje.id} y nacio en ${bioData["place-of-birth"]}`);
      console.log("Datos generales:", personaje);
      console.log("Biografía:", bioData);
      
    } else {
      alert("No se encontró el personaje.");
    }
    
  } catch (error) {
    console.log("Error:", error);
  }
}

getPersonajes();
