import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import Dashboard from "./pages/Dashboard/Dashboard";
import CreateCampaign from "./pages/CreateCampaign/CreateCampaign";
import MyCampaigns from "./pages/MyCampaigns/MyCampaigns";
import CampaignDetails from "./pages/CampaignDetails/CampaignDetails";
import EditCampaign from "./pages/EditCampaign/EditCampaign";
import Profile from "./pages/Profile/Profile";

function App() {

  return (

    <Routes>

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      <Route
        path="/create-campaign"
        element={<CreateCampaign />}
      />

      <Route
        path="/my-campaigns"
        element={<MyCampaigns />}
      />
      <Route
        path="/campaign/:id"
        element={<CampaignDetails />}
      />
      <Route
        path="/edit-campaign/:id"
        element={<EditCampaign />}
      />
      <Route
        path="/profile"
        element={<Profile />}
      />

    </Routes>

  );

}

export default App;