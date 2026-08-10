import mongoose, {Schema} from "mongoose";

const usuarioSchema = new Schema({
    nombre:{
        type: String,
        require: true,
        minLength: 3,
        maxLength: 100,
        trim: true
    },

    email:{
        type: String,
        require: true,
        unique: true,
        trim: true,
        lowercase: true,
        validator: (valor) => {
            return /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(valor);
        },
    },

     password:{
        type: String,
        require: true,
        trim: true,
        validate:{ 
        validator: (valor) => {
            return /^(?=.*\d)(?=.*[\u0021-\u002b\u003c-\u0040])(?=.*[A-Z])(?=.*[a-z])\S{8,50}$/.test(valor);
                    
        },
    },
 },
 rol:{
    type : String,
    require: true,
    enum:["admin", "cliente"],
    default: "cliente"
 },
},
   { 
    timestamps:true
});

