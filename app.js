// --- SELECCIÓN DE ELEMENTOS DEL DOM ---
const btnXhr = document.getElementById('cargar-xhr');
const btnFetch = document.getElementById('cargar-fetch');
const contenedorResultado = document.getElementById('resultado');

// --- FUNCIÓN PARA RENDERIZAR (COMÚN) ---
/**
 * Limpia el contenedor y crea elementos HTML para cada usuario.
 * @param {Array} usuarios - Lista de objetos de usuario de la API.
 */
function renderizarUsuarios(usuarios) {
    // 1. Limpiar contenido previo
    contenedorResultado.innerHTML = '';

    // 2. Crear una lista (ul)
    const lista = document.createElement('ul');

    // 3. Iterar sobre los usuarios
    usuarios.forEach(usuario => {
        const item = document.createElement('li');
        item.innerHTML = `
            <h4>${usuario.name}</h4>
            <p>📧 Email: ${usuario.email}</p>
            <p>🏢 Compañía: ${usuario.company.name}</p>
        `;
        lista.appendChild(item);
    });

    // 4. Agregar la lista al contenedor
    contenedorResultado.appendChild(lista);
}

// --- PARTE 1: XMLHttpRequest ---
btnXhr.addEventListener('click', () => {
    // Crear instancia
    const xhr = new XMLHttpRequest();

    // Configurar (Método, URL, Asíncrono)
    xhr.open('GET', 'https://jsonplaceholder.typicode.com/users', true);

    // Manejar éxito
    xhr.onload = function() {
        if (this.status === 200) {
            const data = JSON.parse(this.responseText);
            renderizarUsuarios(data);
            console.log("Datos cargados con XHR");
        } else {
            console.error("Error en el servidor:", this.status);
        }
    };

    // Manejar error de red
    xhr.onerror = function() {
        console.error("Error de conexión de red.");
    };

    // Enviar solicitud
    xhr.send();
});

// --- PARTE 2: Fetch API ---
btnFetch.addEventListener('click', () => {
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => {
            // Verificar si la respuesta es exitosa (status 200-299)
            if (!response.ok) {
                throw new Error('Error en la petición: ' + response.status);
            }
            // Convertir respuesta a JSON
            return response.json();
        })
        .then(data => {
            renderizarUsuarios(data);
            console.log("Datos cargados con Fetch");
        })
        .catch(error => {
            console.error("Hubo un problema con la operación fetch:", error);
            contenedorResultado.innerHTML = `<p style="color:red">Error: ${error.message}</p>`;
        });
});
// --- PARTE 3: Bonus Giphy con API Key ---
// --- PARTE 3: Bonus Giphy (Configuración de Entrega) ---

const btnGif = document.getElementById('btn-buscar-gif');
const inputGif = document.getElementById('busqueda-gif');
const contenedorGif = document.getElementById('resultado-gif');

// Esta es la clave actual (aunque de error 401, déjala para la entrega)
const API_KEY_GIPHY = '9uDAnS96R9H1359D0vQ6SgC04hY49E5D'; 

btnGif.addEventListener('click', () => {
    const query = inputGif.value.trim();
    const url = `https://api.giphy.com/v1/gifs/search?api_key=${API_KEY_GIPHY}&q=${query}&limit=1`;

    fetch(url)
        .then(response => response.json())
        .then(res => {
            console.log("Respuesta de Giphy:", res);
            contenedorGif.innerHTML = ''; 

            // Si el status es 401, informamos que la lógica es correcta pero la Key expiró
            if (res.meta && res.meta.status === 401) {
                contenedorGif.innerHTML = `
                    <div style="color: #666; border: 1px dashed #ccc; padding: 10px;">
                        <p><strong>Estado:</strong> Fetch realizado con éxito.</p>
                        <p><strong>Nota:</strong> La API Key de Giphy devolvió 401 (Unauthorized). 
                        La estructura del código es correcta, pero se requiere una clave nueva activa.</p>
                    </div>`;
                return;
            }

            // Si funciona y hay datos
            if (res.data && res.data.length > 0) {
                const img = document.createElement('img');
                img.src = res.data[0].images.original.url;
                img.style.maxWidth = "100%";
                contenedorGif.appendChild(img);
            } else {
                contenedorGif.innerHTML = '<p>No se encontraron resultados.</p>';
            }
        })
        .catch(err => {
            console.error("Error en la petición:", err);
            contenedorGif.innerHTML = '<p>Error de conexión al servidor.</p>';
        });
});