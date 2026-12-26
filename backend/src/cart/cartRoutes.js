import prisma from "../config/prisma.js";
import * as service from "./cartService.js";

//mapping

export const registerCartRoutes = (server) => {
    server.route({
        method: "GET",
        path: "/carts",
        handler: (request, h) => {
            return service.getAllCarts(request, h);
        },
    });

    server.route({
        //get method
        method: "GET",
        path: "/cart/{id}",
        handler: (request, h) => {
            let cart = service.getCartById(request.params.id, h);
            console.log(cart);
            return cart;
        },
    });

    server.route({
        method: "POST",
        path: "/cart",
        handler: (request, h) => {
            return service.createCart(request, h);
        },
    });

    server.route({
        method: ['PUT', 'PATCH'],
        path: "/cart/{id}",
        handler: (request, h) => {
            //shape/type etc validation here plez
            console.log(request.params, request.payload);
            return service.updateCart(request, h);
        },
    }); 

    server.route({
        method: "DELETE",
        path: "/cart/{id}",
        handler: (request, h) => {
            //shape/type etc validation here plez            
            return service.deleteCart(request.params.id, h);
        },
    }); 
};

