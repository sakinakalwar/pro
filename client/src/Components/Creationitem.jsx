import React, { useState } from 'react'
import Markdown from 'react-markdown'

const Creationitem = ({ item }) => {
  const [expanded, setExpanded] = useState(false)

  return (
    <div
      onClick={() => setExpanded(!expanded)}
      className="p-4 max-w-5xl bg-white rounded-lg cursor-pointer"
    >
      <div className="flex justify-between items-center gap-4">
        <div>
          <h2 className="font-medium">{item.prompt}</h2>
          <p className="text-gray-500 text-sm">
            {item.type} • {new Date(item.created_at).toLocaleDateString()}
          </p>
        </div>

        <span className="bg-blue-50 border border-blue-200 text-blue-800 px-4 py-1 rounded-full text-xs">
          {item.type}
        </span>
      </div>

      {expanded && (
        <div className="mt-3">
          {item.type === 'image' ? (
            <img
              src={item.content}
              alt="Generated"
              className="w-full max-w-md rounded"
            />
          ) : (
            <div className="text-sm text-slate-700 reset-tw">
              <div className='reset-tw'>
              <Markdown>{item.content}</Markdown>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Creationitem
