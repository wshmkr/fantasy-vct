import Box from "@mui/material/Box";
import { Navigate, Outlet } from "react-router-dom";
import SiteLogo from "../components/SiteLogo";
import { useMe } from "../useMe";
import Background from "./Background";

export default function AppShell() {
  const me = useMe();

  if (me.isError) return <Navigate to="/login" replace />;

  return (
    <>
      <Background />
      <Box
        sx={{
          maxWidth: 1400,
          mx: "auto",
          px: { xs: 2, sm: 3, md: 5 },
          pt: { xs: 2, md: 3 },
          pb: 5,
        }}
      >
        <SiteLogo />
        <Box component="main" sx={{ pt: { xs: 3, md: 5 } }}>
          {me.data && <Outlet />}
        </Box>
      </Box>
    </>
  );
}
