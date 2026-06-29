import React from "react";
import { useState, useEffect } from "react";
import { useLoaderData } from "react-router-dom";

function Github() {
  
  /* const [data,setData] = useState({});
  useEffect(()=>{
    fetch("https://api.github.com/users/Swagat108")
      .then((res) => res.json())
      .then((res) => setData(res));
  },[]) */

  const data = useLoaderData();

  return (
    <div className="text-3xl font-bold text-center mt-10 bg-gray-400 p-10 rounded-lg shadow-lg flex justify-center items-center max-h-screen flex-col gap-5">
      Github followers : {data.followers}
      <img src={data.avatar_url} />
      <p className="p-3 text-bold">{data.company}</p>
    </div>
  );
}

export default Github;

export const githubLoader = async () => {
  const response = await fetch("https://api.github.com/users/Swagat108");
  return response.json();
};
