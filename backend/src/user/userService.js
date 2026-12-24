// TODO: Put password hashing, and login rules here.

import prisma from "../config/prisma.js";

export const getUserById = async (request, h) => {
    //not tested

    var id = request.params.id;

    console.log("id in getUser: ", id);

    var user = await prisma.user.findUnique({
        where: { id: Number(id) },
    });

    console.log("user: ", user);

    if (!user)
        return h
            .response({
                message: "User not found, check ID again",
                statusCode: "404",
            })
            .code(404);

    return user;
};

export const createUser = async (request, h) => {
    const userInfo = request.payload;

    if (!userInfo.email) return { message: "u didnt give an email" };
    if (!userInfo.password) return { message: "u didnt give an password lolz" };

    const user = prisma.user.create({
        data: {
            email: userInfo.email,
            name: userInfo.name,
            password: userInfo.password,
        },
    });

    if (!userInfo) return { message: "no data received" };
    if (!user) return { message: "summat went wrong" };

    return user;
};

//password hashing
