/** Indicative annual premium (NPR) for an endowment-style plan. Not an official NLIC quote. */
export function estimatePremium(age: number, sumAssured: number, term: number) {
  const ratePerThousand = (1000 / term) * 0.85 + (age - 18) * 0.6 + 4;
  const annual = Math.round((sumAssured / 1000) * ratePerThousand);
  return { annual, monthly: Math.round(annual / 12) };
}

export const formatNPR = (n: number) => "NPR " + n.toLocaleString("en-IN");
