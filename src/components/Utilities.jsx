export function Input({ value, setValue, title, icono }) {
  return (
    <div className="flex justify-center items-center gap-2 w-full h-14 border-2 rounded-4xl border-gray-300 px-8">
      <span className="text-lg text-gray-400">{icono}</span>
      <input
        className="w-full h-full outline-0 text-xl text-gray-500 font-text placeholder:text-gray-400 placeholder:text-xl"
        type="text"
        value={value}
        onChange={setValue}
        placeholder={title}
      />
    </div>
  );
}

export function Button({ title, onClick }) {
  return (
    <button className="" onClick={onClick}>
      {title}
    </button>
  );
}
