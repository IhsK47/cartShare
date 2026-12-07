import prisma from "../config/prisma.js";

const count = await prisma.cart.findMany();

export const registerSystemRoutes = (server, carts) => {
  server.route({
    method: "GET",
    path: "/health",
    handler: () => {
      return {
        status: "OK",
        timestamp: new Date().toISOString(),
        message: "cartshare backend is running",
      };
    },
  });

  server.route({
    method: "GET",
    path: "/hello/{name}",
    handler: (request, h) => {
      return {
        status: "OK",
        message: "hello," + request.params.name + count + " well",
      };
    },
  });

  server.route({
    method: "POST",
    path: "/example",
    handler: (request, reply) => {
      // const wtv = request.payload.fieldname
      //map potentially
      //service layer i.e. prisma logic

      return reply
        .response({
          message: "w" + carts,
        })
        .code(201);
    },
  });
};
