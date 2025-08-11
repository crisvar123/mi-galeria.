
//1) Cambiar la URL de la imagen de fondo del div con id = "image"
//  por el archivo fuente de la imagen de vista previa. 

function upDate(imgminiatura){
    document.getElementById("imagen").style.backgroundImage ="url('" + imgminiatura.src + "')";

/*2) Cambiar el texto del div con id = "image"
por el texto de la imagen de vista_previa. */

    document.getElementById("imagen").textContent = imgminiatura.alt;
	}

/*
1) Actualizar la URL de la imagen de fondo del div con el id = "image"
para que vuelva a la imagen original. Puedes usar el código CSS para ver cuál era la URL original.*/
	function quitar(){

        document.getElementById("imagen").style.backgroundImage ="url('')";

  /*2) Cambiar el texto del div con el id = "image"
para que vuelva a su texto original. Puedes usar el código HTML para ver cuál era el texto original.
*/
        document.getElementBy("imagen").innerHTML = "<i>pase con el cursor por encima de cualquier imagen</i>";
		
	}