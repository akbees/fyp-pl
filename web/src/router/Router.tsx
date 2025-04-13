import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import { Routes } from "./Routes";

const Router = () => {
  return <RouterProvider router={Routes} />;
};

export default Router;
