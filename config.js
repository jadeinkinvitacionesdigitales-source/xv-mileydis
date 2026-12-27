window.CONFIG = {
  // WhatsApp de la familia para confirmaciones (vacío = WhatsApp deja elegir el contacto)
  whatsapp: '',
  // Fecha y hora del evento (hora de Panamá, UTC-5)
  fechaEvento: '2027-01-16T21:30:00-05:00',
  // Fecha límite para confirmar (vacía = no se muestra)
  confirmarAntesDe: '',
  // Canción de fondo, p. ej. 'musica/instrumental.mp3' (vacía = sin música)
  musica: 'musica/instrumental.mp3'
};

// Datos que usa panel.html. scriptUrl: la URL /exec del Apps Script de ESTA invitación
// (vacía = las confirmaciones y canciones llegan por WhatsApp)
window.INVITACION = {
  nombre: 'Mileydis Milena',
  fechaTexto: 'Sábado 16 de enero de 2027',
  hora: '9:30 p. m.',
  scriptUrl: 'https://script.google.com/macros/s/AKfycbxO2wyh_fMno8F5mBQGUMqcV96PqtydQi5AoG678YceuHisPxcPIVFQbHSwPsfhdRj-/exec'
};
