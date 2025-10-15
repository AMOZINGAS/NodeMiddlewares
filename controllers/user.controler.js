
const users = [];


const getUsers = (req, res) =>{

    res.json(users);

}

const addUsers = (req, res) =>{

    try {

        const {nombre, email}  = req.body;
        if(!nombre || !email){
    
            throw new AppError('Faltan campos obligatorios', 400);
    
        }

        const user = {

            nombre: nombre,
            email: email

        }

        users.push(user);
        res.json(user);

    } catch (error) {

        throw new AppError('Ocurrrio un error interno', 500);
    
    }

}

const deleteUser = (res, req) =>{

    const { index } = req.params;

    if(index >= 0 && index < users.length){

        const deleteUser = users.splice(index, 1);
        res.json(deleteUser);

    }else {

        throw new AppError('Usuario no encontrado', 404);

    }

}

export { getUsers, addUsers, deleteUser };