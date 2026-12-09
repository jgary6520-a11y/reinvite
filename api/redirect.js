const links = require("../links.json");

function validHttpsUrl(value) {
    try {
        const url = new URL(value);
        return url.protocol === "https:";
    } catch {
        return false;
    }
}

module.exports = (req, res) => {
    const slug = String(req.query.id || "").trim();

    if (!/^[A-Za-z0-9_-]{1,80}$/.test(slug)) {
        return res.status(400).send("Invalid link identifier.");
    }

    const destination = links[slug];

    if (
        typeof destination !== "string" ||
        !validHttpsUrl(destination)
    ) {
        return res.status(404).send("Destination link not found.");
    }

    res.setHeader("Cache-Control", "no-store");

    return res.redirect(302, destination);
};