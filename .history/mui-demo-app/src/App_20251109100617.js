import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";

function App() {
  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div>
      {/* Верхняя панель */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            My Material UI App
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Основной контейнер */}
      <Container sx={{ marginTop: 4 }}>
        <Typography variant="h4" gutterBottom>
          Welcome to the Material UI Demo!
        </Typography>
        <Typography variant="body1" gutterBottom>
          Click the button below to see a dialog.
        </Typography>

        <Button variant="contained" color="primary" onClick={handleClickOpen}>
          Open Dialog
        </Button>

        {/* Диалоговое окно */}
        <Dialog open={open} onClose={handleClose}>
          <DialogTitle>{"Hello from Material UI"}</DialogTitle>
          <DialogContent>
            <DialogContentText>
              This is a simple dialog example using Material UI components in React.
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose} color="primary">
              Close
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </div>
  );
}

export default App;
git init
