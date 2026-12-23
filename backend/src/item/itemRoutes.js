// TODO: Register item HTTP routes here (for example: add, list, and delete items).


export const name = (server, other_params) => {
  server.route({
    method: "GET",
    path: "/health",
    handler: () => {
      return "smth";
    },
  });

}