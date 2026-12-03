import * as handler from "../handlers.js"

export const healthCheck = (server) => {
  server.route({
    method: "GET",
    path: "/health",
    handler: handler.getHealth,
  });
}

export const name = (server) => {
  server.route(
    //example
    {
      //get method
      method: "GET",
      path: "/hello/{name}",
      handler: (request, h) => handler.getName(request, h)
      
    },
  );

  }

//get all carts
  
//get 1 cart by id


