import prisma from "../config/prisma.js";

export const registerCartRoutes = (server, count) => {
  server.route({
    //get method
    method: "GET",
    path: "/carts",
    handler: (request, h) => {
      return {
        message: "here is the list of carts:" + count,
      };
    },
  });

  server.route({
    //get method
    method: "GET",
    path: "/cart/{cartId}",
    handler: (request, h) => {
      return {
        message:
          "here is the list of carts:" +
          prisma.cart.findUnique({
            where: { id: cartId },
          }),
      };
    },
  });
};
