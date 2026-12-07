import prisma from "./config/prisma.js";

export const getHealth = () => {
  return {
    status: "OK",
    timestamp: new Date().toISOString(),
    message: "cartshare backend is running",
  };
}

const count = await prisma.cart.findMany();

export const getName = (request, h) => {
    return {
          status: "OK",
          message: "hello," + request.params.name + count + " well",
        };
}


export const getCarts = () => {
    
}
