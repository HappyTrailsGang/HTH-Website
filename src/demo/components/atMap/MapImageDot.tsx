import React from 'react';
import { preload } from 'react-dom';
import type { MapDot } from './types.ts';
import '../../css/MapImageDot.css';

export default function MapImageDot({ mapDot, photoNumber, setOpenPicUrl, isOpen }:
  { mapDot: MapDot; photoNumber: number; setOpenPicUrl: (url: string) => void; isOpen: boolean }) {
  const left = `${mapDot.xPercent}%`;
  const top = `${mapDot.yPercent}%`;

  return (
    <>
      <button
        type="button"
        className="map-dot"
        aria-label={`Trail photo ${photoNumber}`}
        aria-expanded={isOpen}
        style={{ left, top }}
        onMouseEnter={() => preload(mapDot.url, { as: 'image' })}
        onClick={() => setOpenPicUrl(isOpen ? '' : mapDot.url)}
      />
      {isOpen && (
        <img
          className="map-photo"
          src={mapDot.url}
          alt={`Photo ${photoNumber} from the hike`}
          style={{
            left: `clamp(0.75rem, ${left}, calc(100% - var(--photo-width) - 0.75rem))`,
            top: `calc(${top} + 0.85rem)`,
          }}
        />
      )}
    </>
  );
}
