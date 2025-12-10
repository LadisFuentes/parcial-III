const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let estudiantes = [];
function menu() {
    console.log("\n--- SISTEMA DE GESTIÓN DE ESTUDIANTES ---");
    console.log("1. Registrar estudiante");
    console.log("2. Buscar estudiante por nombre");
    console.log("3. Listado general");
    console.log("4. Salir");
    rl.question("Seleccione una opción: ", opcion => {
        switch(opcion) {
            case "1":
                registrarEstudiante();
                break;
            case "2":
                buscarEstudiante();
                break;
            case "3":
                listarEstudiantes();
                break;
            case "4":
                console.log("Saliendo...");
                rl.close();
                break;
            default:
                console.log("Opción no válida.");
                menu();
        }
    });
}

function registrarEstudiante() {
    rl.question("Nombre del estudiante: ", nombre => {
        rl.question("Edad: ", edad => {
            rl.question("Notas separadas por coma (ej: 8,9,10): ", notasInput => {
                let notas = notasInput.split(",").map(Number);
                let promedio = calcularPromedio(notas);
                let estado = promedio >= 6 ? "Aprobado" : "Reprobado";

                estudiantes.push({
                    nombre,
                    edad: Number(edad),
                    notas,
                    promedio,
                    estado
                });

                console.log(`Estudiante registrado con éxito. Promedio: ${promedio} - ${estado}`);
                menu();
            });
        });
    });
}

function buscarEstudiante() {
    rl.question("Ingrese el nombre a buscar: ", nombre => {
        let encontrado = estudiantes.find(e => e.nombre.toLowerCase() === nombre.toLowerCase());
        if (encontrado) {
            console.log("\n--- ESTUDIANTE ENCONTRADO ---");
            console.log(encontrado);
        } else {
            console.log("No se encontró el estudiante.");
        }
        menu();
    });
}

function listarEstudiantes() {
    console.log("\n--- LISTADO GENERAL ---");
    if (estudiantes.length === 0) {
        console.log("No hay estudiantes registrados.");
    } else {
        estudiantes.forEach(e => {
            console.log(`Nombre: ${e.nombre}, Edad: ${e.edad}, Promedio: ${e.promedio}, Estado: ${e.estado}`);
        });
    }
    menu();
}

function calcularPromedio(notas) {
    let suma = 0;
    for (let n of notas) {
        suma += n;
    }
    return (suma / notas.length).toFixed(2);
}

menu();
