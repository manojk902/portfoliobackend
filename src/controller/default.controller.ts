import {Response} from 'express';

export const Default=(res:Response)=>{
    res.status(202).send("This is Backend Project for portfolio")
}