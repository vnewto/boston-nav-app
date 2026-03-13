import "./App.css";
import { APIProvider, Map } from "@vis.gl/react-google-maps";

const default_center = {
  location: {
    lat: 42.361145,
    lng: -71.057083,
  },
  zoom: 12.0,
};

function App() {
  return (
    <div style={{ height: "900px", width: "100%" }}>
      <h1>Navigation App</h1>
      <APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
        <Map
          defaultZoom={default_center.zoom}
          region="US"
          defaultCenter={default_center.location}
          reuseMaps={true}
          mapId={import.meta.env.VITE_GOOGLE_MAPS_MAP_ID}
        ></Map>
      </APIProvider>
    </div>
  );
}

export default App;
