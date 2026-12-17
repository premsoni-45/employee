import express from 'express';
import { createemployee, deleteemployee, findemployee, updateEmployee } from '../controller/employee.js';



const employeeRouter = express.Router();


employeeRouter.get('/',findemployee);
employeeRouter.post('/',createemployee); 
employeeRouter.delete('/:email',deleteemployee)
employeeRouter.put('/:email', updateEmployee)


export default employeeRouter;
