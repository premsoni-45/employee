import employee from "../model/employee.js";

const findemployee = async (req,res)=>{
    try{
        const employees = await employee.find();
        res.status(200).json({message:"employees found sucessfully",employees})
    }
    catch(error){
        res.status(500).json({message:"Internal server error", error: error.message});
    }
}

const createemployee = async (req,res)=>{
    try{
        const {  name,
                email,
                number,
                age,
                position,
                department,
                salary,
address} = req.body;
        const newemployee = new employee({name, email, number, age, position, department, salary, address});
        await newemployee.save();
        res.status(201).json({message:"employee created successfully", employee: newemployee});
    }
    catch(error){
        res.status(500).json({message:"Internal server error", error: error.message});
    }
}



    const deleteemployee = async (req,res)=>{
        try{
            const deletedEmployee = await employee.findOneAndDelete({email:req.params.email});
            if(!deletedEmployee){
                return res.status(404).json({message:"employee not found"});
            }
            const exsistinguser = await emplopyee.findOne(email,number);
            if(exsistinguser){
                return res.status(201).json({message:'user already exsist in data'})
            }
            res.status(200).json({message:"employee deleted succesfully",employee:deletedEmployee})
    
    }

        catch(error){
            res.status(500).json({message:"Internal server error", error: error.message})
        }
    }

    const updateEmployee = async (req,res)=>{
        try{
            const updateemployee = {...req.body};
            const updatedata = await employee.findOneAndUpdate({email:req.params.email},updateemployee,{new:true});
            if(!updatedata){
                return res.status(404).json({message:'employee not found in list'});
            }
            res.status(200).json({message:"employee update sucessfully",employee:updatedata});
        }
        catch(error){
            res.status(500).json({message:"Internal server error", error: error.message});
        }
    }


export {findemployee, createemployee, deleteemployee, updateEmployee};