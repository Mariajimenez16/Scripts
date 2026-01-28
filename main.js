
let correos = [
    "juan.alvarezr@upb.edu.co",
    "juan.jaramillog@upb.edu.co",
    "mjuan.her@upb.edu.co",
    "manu@hotmail.com",
    "maria@gmail.com"
]

correosFiltrados = correos.filter(correo => correo.endsWith("@upb.edu.co"))

correosFiltrados.forEach(correo => {
    console.log(correo)  
});
