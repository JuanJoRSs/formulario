import React, { useState } from 'react';
import {
  Container, Typography, Grid, TextField, Button, Box,
  RadioGroup, FormControlLabel, Radio, FormLabel, FormControl,
  Select, MenuItem, InputLabel, Checkbox, Rating, Divider,
  Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle
} from '@mui/material';

const lenguajes = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'java', label: 'Java' },
  { value: 'python', label: 'Python' },
];

const initialData = {
  nombre: '',
  apellidos: '',
  edad: '',
  genero: '',
  lenguaje: '',
  puntuacion: null,
  terminos: false,
};

function App() {
  const [data, setData] = useState(initialData);
  
  // REQUISITO PARTE 2: Estado para el diálogo
  const [openDialog, setOpenDialog] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setData(prevState => ({
      ...prevState,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleChangeRating = (event, newValue) => {
    setData(prevState => ({
      ...prevState,
      puntuacion: newValue
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Datos del formulario (Final):", data);
    
    // REQUISITO PARTE 2: Abrir el diálogo
    setOpenDialog(true);
  };

  const handleReset = () => {
    setData(initialData);
  };
  
  // REQUISITO PARTE 2: Manejadores del diálogo
  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  return (
    <Container maxWidth="md" sx={{ my: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom align="center">
        Formulario de Encuesta (Completo)
      </Typography>

      <Box component="form" onSubmit={handleSubmit} onReset={handleReset}>
        <Grid container spacing={2}>

          {/* xs={12} = 100% ancho en móviles. sm={6} = 50% ancho en tablets */}
          <Grid item xs={12} sm={6} md={4}>
            <TextField name="nombre" label="Nombre" value={data.nombre} onChange={handleChange} fullWidth required />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField name="apellidos" label="Apellidos" value={data.apellidos} onChange={handleChange} fullWidth required />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField name="edad" label="Edad" type="number" value={data.edad} onChange={handleChange} fullWidth required />
          </Grid>

          {/* REQUISITO PARTE 2: Se añade <FormControl required> */}
          <Grid item xs={12} sm={6}>
            <FormControl required>
              <FormLabel>Género</FormLabel>
              <RadioGroup row name="genero" value={data.genero} onChange={handleChange}>
                <FormControlLabel value="femenino" control={<Radio />} label="Femenino" />
                <FormControlLabel value="masculino" control={<Radio />} label="Masculino" />
                <FormControlLabel value="otro" control={<Radio />} label="Otro" />
              </RadioGroup>
            </FormControl>
          </Grid>

          {/* REQUISITO PARTE 2: Se añade <FormControl required> */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth required>
              <InputLabel>Lenguaje de programación favorito</InputLabel>
              <Select name="lenguaje" value={data.lenguaje} label="Lenguaje de programación favorito" onChange={handleChange}>
                {lenguajes.map((lang) => (
                  <MenuItem key={lang.value} value={lang.value}>{lang.label}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          
          <Grid item xs={12}><Divider /></Grid>
          
          <Grid item xs={12} sm={6}>
            <Typography component="legend">Puntúa esta encuesta</Typography>
            <Rating name="puntuacion" value={data.puntuacion} onChange={handleChangeRating} />
          </Grid>

          <Grid item xs={12}>
            <FormControlLabel
              control={<Checkbox name="terminos" checked={data.terminos} onChange={handleChange} />}
              label="He leído los términos y condiciones"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Button
              type="submit"
              variant="contained"
              fullWidth
              // REQUISITO PARTE 2: Prop "disabled"
              disabled={!data.terminos} 
            >
              Enviar
            </Button>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Button type="reset" variant="outlined" fullWidth>
              Limpiar
            </Button>
          </Grid>
        </Grid>
      </Box>

      {/* REQUISITO PARTE 2: Diálogo Modal */}
      <Dialog
        open={openDialog} // Controlado por el estado
        onClose={handleCloseDialog} // Cierra si pinchas fuera
      >
        <DialogTitle>Confirmación</DialogTitle>
        <DialogContent>
          <DialogContentText>
            ¿Estás seguro de que quieres enviar?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>No</Button>
          <Button onClick={handleCloseDialog} autoFocus>
            Sí
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

export default App;