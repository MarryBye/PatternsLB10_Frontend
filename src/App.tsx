import React from "react";
import ReactDOM from 'react-dom/client';

import { BrowserRouter, Routes, Route } from "react-router-dom";

import UsersListPage from "@/pages/Users/List";
import CreateUserPage from "@/pages/Users/Create";
import UserDetailPage from "./pages/Users/Detail";
import UpdateUserPage from "./pages/Users/Edit";
import UserDeletionPage from "./pages/Users/Delete";

import AdminsListPage from "./pages/Admins/List";
import CreateAdminPage from "./pages/Admins/Create";
import AdminDeletionPage from "./pages/Admins/Delete";

import SuperAdminsListPage from "./pages/SuperAdmins/List";
import CreateSuperAdminPage from "./pages/SuperAdmins/Create";
import SuperAdminDeletionPage from "./pages/SuperAdmins/Delete";

import Home from "@/Home";

const App = () => {
  return (
    <React.StrictMode>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/users" element={<Home><UsersListPage /></Home>} />
          <Route path="/users/:id" element={<Home><UserDetailPage /></Home>} />
          <Route path="/users/new" element={<Home><CreateUserPage /></Home>} />
          <Route path="/users/edit/:id" element={<Home><UpdateUserPage /></Home>} />
          <Route path="/users/delete/:id" element={<Home><UserDeletionPage /></Home>} />

          <Route path="/admins" element={<Home><AdminsListPage /></Home>} />
          <Route path="/admins/new" element={<Home><CreateAdminPage /></Home>} />
          <Route path="/admins/delete/:id" element={<Home><AdminDeletionPage /></Home>} />

          <Route path="/super-admins" element={<Home><SuperAdminsListPage /></Home>} />
          <Route path="/super-admins/new" element={<Home><CreateSuperAdminPage /></Home>} />
          <Route path="/super-admins/delete/:id" element={<Home><SuperAdminDeletionPage /></Home>} />
        </Routes>
      </BrowserRouter>
    </React.StrictMode>
  );
};

ReactDOM.createRoot(document.getElementById("app")!).render(<App />);