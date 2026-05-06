const express = require("express");
const dns = require("dns").promises;

const app = express();

app.get("/dns/:domain", async (req, res) => {

    const domain = req.params.domain;

    if (!domain.includes(".")) {
    return res.json({
        error: "enter valid domain"
    });
}

    let records = {
        A: [],
        MX: [],
        TXT: [],
        NS: []
    };

    try {
        records.A = await dns.resolve4(domain);
    } catch (err) {}

    try {
        records.MX = await dns.resolveMx(domain);
    } catch (err) {}

    try {
        records.TXT = await dns.resolveTxt(domain);
    } catch (err) {}

    try {
        records.NS = await dns.resolveNs(domain);
    } catch (err) {}

    res.json({
        domain: domain,
        records: records
    });

});

app.listen(3000, () => {
    console.log("server started");
});