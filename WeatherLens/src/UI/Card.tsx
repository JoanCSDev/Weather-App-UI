interface CardProps {
  title: String;
  type: String;
  weather_list?: CardListProps[];
}

interface CardListProps {
  title?: String;
  icon?: String;
}

function Card({
  title = "Default Title",
  type = "Unclassified",
  weather_list = [],
}: CardProps) {
  switch (type) {
    case "basic":
      return (
        <div className="w-50 h-40 bg-gray-300 text-black text-lg rounded-md">
          <h3>{title}</h3>
        </div>
      );

    case "list":
      return (
        <div className="p-4 bg-white shadow-md rounded-xl w-64 border border-gray-200">
          <h3 className="text-lg font-semibold mb-3 text-gray-800">{title}</h3>

          <ul className="space-y-3">
            {weather_list.map((item, index) => (
              <li
                key={index}
                className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
              >
                <span className="text-2xl">{item.icon}</span>
                <span className="text-gray-700">{item.title}</span>
              </li>
            ))}
          </ul>
        </div>
      );

    default:
      return null;
  }
}

export default Card;
