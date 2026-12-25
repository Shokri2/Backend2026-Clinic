import { lazy, Suspense } from "react";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// Header
import Header from "./Components/Layout/Header.jsx";

import LandingPage from "./Pages/LandingPage/LandingPage.jsx";

import ProtectedRoute from "./Components/Auth/ProtectedRoute.jsx";

// Loaded only when the page is opened
const Register = lazy(() => import("./Components/Auth/Register.jsx"));
const Login = lazy(() => import("./Components/Auth/Login.jsx"));
const Home = lazy(() => import("./Pages/Home/Home.jsx"));
const About = lazy(() => import("./Components/About/About.jsx"));
const Doctors = lazy(() => import("./Components/Doctors/Doctors.jsx"));
const Services = lazy(() => import("./Components/Service/Services.jsx"));
const Booking = lazy(() => import("./Components/Service/Booking/Booking.jsx"));
const AdminLayout = lazy(() => import("./Components/Admin/AdminLayout.jsx"));
const ManageUsers = lazy(
  () => import("./Components/Admin/manage/ManageUsers/ManageUsers.jsx"),
);
const ManageMenu = lazy(
  () => import("./Components/Admin/manage/ManageMenu/ManageMenu.jsx"),
);
const AdminDashboard = lazy(
  () => import("./Components/Admin/AdminDashboard.jsx"),
);
const ManageCategories = lazy(
  () =>
    import("./Components/Admin/manage/ManageCategories/ManageCategories.jsx"),
);
const ManageShifts = lazy(
  () => import("./Components/Admin/manage/ManageShifts/ManageShifts.jsx"),
);
const ManageDoctors = lazy(
  () => import("./Components/Admin/manage/ManageDoctors/ManageDoctors.jsx"),
);
const ManageServices = lazy(
  () => import("./Components/Admin/manage/ManageServices/ManageServices.jsx"),
);
const ManageAppointments = lazy(
  () => import("./Components/Admin/manage/ManageAppointments/ManageAppointments.jsx"),
);
const DoctorDashboard = lazy(
  () => import("./Components/doctor/DoctorDashboard.jsx"),
);
const UserLayout = lazy(() => import("./Components/User/UserLayout.jsx"));
const UserDashboard = lazy(() => import("./Components/User/UserDashboard.jsx"));
const DoctorShifts = lazy(() => import("./Components/doctor/DoctorShifts.jsx"));

function App() {
  return (
    <>
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
        }}
      />

      <Suspense fallback={null}>
        <Routes>
          {/* ================= PUBLIC PAGES ================= */}

          <Route
            path="/"
            element={
              <>
                <Header />
                <LandingPage />
              </>
            }
          />

          <Route
            path="/home"
            element={
              <>
                <Header />
                <Home />
              </>
            }
          />

          <Route
            path="/About"
            element={
              <>
                <Header />
                <About />
              </>
            }
          />

          <Route
            path="/Doctors"
            element={
              <>
                <Header />
                <Doctors />
              </>
            }
          />

          <Route
            path="/services"
            element={
              <>
                <Header />
                <Services />
              </>
            }
          />

          {/* ================= AUTH ================= */}

          <Route path="/create-account" element={<Register />} />

          <Route path="/login" element={<Login />} />

          {/* ================= USER ================= */}

          <Route path="/user" element={<UserLayout />}>
            <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
              <Route path="dashboard" element={<UserDashboard />} />
            </Route>

            <Route path="home" element={<Home />} />

            <Route path="about" element={<About />} />

            <Route path="doctors" element={<Doctors />} />

            <Route path="services" element={<Services />} />

            <Route path="booking/:serviceId" element={<Booking />} />

            <Route path="booking/doctor/:doctorId" element={<Booking />} />
          </Route>

          {/* ================= ADMIN ================= */}

          <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route path="dashboard" element={<AdminDashboard />} />

              <Route path="manage-users" element={<ManageUsers />} />

              <Route path="manage-menu" element={<ManageMenu />} />

              <Route path="manage-categories" element={<ManageCategories />} />

              <Route path="manage-shifts" element={<ManageShifts />} />

              <Route path="manage-doctors" element={<ManageDoctors />} />

              <Route path="manage-services" element={<ManageServices />} />

              <Route
                path="manage-appointments"
                element={<ManageAppointments />}
              />
            </Route>
          </Route>

          {/* ================= DOCTOR ================= */}

          <Route element={<ProtectedRoute allowedRoles={["doctor"]} />}>
            <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
            <Route path="/doctor/shifts" element={<DoctorShifts />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
