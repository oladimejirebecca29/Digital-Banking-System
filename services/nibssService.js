const validateBvn = async (bvn) => {
  // fake/mock validation logic (for school project)
  if (!bvn) return false;

  // simulate NIBSS check
  return {
    bvn,
    status: "valid",
    verified: true
  };
};

const validateNin = async (nin) => {
  if (!nin) return false;

  return {
    nin,
    status: "valid",
    verified: true
  };
};

module.exports = {
  validateBvn,
  validateNin
};