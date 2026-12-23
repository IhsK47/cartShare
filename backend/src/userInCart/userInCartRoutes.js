// TODO: Register cart membership routes here (for example: join by code).


import { server } from "@hapi/hapi";
import prisma from "../config/prisma.js";
import * as service from "./userInCartService.js"

export const registerUserInCartRoutes = (server) => {

    // server.route({
    //     method: "GET",
    //     path: "/userInCart/user/{id}",
    //     handler: service.getByUser(id)
    // })

    server.route({
        method: "POST",
        path: "/userInCart",
        handler: (request) => service.create(request)
        //should be json with userid, cartid, role if admin
    })



}

