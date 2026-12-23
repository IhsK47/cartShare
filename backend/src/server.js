import Hapi from "@hapi/hapi";
import prisma from "./config/prisma.js";
import { registerCartRoutes } from "./cart/cartRoutes.js";
import { registerSystemRoutes } from "./system/systemRoutes.js";
import { registerUserRoutes } from "./user/userRoutes.js"; 
import { registerUserInCartRoutes } from "./userInCart/userInCartRoutes.js";

const init = async () => {
  const server = Hapi.server({
    port: 3000,
    host: "localhost", //probably gonna changed to be www.cartshare.com
  });

  const count = await prisma.cart.findMany();
  console.log("count: ", count);

  registerSystemRoutes(server, count);
  registerCartRoutes(server);
  registerUserRoutes(server)
  registerUserInCartRoutes(server)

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
