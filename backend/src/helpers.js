export const parseId = (value) => {
    if (typeof value !== "number" && typeof value !== "string") {
        return null;
    }

    if (typeof value === "string" && !/^\d+$/.test(value.trim())) {
        return null;
    }

    const id = Number(value);
    if (!Number.isSafeInteger(id) || id < 1) {
        return null;
    }

    return id;
};

export const isObject = (value) =>
    value !== null && typeof value === "object" && !Array.isArray(value);

export const errorResponse = (h, message, statusCode) => {
    return h
        .response({ message, statusCode: String(statusCode) })
        .code(statusCode);
};
