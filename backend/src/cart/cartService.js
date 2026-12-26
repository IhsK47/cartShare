import prisma from "../config/prisma.js";

export const getAllCarts = async () => {
    let carts = await prisma.cart.findMany();
    // returns array of json objects, idk

    return carts;
};

export const getCartById = async (id, h) => {
    id = Number(id);

    console.log("id: ", id);

    let cart = await prisma.cart.findUnique({
        where: { id: Number(id) },
    });

    if (!cart)
        return h
            .response({
                message: "Cart not found, check cart ID given",
                statusCode: "404",
            })
            .code(404);

    return cart;
};

export const createCart = (request, h) => {
    var cartInfo = request.payload;

    const cart = prisma.cart.create({
        data: {
            name: cartInfo.name,
            joinCode: genCode(),
        },
    });

    return cart;
};

export const updateCart = async (request, h) => {
    let id = Number(request.params.id); //this and
    let data = request.payload ?? {}; //this could be done at the route stage

    //should be logic validation here e.g. does id 42 exist?
    //also store users role

    //check id, if not return h with correct {message: , responseCode:} and correct .code()

    //if data is carts name, only admin can update that
    //else:

    const cart = await prisma.cart.update({
        where: { id: Number(id) },
        data: data,
    });

    return cart
};

export const deleteCart = async (id, h) => {
    const deletion = prisma.cart.delete({
        where: { id: Number(id) },
    });

    return deletion;
};

const genCode = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    const bytes = crypto.getRandomValues(new Uint8Array(8));
    let code = "";
    for (let i = 0; i < 8; i++) {
        code += chars[bytes[i] % 36];
    }
    console.log(code);

    return code;
};

// TODO: Add owner-only rename/delete rules here.
