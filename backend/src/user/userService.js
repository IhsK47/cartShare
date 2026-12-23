// TODO: Put password hashing, and login rules here.

import prisma from "../config/prisma.js";


export const getUserById = async (request, h) => { //not tested

    var id = request.params.id

    console.log("id in getUser: ", id);
    

    var user = await prisma.user.findUnique({
        where: {id: Number(id) }
    })

    console.log("user: ", user);
    

    if(!user) return h.response(
        { message: "User not found, check ID again",
        statusCode: "404"
        }).code(404);

    return user;
}


  //needs testing
export const createUser = async (request, h) => {

    var userInfo = request.params


    var user = prisma.user.create( {
        data: {
            email: userInfo.email,
            name: userInfo.userName,
            password: userInfo.password

        }
    } )

    return user;
}

//password hashing
