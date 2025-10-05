import React, { useState,useEffect } from 'react'
import { Square,SquareCheckBig  } from 'lucide-react';

const effect = 'text-2xl text-white border p-5';

const Tasks = ({Nivel,Topic,Learn,Desafios}) => {

    const [checked, setChecked] = useState(() => {
        const saved = localStorage.getItem(`task-${Nivel}`);
        return saved === 'true';
    });

    const [open, setOpen] = useState(false);

    useEffect(() => {
    localStorage.setItem(`task-${Nivel}`, checked);
    }, [checked, Nivel]);

  function toggleCheck() {
    setChecked(!checked);
  }

  return (
    <>
        <div className={`grid grid-cols-5 justify-self-start items-self-center max-w-7xl min-w-7xl transition ${checked ? 'bg-green-600' : 'bg-gray-800'}`}>
            <button 
            onClick={toggleCheck}
            className='text-white border flex justify-center items-center'>
                {checked ? <SquareCheckBig size={36}/> : <Square size={36}/>}
            </button>

            <h1  className={`${effect}`}>{Nivel}</h1>
            <h2  className={`${effect}`}>{Topic}</h2>
            <p  className={`${effect}`}>{Learn}</p>
            <button 
            onClick={() => setOpen(true)}
            className='text-3xl text-white border cursor-pointer hover:bg-slate-900 transition duration-200'>Saiba Mais...</button>
        </div>

        {open && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-gray-800 p-8 rounded-2xl max-w-lg w-full transform scale-150 transition-all duration-300 ease-out animate-scaleUp">
            <h2 className="text-2xl text-white font-bold mb-4">Desafios Nível {Nivel}</h2>
            <ul className="list-disc pl-5 text-white space-y-2">
              {Desafios.map((desafio, i) => (
                <li key={i}>{desafio}</li>
              ))}
            </ul>
            <button 
              onClick={() => setOpen(false)}
              className="mt-6 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition">
                Fechar
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default Tasks