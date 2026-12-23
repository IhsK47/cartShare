import prisma from "../config/prisma.js";

export const getAllCarts = async () => {
    var carts = await prisma.cart.findMany()
    // returns a an array of json objects

    return carts;
}

export const getCartById = async (id) => { //not tested
    var carts = await prisma.cart.findUnique({
        data: {id: id}
    })

    return cart;
}

const genCode = () => {
    //alphanumerical 8 digit or that hex shi
}

// TODO: Add cart creation and unique joinCode generation here.
// TODO: Add owner-only rename/delete rules here.
