const productionOrigin = 'https://minwell.org';
const countEndpoint = 'https://minwell.goatcounter.com/count';
const countScript = 'https://gc.zgo.at/count.js';

interface Visit {
  origin: string;
  doNotTrack: string | null;
}

export function shouldCountVisit({ origin, doNotTrack }: Visit): boolean {
  return origin === productionOrigin && doNotTrack !== '1';
}

// GoatCounter's standard script counts the page view once it loads.
export function loadVisitCounter(): void {
  const { origin } = window.location;
  const { doNotTrack } = window.navigator;

  if (!shouldCountVisit({ origin, doNotTrack })) return;

  const script = document.createElement('script');
  script.async = true;
  script.src = countScript;
  script.dataset.goatcounter = countEndpoint;
  document.head.append(script);
}
