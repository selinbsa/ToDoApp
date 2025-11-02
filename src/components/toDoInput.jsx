import React from "react";

const ToDoInput = ({ input, addTask, setInput }) => {
  return (
    <div className="flex gap-3 mb-6">
      <input
        className="flex-1 p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
        type="text"
        placeholder="Görev Giriniz"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <input
        className="bg-amber-500 text-white px-6 py-3 rounded-lg hover:bg-amber-600 transition shadow"
        type="button"
        value="Görev Kayıt ediniz"
        onClick={addTask}
      />
    </div>
  );
};

export default ToDoInput;
