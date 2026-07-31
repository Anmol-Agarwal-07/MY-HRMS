import { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import { Modal } from "@/components";

const Dashboard = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <Modal open={open} onClose={() => setOpen(false)}>
        <Box p={3} width={320}>
          <Typography fontWeight={500}>Center Modal</Typography>

          <Typography variant="body2" mt={1}>
            This modal is centered using portal rendering.
          </Typography>

          <Button sx={{ mt: 2 }} onClick={() => setOpen(false)}>
            Close
          </Button>
        </Box>
      </Modal>
    </>
  );
};

export default Dashboard;
