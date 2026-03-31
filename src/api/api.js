export async function getData() {

    //URL para consumo de apis
    const response = await fetch('https://jsonplaceholder.typicode.com/users');

    //valida que la peticon este correcta
    if(!response.ok){
        throw new Error('Error en la solicitud');
    }

    //convierte la respuesta de response a formato json
    const data = await response.json();

    console.log(data);

    return data;
}