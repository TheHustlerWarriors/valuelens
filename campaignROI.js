function calculateCampaignROI({ spend, conversions, revenuePerConversion }) {
  const revenue = conversions * revenuePerConversion;
  const roi = spend === 0 ? null : ((revenue - spend) / spend) * 100;
  const cpa = conversions === 0 ? null : spend / conversions;

  return {
    revenue,
    roi: roi ? Number(roi.toFixed(2)) : null,
    cpa: cpa ? Number(cpa.toFixed(2)) : null,
  };
}

module.exports = { calculateCampaignROI };
