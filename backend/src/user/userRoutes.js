// TODO: Register user HTTP routes here (for example: sign up and sign in).

import * as service from "./userService.js"

export const registerUserRoutes = (server) => {

    server.route({
        method: "GET",
        path: "/user/{id}",
        handler: (request, h) => {
            return service.getUserById(request, h)
        }
    })

    server.route({
        method: "POST",
        path: "/user",
        handler: (request, h) => {
            return service.createUser(request, h)
        }

        //could be passing with email, name, pass
    })
}

//setters for all three

//delete user