import type { TripProgress } from '../../lib/trip';

const details = [
  { label: 'Departed', value: '2 Dec 2026' },
  { label: 'Until', value: 'Jan 2028-ish' },
  { label: 'Gate', value: 'Whenever' },
  { label: 'Seat', value: 'Window, obviously' },
];

const stubText = (progress: TripProgress) => {
  switch (progress.stage) {
    case 'before':
      return `Boarding in ${progress.daysToGo} days`;
    case 'during':
      return `Day ${progress.day} of ${progress.totalDays}`;
    case 'after':
      return 'Landed. Mostly.';
  }
};

/** A tongue-in-cheek boarding pass for the year off. Purely presentational. */
export default function BoardingPass({ progress }: { progress: TripProgress }) {
  return (
    <figure
      className="boarding-pass mx-auto w-full max-w-[380px] lg:mr-0"
      aria-label="Boarding pass: London to the slow lane"
    >
      <span aria-hidden="true" className="tape tape-top" />
      <div className="flex items-center justify-between rounded-t-lg bg-[color:var(--accent)] px-5 py-3 text-[color:var(--accent-ink)]">
        <span className="text-xs font-semibold uppercase tracking-[0.18em]">
          Boarding pass
        </span>
        <span className="text-xs font-medium opacity-90">
          Economy · unhurried
        </span>
      </div>
      <div className="px-5 pt-4 pb-5">
        <span className="pass-label">Passenger</span>
        <span className="mt-0.5 block font-display text-lg">
          CARR / MATTHEW
        </span>
        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <span className="block font-display text-4xl leading-none">
              LON
            </span>
            <span className="mt-1 block text-sm text-[color:var(--soft)]">
              London
            </span>
          </div>
          <span
            aria-hidden="true"
            className="mb-5 flex-1 border-t-2 border-dashed border-[color:var(--line-strong)] text-center leading-none"
          >
            <span className="relative -top-3 bg-[color:var(--card)] px-1 text-xl">
              ✈️
            </span>
          </span>
          <div className="text-right">
            <span className="block font-display text-4xl leading-none text-[color:var(--accent)]">
              SLW
            </span>
            <span className="mt-1 block text-sm text-[color:var(--soft)]">
              The slow lane
            </span>
          </div>
        </div>
        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
          {details.map((detail) => (
            <div key={detail.label}>
              <dt className="pass-label">{detail.label}</dt>
              <dd className="mt-0.5 text-sm font-semibold">{detail.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <figcaption className="stub flex items-center gap-4 px-5 py-4">
        <span aria-hidden="true" className="barcode flex-1" />
        <span className="text-sm font-semibold whitespace-nowrap">
          {stubText(progress)}
        </span>
      </figcaption>
    </figure>
  );
}
