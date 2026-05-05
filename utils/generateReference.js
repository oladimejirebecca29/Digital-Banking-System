const generateReference = () => {
  return "TXN-" + Date.now();
};

module.exports = generateReference;