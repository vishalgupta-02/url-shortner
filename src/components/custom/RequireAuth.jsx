import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UrlState } from "../../store/Context";
import { BarLoader } from "react-spinners";

const RequireAuth = ({ children }) => {
  const navigate = useNavigate();

  const { isAuthenticated, loading } = UrlState();

  useEffect(() => {
    if (!isAuthenticated && !loading) {
      navigate("/auth");
    }
  }, [isAuthenticated, loading, navigate]);

  if (loading) return <BarLoader width={"100%"} color="#36d7b7" />;

  if (isAuthenticated) {
    return <>{children}</>;
  }

  return null;
};

export default RequireAuth;
