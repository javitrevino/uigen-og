// components/editor-components/Header.js
import React from 'react';

const Header = ({ title, onSave, onOpenInNewTab }) => {
  return (
    <div className="bg-gray-800 p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">{title}</h1>
      <div>
        <button
          onClick={onSave}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mr-2"
        >
          Save
        </button>
        <button
          onClick={onOpenInNewTab}
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
        >
          Open in New Tab
        </button>
      </div>
    </div>
  );
};

export default Header;