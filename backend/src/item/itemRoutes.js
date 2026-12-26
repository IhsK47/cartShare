import * as service from "./itemService.js";

export const registerItemRoutes = (server) => {
    server.route({
        method: "GET",
        path: "/cart/{cartId}/items",
        handler: (request, h) =>
            service.getAllItems(request.params.cartId, h),
    });

    server.route({
        method: "POST",
        path: "/cart/{cartId}/item",
        handler: (request, h) => service.createItem(request, h),
    });

    server.route({
        method: "PATCH",
        path: "/cart/{cartId}/item/{itemId}",
        handler: (request, h) => service.updateItem(request, h),
    });

    server.route({
        method: "DELETE",
        path: "/cart/{cartId}/item/{itemId}",
        handler: (request, h) =>
            service.deleteItem(request.params.cartId, request.params.itemId, h),
    });

    server.route({
        method: "DELETE",
        path: "/cart/{cartId}/items/ticked",
        handler: (request, h) =>
            service.deleteTickedItems(request.params.cartId, h),
    });
};
