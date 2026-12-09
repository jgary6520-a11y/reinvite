const links = require("../links.json");

module.exports = (_req, res) => {
    const entries = Object.entries(links)
        .filter(([id, url]) =>
            /^[A-Za-z0-9_-]{1,80}$/.test(id) &&
            typeof url === "string" &&
            url.startsWith("https://")
        )
        .map(([id, url]) => ({ id, url }));

    res.setHeader(
        "Content-Type",
        "application/json; charset=utf-8"
    );

    res.setHeader("Cache-Control", "no-store");

    return res.status(200).json(entries);
};