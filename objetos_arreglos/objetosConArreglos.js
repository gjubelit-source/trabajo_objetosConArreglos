let colegios = {nombre:"JoseEsebio",dir:"los campos",
    estudiante: [
        {
            Nombre: "Kevin",
            Apellidos: "Garcia",
            Materias: [
                { Nombre: "Matematicas", Notas: [1.0, 4.1, 3.0] } ]},
        {
            Nombre: "Smith",
            Apellidos: "Gomez",
            Materias: [
                { Nombre: "Matematicas", Notas: [2.0, 4.1, 3.0] }]} ]
};

colegios.estudiante.forEach((estu) => {

    estu.Materias.forEach((mater) => {

        let suma = 0; 

        mater.Notas.forEach((nota) => {
            suma += nota;
        });

        let promedio = suma / mater.Notas.length;

        console.log("Estudiante:", estu.Nombre);
        console.log("Promedio:", promedio);
        

    });

});