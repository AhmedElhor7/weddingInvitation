export function buildGoogleMapsUrl(
  configuredUrl: string | null,
  venueAddress: string | null,
): string | null {
  if (configuredUrl && /^https?:\/\//i.test(configuredUrl)) return configuredUrl;
  if (venueAddress) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venueAddress)}`;
  }
  return null;
}
