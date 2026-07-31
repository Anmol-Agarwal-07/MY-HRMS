import { COLORS } from "@/themes";
import { Box, Portal, Backdrop, useMediaQuery, useTheme } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

type Position =
  | "center"
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;

  position?: Position;
  anchorEl?: HTMLElement | null;
  coordinates?: { x: number; y: number };
  offset?: { x?: number; y?: number };

  backdrop?: boolean;
  closeOnOutsideClick?: boolean;
}

const Modal = ({
  open,
  onClose,
  children,
  position = "center",
  anchorEl,
  coordinates,
  offset,
  backdrop = true,
  closeOnOutsideClick = true,
}: ModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const getPositionStyles = (): SxProps<Theme> => {
    const base = { position: "fixed" as const };
    if (anchorEl) {
      const rect = anchorEl.getBoundingClientRect();
      return {
        ...base,
        top: rect.bottom + (offset?.y ?? 8),
        left: rect.left + (offset?.x ?? 0),
      };
    }
    if (coordinates) {
      return {
        ...base,
        top: coordinates.y,
        left: coordinates.x,
      };
    }
    switch (position) {
      case "top-left":
        return { ...base, top: 16, left: 16 };
      case "top-right":
        return { ...base, top: 16, right: 16 };
      case "bottom-left":
        return { ...base, bottom: 16, left: 16 };
      case "bottom-right":
        return { ...base, bottom: 16, right: 16 };
      case "center":
      default:
        return {
          ...base,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        };
    }
  };

  const getAnimation = () => {
    if (position.includes("right")) {
      return "slideInFromRight 300ms ease-out";
    }
    if (position.includes("left")) {
      return "slideInFromLeft 300ms ease-out";
    }
    return "fadeScaleIn 200ms ease-out";
  };

  return (
    <Portal>
      {backdrop && (
        <Backdrop
          open
          sx={{ zIndex: 1200 }}
          onClick={closeOnOutsideClick ? onClose : undefined}
        />
      )}
      <Box
        ref={modalRef}
        sx={{
          zIndex: 1201,
          backgroundColor: COLORS.BACKGROUND.PAPER,
          borderRadius: "5px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
          maxWidth: "90vw",
          maxHeight: "90vh",
          minWidth: isMobile ? "90vw" : 200,
          overflow: "auto",
          animation: getAnimation(),
          "@keyframes slideInFromRight": {
            from: {
              transform: "translateX(100%)",
              opacity: 0,
            },
            to: {
              transform: "translateX(0)",
              opacity: 1,
            },
          },
          "@keyframes slideInFromLeft": {
            from: {
              transform: "translateX(-100%)",
              opacity: 0,
            },
            to: {
              transform: "translateX(0)",
              opacity: 1,
            },
          },
          "@keyframes fadeScaleIn": {
            from: {
              opacity: 0,
              transform: "translate(-50%, -50%) scale(0.95)",
            },
            to: {
              opacity: 1,
              transform: "translate(-50%, -50%) scale(1)",
            },
          },
          ...getPositionStyles(),
        }}
      >
        {children}
      </Box>
    </Portal>
  );
};

export default Modal;
