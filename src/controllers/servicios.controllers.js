import Servicio from "../models/servicio.js"
export const prueba = (req, res)=>{
    const vehiculos =  ["🏎️", "🚕", "🚗"]

    res.json({
        mensaje: "Bienvenidos a nuestro backend", vehiculos
    })
}

export const crearServicio = async (req, res)=>{
    try{
        //Luego agregamos la validacion
        const servicioNuevo = new Servicio(req.body)
        await servicioNuevo.save()
        //ahora debo agregar de alta el servicio en la bd
        return res.status(201).json({mensaje:"El servicio fue creado correctamente"})
    }catch(error){
        console.error(error)
        return res.status(500).json({mensaje:"Ocurrio un error al intentar crear un servicio"})
    }
}

export const listarServicio = async (req, res)=>{
    try{
       const servicios = await Servicio.find()
       res.status(200).json(servicios)
    }catch(error){
        console.error(error)
        return res.status(500).json({mensaje:"Ocurrio un error al intentar crear un servicio"})
    }
     }