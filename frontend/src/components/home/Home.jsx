import React from "react";
import { Link } from "react-router-dom";
import mandala from "../../assets/mandala.png";
import front_wallpaper from "../../assets/front_wallpaper.jpg";

const Home = () => {
  return (
    <div
      style={{ backgroundImage: `url(${front_wallpaper})` }}
      className="bg-cover"
    >
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-4">

        <img
          src={mandala}
          alt="logo"
          className="w-40 mb-4 animate-[spin_8s_linear_infinite] drop-shadow-2xl"
        />

        <h1 className="text-4xl md:text-8xl font-bold text-center">
          <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500 bg-clip-text text-transparent animate-gradient drop-shadow-lg">
            Welcome to Gallery
          </span>
        </h1>

        <p className="text-gray-600 dark:text-gray-300 max-w-xl mb-6 mt-5">
          Build amazing experiences with our platform. Fast, modern and easy to use
        </p>

        <div className="flex gap-4">
          <Link
            to="/register"
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-lg hover:scale-105 duration-200"
          >
            Get Started
          </Link>

          <Link
            to="/login"
            className="border border-yellow-400 px-6 py-3 rounded-lg hover:bg-blue-200 dark:hover:bg-red-700 duration-200"
          >
            <span className="text-yellow-200 font-semibold">Login</span>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 max-w-7xl mx-auto">

        <h2 className="text-3xl bg-white/20 text-yellow-400 font-bold text-center mb-10">
          Features
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white/20 backdrop-blur-md p-6 rounded-xl shadow-md text-center">
            <h3 className="text-xl font-semibold mb-2">Fast</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Lightning fast performance with modern technology.
            </p>
          </div>

          <div className="bg-white/20 backdrop-blur-md p-6 rounded-xl shadow-md text-center">
            <h3 className="text-xl font-semibold mb-2">Secure</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Your data is safe with our secure authentication system.
            </p>
          </div>

          <div className="bg-white/20 backdrop-blur-md p-6 rounded-xl shadow-md text-center">
            <h3 className="text-xl font-semibold mb-2">Easy to Use</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Simple UI that anyone can use without confusion.
            </p>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white/15 backdrop-blur-md py-12 text-center">

        <h2 className="text-3xl font-bold mb-4">
          Ready to get started?
        </h2>

        <Link
          to="/register"
          className="bg-white text-blue-500 px-6 py-3 rounded-lg font-semibold hover:scale-105 duration-200"
        >
          Create Account
        </Link>

      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-white">
        © 2026 My App. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;