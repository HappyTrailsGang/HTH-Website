export interface MapDot { 
  //Datapacket required to display an image and dot on a map
  url: string; //Link to the image
  xPercent : number; //whole number percent left from the top left corner of the map
  yPercent : number; //whole number percent down from the top left corner of the map
}

export interface Place {
  //Datapacket required to define an image and its place
  url: string; //Link to the image
  latitude : number; 
  longetude : number;
}

export interface LegacyPlace {
  url: string; //Link to the image
  lat : number; 
  lot : number;
  percent : number
}


export enum Projection {
  //Map projections available for selection
  Mercator,
  Test,
  LambertAzimuthalEqualArea
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface TrekMap {
  //Data required to define the edges of an image, needed for place assignment
  projection: Projection;
  projectionCenter?: Coordinates;
  topLeft: Coordinates;
  topRight?: Coordinates;
  bottomRight: Coordinates;
  bottomLeft?: Coordinates;
}
