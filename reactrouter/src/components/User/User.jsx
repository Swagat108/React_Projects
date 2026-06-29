import React from 'react';
import { useParams } from 'react-router-dom';

function User() {
    const { userid } = useParams();
  return (
    <div className="p-6 bg-gray-100 sm:rounded-lg">
      <h1 className="text-3xl font-bold text-gray-800">User : {userid}</h1>
    </div>
  )
}

export default User