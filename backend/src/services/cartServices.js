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



/*
// export const createCart = await prisma.cart.upsert({
//   data: {
//     name: 'John Doe',
//     email: 'john@gmail.com',
//   },
// });
// console.log(user);

//get 1 cart by id

// delete cart

export const deleteCart = await prisma.cart.delete

*/
