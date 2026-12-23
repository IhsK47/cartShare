import prisma from "../config/prisma.js";
import * as service from "./cartService.js"

//mapping

export const registerCartRoutes = (server, count) => {
  
  server.route({
    //get method
    method: "GET",
    path: "/carts",
    handler: (request, h) => {
      return service.getAllCarts
    },
  });

  server.route({
    //get method
    method: "GET",
    path: "/cart/{cartId}",
    handler: (request, h) => {   
      //when changing to actual handler, we can pass JUST id as copilot suggested
      return {
        message:
          "here is the list of carts:" +
          prisma.cart.findUnique({
            where: { id: cartId },
          }),
      };
    },
  });

  // server.route({
  //   method: "POST",
  //   path: "/cart"

  // })
};
