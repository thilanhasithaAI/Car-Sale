import mongoose from "mongoose";


const listeningSchema = new mongoose.Schema({
    vehicle_Information:[{
        vehicle_name:{
            type:String,
            required:true
        },
        brand:{
            type:String,
            required:true
        },
        model:{
            type:String,
            required:true
        },
        manufacturing_year:{
            type:Number,
            required:true
        },
        transmission_type:{
            type:String,
            required:true
        },
        fuel_type:{
            type:String,
            required:true
        },
        images:{
            type:Array,
            required:true
        }

  }],

  Passenger_Information:[{

    seating_capacity:{
        type:Number,
        required:true
    },

    luggage_capacity:{
        type:Number,
        required:true
    },

    air_conditioning:{
        type:Boolean,
        required:true
    },

    bottle_cooler:{
        type:Boolean,
        required:true
    },



}],




});

const Listening = mongoose.model('Listening', listeningSchema);

export default Listening;