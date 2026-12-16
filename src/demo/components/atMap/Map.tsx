import React from "react";

import map from "./APPA_Map-1.webp";
import { TrekMapper } from "./mapper.ts";
import MapImageDot from "./MapImageDot.tsx";
import { useState, useMemo} from "react";
import "../../css/Map.css"
import type { Place, LegacyPlace } from "./types.ts";
import { Projection } from "./types.ts";


export default function Map(
  {data} : 
  {data: Array<LegacyPlace>}) {

  const [openPicUrl,setOpenPicUrl] = useState<string>('')

  const mapDots = useMemo(() => {
    const mapper = new TrekMapper(
      {
        projection: Projection.LambertAzimuthalEqualArea,
        projectionCenter: { latitude: 36.43, longitude: -74.45 },
        topLeft: { latitude: 47.12, longitude: -69.65 },
        topRight: { latitude: 44.67, longitude: -66.77 },
        bottomLeft: { latitude: 34.76, longitude: -85.91 },
        bottomRight: { latitude: 32.67, longitude: -83.06 },
      },
      { hight: 10, width: 10 }
    );

    return data.map((oldPlace) => {
      const place: Place = {
        url: oldPlace.url,
        latitude: oldPlace.lat,
        longetude: oldPlace.lot,
      };

      return mapper.translate(place);
    });
  }, [data]);


  return (
    <div className="map">
      <img
        className="map-background"
        src={map}
        width={1655}
        height={9064}
        fetchPriority="high"
        alt="Trail map with photo locations"
      />
      {mapDots.map((mapDot, index) => (
        <MapImageDot
          key={mapDot.url}
          mapDot={mapDot}
          photoNumber={index + 1}
          isOpen={mapDot.url === openPicUrl}
          setOpenPicUrl={setOpenPicUrl}
        />
      ))}
    </div>
  );
}
