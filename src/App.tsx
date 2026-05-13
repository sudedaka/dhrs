import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import TOTP from './pages/TOTP';
import Home from './pages/Home';
import Appointments from './pages/Appointments';
import QRScan from './pages/QRScan';
import Records from './pages/Records';
import Profile from './pages/Profile';
import EmergencyContacts from './pages/EmergencyContacts';
import Tests from './pages/Tests';
import Prescriptions from './pages/Prescriptions';
import Identity from './pages/Identity';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/totp" element={<TOTP />} />
        <Route path="/home" element={<Home />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/qr" element={<QRScan />} />
        <Route path="/records" element={<Records />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/emergency" element={<EmergencyContacts />} />
        <Route path="/tests" element={<Tests />} />
        <Route path="/prescriptions" element={<Prescriptions />} />
        <Route path="/identity" element={<Identity />} />
      </Routes>
    </BrowserRouter>
  );
}