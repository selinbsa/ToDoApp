import React, { useState } from "react";

const ToDoList = ({ list, deleteTask, updateTask }) => {
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");
  const [complete, setComplete] = useState([]);

  const completed = (comIndex) => {
    if (complete.includes(comIndex)) {
      setComplete(complete.filter((i) => i !== comIndex));
    } else {
      setComplete([...complete, comIndex]);
    }
  };

  const editTask = (item, index) => {
    setEditIndex(index);
    setEditText(item);
  };

  const handleUpdate = (index) => {
    updateTask(index, editText);
    setEditIndex(null);
  };

  return (
    <div className="flex flex-col gap-3">
      {list.map((item, index) => {
        return (
          <div
            key={index}
            className="flex justify-between gap-3 p-4 bg-white rounded-lg shadow-md shadow-amber-300 hover:shadow-lg transition"
          >
            {editIndex === index ? (
              <div className="flex gap-2 flex-1">
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="flex-1 px-3 py-2 border rounded-lg"
                />
                <button
                  onClick={() => handleUpdate(index)}
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                >
                  Kaydet
                </button>
                <button
                  onClick={() => setEditIndex(null)}
                  className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition"
                >
                  İptal
                </button>
              </div>
            ) : (
              <div className="flex gap-2 flex-1">
                <p
                  onDoubleClick={() => editTask(item, index)}
                  className={`${
                    complete.includes(index) ? "line-through" : ""
                  } text-gray-800 text-lg flex-1 px-3 py-2 border rounded-lg`}
                >
                  {item}
                </p>
                <div className="flex gap-3">
                  <button
                    className="flex-1 bg-red-500 text-white p-2 rounded-lg hover:bg-red-900 transition"
                    onClick={() => deleteTask(index)}
                  >
                    Sil
                  </button>
                  <button
                    className="flex-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
                    onClick={() => completed(index)}
                  >
                    Tamamlandı
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ToDoList;
