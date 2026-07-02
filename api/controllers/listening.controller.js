import Listening from "../models/listening.model.js";

export const createListening = async(req,res,next)=>{

    try{
        const listening = await Listening.create(req.body);
        res.status(201).json(listening);
    }
    catch(error){
        next(error);
    }

}