import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const RedirectCallbackHandler = ({ appState }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const returnTo = appState?.returnTo || "/";
    navigate(returnTo, { replace: true });
  }, [navigate, appState]);

  return null;
};

export default RedirectCallbackHandler;
