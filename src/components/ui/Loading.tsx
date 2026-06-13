"use client";

import React from "react";
import { Box, Loader } from "@mantine/core";

const Loading: React.FC = () => {
  return (
    <Box
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "300px",
        width: "100%",
        opacity: 0,
        transform: "translateY(10px)",
        animation: "fadeInUp 0.4s ease-out forwards",
      }}
    >
      <style>{`
        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
      <Loader size="lg" color="var(--text-color)" />
    </Box>
  );
};

export default Loading;
