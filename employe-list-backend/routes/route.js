import {createuser, finduser, deleteuser, updateuser, loginuser} from '../controller/main.js';
import express from 'express';


const router = express.Router();

router.post('/', createuser);
router.get('/',finduser);
router.delete('/:email', deleteuser); 
router.put('/:email',updateuser); 
router.post('/login', loginuser);    


export default router;
