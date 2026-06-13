export function calculateEstimatedFee(amountInDollars: number, paymentMethod: string) {
    // Return 0 if the amount is invalid
    if (!amountInDollars || amountInDollars <= 0) return 0;
  
    let fee = 0;
  
    if (paymentMethod === 'card' || paymentMethod === 'google_pay') {
      // 2.9% of the amount + $0.30 fixed fee
      fee = (amountInDollars * stripeFees.CARD_FEE) + stripeFees.CARD_FEE_FIXED;
      
    } else if (paymentMethod === 'us_bank_account') {
      // 0.8% of the amount
      fee = amountInDollars * stripeFees.ACH_FEE;
      // ACH fees are capped at a maximum of $5.00
      if (fee > stripeFees.ACH_CAP_MAX) {
        fee = stripeFees.ACH_CAP_MAX;
      }
    }
  
    // Round to 2 decimal places (e.g., 3.20)
    return parseFloat(fee.toFixed(2));
  }

  const stripeFees = {
    CARD_FEE:0.029,
    ACH_FEE:0.008,
    CARD_FEE_FIXED:0.30,
    ACH_CAP_MAX:5.00
  }

/**
 * Platform fee: 3% of the amount, with a minimum of $5.
 * If 3% is less than $5, $5 is charged; otherwise 3% is used.
 */
export function calculatePlatformFee(amountInDollars: number): number {
  if (!amountInDollars || amountInDollars <= 0) return 0;
  const feePercent = amountInDollars * 0.03;
  const fee = feePercent < 5 ? 5 : feePercent;
  return parseFloat(fee.toFixed(2));
}

 