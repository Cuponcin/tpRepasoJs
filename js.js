
function cambiarImagen() {
    const habitantes = document.getElementById('habitantes').value;
    const imgElement = document.getElementById('img-habitantes');

    imgElement.style.display = 'block';


    if (habitantes == "1") {
        imgElement.src = "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"; 
        imgElement.alt = "Una persona";
    } else if (habitantes == "2") {
        imgElement.src = "https://cdn-icons-png.flaticon.com/512/2922/2922510.png"; 
        imgElement.alt = "Dos personas";
    } else {
        imgElement.src = "https://cdn-icons-png.flaticon.com/512/2922/2922567.png"; 
        imgElement.alt = "Familia";
    }
}


window.onload = function() {
    const inputMonto = document.getElementById('monto');
    const selectTipo = document.getElementById('tipoVivienda');
    
   
    inputMonto.addEventListener('change', verificarCountry);
    selectTipo.addEventListener('change', verificarCountry);
};

function verificarCountry() {
    const monto = parseFloat(document.getElementById('monto').value);
    const tipo = document.getElementById('tipoVivienda').value;
    const areaCountry = document.getElementById('area-country');

   
    if (monto > 10000000 && tipo === 'casa') {
        areaCountry.style.display = 'block';
    } else {
        areaCountry.style.display = 'none'; 
        document.getElementById('check-country').checked = false; 
    }
}


function verificarColorBoton() {
    const habitantes = parseInt(document.getElementById('habitantes').value);
    const boton = document.getElementById('btn-calcular');

    if (habitantes >= 3) { 
        boton.classList.add('borde-rojo');
    } else {
        boton.classList.remove('borde-rojo');
    }
}


function calcularPrestamo() {
    
    const montoInput = document.getElementById('monto');
    const monto = parseFloat(montoInput.value);

    if (isNaN(monto) || monto < 1200000 || monto > 22000000) {
        alert("El monto solicitado debe estar entre 1.200.000 y 22.000.000");
        return; 
    }

    
    const tipo = document.getElementById('tipoVivienda').value;
    const habitantes = parseInt(document.getElementById('habitantes').value);
    const cuotas = parseInt(document.getElementById('cuotas').value);
    const esCountry = document.getElementById('check-country').checked;

    let montoFinal = monto;
    let mensajesExtras = []; 


    if (esCountry) {
        const incremento = monto * 0.14;
        montoFinal += incremento;
        mensajesExtras.push(`Recargo por Country (14%): $${incremento.toLocaleString()}`);
    }


    if (tipo === 'casa' && habitantes >= 4) {
        const incremento = monto * 0.07;
        montoFinal += incremento;
        mensajesExtras.push(`Recargo por gran familia en Casa (7%): $${incremento.toLocaleString()}`);
    }

  
    const valorCuota = montoFinal / cuotas;


    const divResultado = document.getElementById('resultado');
    const divExtras = document.getElementById('extras');

    divResultado.style.display = 'block';
    divResultado.innerHTML = `<h3>Resultado:</h3>
                              <p>Monto Total a financiar (con recargos): <strong>$${montoFinal.toLocaleString()}</strong></p>
                              <p>Valor de cada cuota (${cuotas} meses): <strong>$${valorCuota.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</strong></p>`;


    if (mensajesExtras.length > 0) {
        divExtras.style.display = 'block';
        
        divExtras.innerHTML = "<strong>Detalles de recargos aplicados:</strong><br>" + mensajesExtras.join("<br>");
    } else {
        divExtras.style.display = 'none';
    }
}