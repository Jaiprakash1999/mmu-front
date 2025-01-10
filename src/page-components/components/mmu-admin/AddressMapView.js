import React from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

const AddressMapView = () => {
  const position = [27.13, 80.77];
  return (
    <div
      className="bg-white"
      style={{ boxShadow: "0px 0px 5px rgba(0,0,0,0.2)" }}
    >
      {/* Map */}
      <MapContainer
        center={position}
        zoom={13}
        style={{ height: "100%", width: "100%" }} // Ensure the map has a defined size
      >
        {/* TileLayer is used to load and display tile layers on the map */}
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
        />

        {/* Add a marker at the map's center */}
        <Marker position={position}>
          <Popup>A Pretty CSS3</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default AddressMapView;
