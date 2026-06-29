import React from 'react'
import { Link ,NavLink } from 'react-router-dom';

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-7xl">
      <aside className="relative overflow-hidden text-black rounded-lg sm:mx-16 mx-2 sm:py-16">
        <div className="relative z-10 max-w-7xl px-4  pb-20 pt-10 sm:py-24 mx-auto sm:px-6 lg:px-8">
          <div className="max-w-xl sm:mt-1 mt-80 space-y-8 text-center sm:text-right sm:ml-auto">
            <h2 className="text-4xl font-bold sm:text-5xl">
              Download Now
              <span className="hidden sm:block text-4xl">Lorem Ipsum</span>
            </h2>

            <Link
              className="inline-flex text-white items-center px-6 py-3 font-medium bg-orange-700 rounded-lg hover:opacity-75"
              to="/"
            >
              <svg
                fill="white"
                width="24"
                height="24"
                xmlns="http://www.w3.org/2000/svg"
                fillRule="evenodd"
                clipRule="evenodd"
              >
                <path d="M1.571 23.664l10.531-10.501 3.712 3.701-12.519 6.941c-.476.264-1.059.26-1.532-.011l-.192-.13zm9.469-11.56l-10.04 10.011v-20.022l10.04 10.011zm6.274-4.137l4.905 2.719c.482.268.781.77.781 1.314s-.299 1.046-.781 1.314l-5.039 2.793-4.015-4.003 4.149-4.137zm-15.854-7.534c.09-.087.191-.163.303-.227.473-.271 1.056-.275 1.532-.011l12.653 7.015-3.846 3.835-10.642-10.612z" />
              </svg>
              &nbsp; Download now
            </Link>
          </div>
        </div>

        <div className="absolute inset-0 w-full sm:my-20 sm:pt-1 pt-12 h-full ">
          <img
            className="w-96"
            src="data:image/jpeg;base64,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"
            alt="image1"
          />
        </div>
      </aside>

      <div className="grid  place-items-center sm:mt-20">
        <img
          className="sm:w-96 w-48"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT08OJD4cSikKLAjA0wV9jSe19fXp_BbbBHOzAfU3w5pQ&s"
          alt="image2"
        />
      </div>

      <h1 className="text-center text-2xl sm:text-5xl py-10 font-medium">
        Lorem Ipsum Yojo
      </h1>
    </div>
  );
}
