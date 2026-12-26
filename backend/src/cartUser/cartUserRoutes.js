// TODO: Register cart membership routes here (for example: join by code).

import * as service from "./cartUserService.js";

export const registerCartUserRoutes = (server) => {
  server.route({
    method: "POST",
    path: "/cartUser",
    handler: (request) => service.createCartUser(request),
  });


  

};

