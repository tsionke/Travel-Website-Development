import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "react-bootstrap";

const BackButton = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      navigate("/"); // or another default like "/home"
    }
  };

  return (
    <Button variant="secondary" onClick={handleBack} className="mb-3">
      ← Back
    </Button>
  );
};

export default BackButton;
