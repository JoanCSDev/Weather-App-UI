import "./App.css";
import Card from "./UI/Card";

function App() {
  return (
    <>
      {/* Head section */}
      <div className="flex h-10 gap-2">
        <h3 className="text-3xl">WeatherLens</h3>
        <h4 className="text-3xl ml-10">🏡</h4>
        <h4 className="text-3xl bg-gradient-to-r from-blue-500 to-blue-900 bg-clip-text text-transparent">
          Edinburgh
        </h4>
      </div>

      {/* Current weather row */}
      <h4 className="text-4xl">🌧️</h4>

      <div className="h-30">
        <Card
          title="Week Forecast"
          type="list"
          weather_list={[
            { title: "Tomorrow", icon: "🌧️" },
            { title: "Wed", icon: "☀️" },
            { title: "Thu", icon: "🌥️" },
          ]}
        />
      </div>
      <div className="h-30"></div>
      <div className="h-30"></div>

      <Card title="Week Forecast" type="basic" />
    </>
  );
}

export default App;
