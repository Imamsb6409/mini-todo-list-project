import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { tambahTugas, hapusSemua } from "./todoSlice";

function TodoApp() {
  const listTugas = useSelector((state) => state.todo.listTugas);
  const dispatch = useDispatch();
  const [inputTugas, setInputTugas] = useState("");

  const handleTambahTugas = () => {
    if (inputTugas.trim() !== "") {
      dispatch(tambahTugas(inputTugas));
      setInputTugas("");
    }
  };

  return (
    <>
    <h1>Mini Todo List</h1>
      <div className="flex justify-between p-4">
        <div className=" flex flex-col w-xl ">
          <h2 className="text-left">Daftar Tugas</h2>
          <hr />
          <ul>
            {listTugas.map((tugas, index) => (
              <li
                className="text-left"
                key={index}
              >{`${index + 1}. ${tugas}`}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col">
          <input
            type="text"
            className="border-gray-700 border px-4 py-2 rounded-2xl  "
            value={inputTugas}
            onChange={(e) => setInputTugas(e.target.value)}
            placeholder="Masukkan tugas baru..."
          />
          <div className="button flex mt-4 gap-x-2">
            <button
              className="bg-gray-700/50 hover:bg-gray-700/70 text-white font-bold py-2 px-4 rounded-2xl"
              onClick={handleTambahTugas}
            >
              Tambah Tugas Belajar
            </button>

            <button
              className="bg-red-500/50 hover:bg-red-500/70 text-white font-bold py-2 px-4 rounded-2xl"
              onClick={() => dispatch(hapusSemua())}
            >
              Bersihkan Semua
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default TodoApp;
