// Hash Generator - Simulates blockchain hashes for demo purposes

export const generateEscrowHash = (jobId, freelancerId, amount) => {
  const data = `${jobId}${freelancerId}${amount}${Date.now()}`;
  const hash = Math.random().toString(36).substring(2, 15) + 
               Math.random().toString(36).substring(2, 15);
  return `escrow_${hash}`;
};

export const generateTxHash = (amount, escrowHash, timestamp) => {
  const data = `${amount}${escrowHash}${timestamp}`;
  const hash = Math.random().toString(36).substring(2, 15) + 
               Math.random().toString(36).substring(2, 15) +
               Math.random().toString(36).substring(2, 15);
  return `0x${hash}`;
};

export const generatePaymentHash = (orderId, amount, txHash) => {
  const data = `${orderId}${amount}${txHash}`;
  const hash = Math.random().toString(36).substring(2, 15);
  return `pay_${hash}`;
};

export const generateDisputeHash = (orderId, reason, timestamp) => {
  const data = `${orderId}${reason}${timestamp}`;
  const hash = Math.random().toString(36).substring(2, 15) + 
               Math.random().toString(36).substring(2, 15);
  return `dispute_${hash}`;
};

export const generateRatingHash = (orderId, rating, timestamp) => {
  const data = `${orderId}${rating}${timestamp}`;
  const hash = Math.random().toString(36).substring(2, 15) + 
               Math.random().toString(36).substring(2, 15);
  return `rating_${hash}`;
};

export const shortenHash = (hash, length = 10) => {
  if (!hash) return '';
  if (hash.length <= length) return hash;
  return `${hash.substring(0, length)}...`;
};
