import Hapi from "@hapi/hapi";
import prisma from "./config/prisma.js";
import { registerCartRoutes } from "./cart/cartRoutes.js";
import { registerSystemRoutes } from "./system/systemRoutes.js";
import { registerUserRoutes } from "./user/userRoutes.js"; 
import { registerCartUserRoutes } from "./cartUser/cartUserRoutes.js";

const init = async () => {
  const server = Hapi.server({
    port: 3000,
    host: "localhost", //probably gonna changed to be www.cartshare.com
  }); 

  let x = await prisma.cartUser.updateMany({ where: { role: 'USER' }, data: { role: 'MEMBER' } })

  registerSystemRoutes(server);
  registerCartRoutes(server);
  registerUserRoutes(server)
  registerCartUserRoutes(server)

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
