import React from 'react';
import { createRoot } from 'react-dom/client';
import Map from './components/atMap/Map.tsx';
import places from './data/export.json';

createRoot(document.getElementById('trail-map')).render(<Map data={places} />);
