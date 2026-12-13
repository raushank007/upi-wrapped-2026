// Ads are off unless NEXT_PUBLIC_ADS_ENABLED is "true" and AdSense IDs are set.
export const ADS_ENABLED = process.env.NEXT_PUBLIC_ADS_ENABLED === 'true';
export const ADSENSE_CLIENT = ADS_ENABLED ? process.env.NEXT_PUBLIC_ADSENSE_CLIENT : undefined;
export const ADSENSE_SLOT = ADS_ENABLED ? process.env.NEXT_PUBLIC_ADSENSE_SLOT : undefined;
