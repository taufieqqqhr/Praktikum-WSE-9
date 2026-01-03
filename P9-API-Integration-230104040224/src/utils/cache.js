const NodeCache = require("node-cache");

const cache = new NodeCache({
  stdTTL: 300, // 5 menit
  checkperiod: 320
});

module.exports = cache;
