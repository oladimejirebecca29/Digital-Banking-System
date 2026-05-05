const sendToExternalBank = async (accountNumber, bankCode, amount, senderAccount) => {
  console.log("🚀 Mock external transfer:", {
    accountNumber,
    bankCode,
    amount,
    senderAccount
  });

  // Simulate delay (optional)
  await new Promise(resolve => setTimeout(resolve, 1000));

  return {
    success: true,
    reference: "EXT-" + Date.now()
  };
};

module.exports = {
  sendToExternalBank
};