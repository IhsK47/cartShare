import Hapi from "@hapi/hapi";
import prisma from "./config/prisma.js";
import * as routes from "./routes/registerRoutes.js";

//controller layer

const init = async () => {
  const server = Hapi.server({
    port: 3000,
    host: "localhost", //probably gonna changed to be www.cartshare.com
  });

  const count = await prisma.cart.findMany();
  console.log("count: ", count);

  // console.log("made or wha?", {personal, item1} )


  routes.healthCheck(server)
  routes.name(server)

  

  await server.route({
    //get method
    method: "GET",
    path: "/carts",
    handler: (request, h) => {
      return {
        message: "here is the list of carts:" + count,
      };
    },
  });

  await server.route({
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

  await server.route({
    method: "POST",
    path: "/example",
    handler: (request, reply) => {
      // const wtv = request.payload.fieldname
      //map potentially
      //service layer i.e. prisma logic

      return reply
        .response({
          message: "w" + count,
        })
        .code(201);
    },
  });

  await prisma.$connect();
  await server.start(); //wakeup hapi.js and get
  console.log("Server running on %s", server.info.uri);
};

process.on("unhandledRejection", (err) => {
  console.log(err);
  process.exit(1);
});

init()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
