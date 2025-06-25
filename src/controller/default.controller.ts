import {Response} from 'express';

export const Default=(req:Request,res:Response)=>{
    res.status(202).send("This is Backend Project for portfolio")
}