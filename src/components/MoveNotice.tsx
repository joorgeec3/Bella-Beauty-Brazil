import React from 'react';

// New studio from 15 January 2027 (Brisbane time). The reopening line drops off by itself on that date.
const REOPENS_AT = Date.parse('2027-01-15T00:00:00+10:00');
const DIRECTIONS = 'https://www.google.com/maps/dir/?api=1&destination=405+Logan+Road%2C+Stones+Corner+QLD+4120+Australia';

export const MoveNotice: React.FC = () => (
  <a
    href={DIRECTIONS}
    target="_blank"
    rel="noopener noreferrer"
    className="block bg-[#5b3239] px-4 py-2 text-center font-montserrat text-[11px] sm:text-xs leading-snug text-white"
  >
    <strong className="font-semibold">New address, just across the street:</strong>{' '}
    Shop 19, Stones Corner Village, 405 Logan Road.
    {Date.now() < REOPENS_AT && <strong className="font-semibold"> We&rsquo;re back on 15 January!</strong>}
  </a>
);
