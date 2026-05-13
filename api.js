async function buscarLibrosAPI(texto) {

  try {

    const respuesta = await fetch(
      `https://openlibrary.org/search.json?title=${texto}`
    );

    const data = await respuesta.json();

    return data.docs || [];

  } catch (error) {

    console.log(error);

    return [];
  }
}