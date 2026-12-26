import prisma from "../config/prisma.js";
import { errorResponse, isObject, parseId } from "../helpers.js";

export const getAllItems = async (cartIdValue, h) => {
    let cartId = parseId(cartIdValue);
    if (!cartId) return errorResponse(h, "Invalid cart ID", 400);

    const cart = await prisma.cart.findUnique({
        where: { id: cartId },
    });
    if (!cart) return errorResponse(h, "Cart not found", 404);

    return prisma.item.findMany({
        where: { cartId },
        orderBy: { id: "asc" },
    });
};

export const createItem = async (request, h) => {
    let itemInfo = request.payload;
    if (!isObject(itemInfo)) {
        return errorResponse(h, "Provide item details in the request body", 400);
    }

    let cartId = parseId(request.params.cartId);
    if (!cartId) return errorResponse(h, "Provide a valid cart ID", 400);

    if (
        Object.keys(itemInfo).some(
            (field) => !["name", "done", "info"].includes(field),
        )
    )
        return errorResponse(h, "Item contains an unsupported field", 400);

    if (typeof itemInfo.name !== "string" || itemInfo.name.length >= 20)
        return errorResponse(h, "Name must be a string under 20 characters", 400);
    if (itemInfo.done !== undefined && typeof itemInfo.done !== "boolean")
        return errorResponse(h, "Done must be a boolean", 400);
    if (
        itemInfo.info !== undefined &&
        (typeof itemInfo.info !== "string" || itemInfo.info.length >= 100)
    )
        return errorResponse(h, "Info must be a string under 100 characters", 400);

    const cart = await prisma.cart.findUnique({
        where: { id: cartId },
    });
    if (!cart) return errorResponse(h, "Cart not found", 404);

    let data = {
        name: itemInfo.name,
        cartId,
    };
    if (itemInfo.done !== undefined) data.done = itemInfo.done;
    if (itemInfo.info !== undefined) data.info = itemInfo.info;

    const item = await prisma.item.create({ data });
    return h.response(item).code(201);
};

export const updateItem = async (request, h) => {
    let cartId = parseId(request.params.cartId);
    let itemId = parseId(request.params.itemId);
    if (!cartId || !itemId)
        return errorResponse(h, "Invalid cart ID or item ID", 400);

    let updates = request.payload;
    if (!isObject(updates))
        return errorResponse(h, "Provide update details in the request body", 400);

    if (
        Object.keys(updates).some(
            (field) => !["name", "done", "info"].includes(field),
        )
    )
        return errorResponse(h, "Update contains an unsupported field", 400);

    if (
        updates.name === undefined &&
        updates.done === undefined &&
        updates.info === undefined
    )
        return errorResponse(h, "Provide at least one item field to update", 400);
    if (
        updates.name !== undefined &&
        (typeof updates.name !== "string" || updates.name.length >= 20)
    )
        return errorResponse(h, "Name must be a string under 20 characters", 400);
    if (updates.done !== undefined && typeof updates.done !== "boolean")
        return errorResponse(h, "Done must be a boolean", 400);
    if (
        updates.info !== undefined &&
        (typeof updates.info !== "string" || updates.info.length >= 100)
    )
        return errorResponse(h, "Info must be a string under 100 characters", 400);

    const item = await prisma.item.findFirst({
        where: { id: itemId, cartId },
    });
    if (!item) return errorResponse(h, "Item not found in this cart", 404);

    let data = {};
    if (updates.name !== undefined) data.name = updates.name;
    if (updates.done !== undefined) data.done = updates.done;
    if (updates.info !== undefined) data.info = updates.info;

    return prisma.item.update({
        where: { id: itemId },
        data,
    });
};

export const deleteItem = async (cartIdValue, itemIdValue, h) => {
    let cartId = parseId(cartIdValue);
    let itemId = parseId(itemIdValue);
    if (!cartId || !itemId)
        return errorResponse(h, "Invalid cart ID or item ID", 400);

    const item = await prisma.item.findFirst({
        where: { id: itemId, cartId },
    });
    if (!item) return errorResponse(h, "Item not found in this cart", 404);

    return prisma.item.delete({
        where: { id: itemId },
    });
};

export const deleteTickedItems = async (cartIdValue, h) => {
    let cartId = parseId(cartIdValue);
    if (!cartId) return errorResponse(h, "Invalid cart ID", 400);

    const cart = await prisma.cart.findUnique({
        where: { id: cartId },
    });
    if (!cart) return errorResponse(h, "Cart not found", 404);

    const result = await prisma.item.deleteMany({
        where: { cartId, done: true },
    });

    return h.response({ deletedCount: result.count }).code(200);
};
