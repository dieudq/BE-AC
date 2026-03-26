// Fee Calculator - Calculate fees based on tier

const FEE_STRUCTURE = {
  STANDARD: {
    clientFeePercentage: 5,
    freelancerCommissionPercentage: 20,
  },
  PREMIUM: {
    clientFeePercentage: 5,
    freelancerCommissionPercentage: 15,
  },
  DELUXE: {
    clientFeePercentage: 5,
    freelancerCommissionPercentage: 10,
  },
};

export const calculateFees = (basePrice, tier = 'STANDARD') => {
  const structure = FEE_STRUCTURE[tier] || FEE_STRUCTURE.STANDARD;
  
  const clientFee = (basePrice * structure.clientFeePercentage) / 100;
  const freelancerFee = (basePrice * structure.freelancerCommissionPercentage) / 100;
  
  const clientPays = basePrice + clientFee;
  const freelancerEarnings = basePrice - freelancerFee;
  const platformFee = clientFee + freelancerFee;
  
  return {
    basePrice: basePrice,
    clientFee: Math.round(clientFee * 100) / 100,
    freelancerFee: Math.round(freelancerFee * 100) / 100,
    clientPays: Math.round(clientPays * 100) / 100,
    freelancerGets: Math.round(freelancerEarnings * 100) / 100,
    freelancerEarnings: Math.round(freelancerEarnings * 100) / 100,
    platformRevenue: Math.round(platformFee * 100) / 100,
    platformFee: Math.round(platformFee * 100) / 100,
    platformFeePercent: structure.clientFeePercentage + structure.freelancerCommissionPercentage,
    feePercentage: {
      client: structure.clientFeePercentage,
      freelancer: structure.freelancerCommissionPercentage,
    },
  };
};

export const calculateDisputeRefund = (amount, tier = 'STANDARD') => {
  const DISPUTE_FEE = 25;
  
  const refundAmount = Math.max(0, amount - DISPUTE_FEE);
  
  return {
    originalAmount: amount,
    disputeFee: DISPUTE_FEE,
    refundAmount: refundAmount,
  };
};
