const colors = [
  { name: "White", value: "bg-white" },
  { name: "Yellow", value: "bg-yellow-100" },
  { name: "Green", value: "bg-green-100" },
  { name: "Blue", value: "bg-blue-100" },
  { name: "Pink", value: "bg-pink-100" },
  { name: "Purple", value: "bg-purple-100" },
];

function ColorPicker({ color, setColor }) {
  return (
    <div className="flex gap-3 flex-wrap">
      {colors.map((item) => (
        <button
          key={item.value}
          type="button"
          title={item.name}
          onClick={() => setColor(item.value)}
          className={`w-9 h-9 rounded-full border-2 ${item.value} ${
            color === item.value
              ? "border-gray-800 scale-110"
              : "border-gray-300"
          }`}
        />
      ))}
    </div>
  );
}

export default ColorPicker;