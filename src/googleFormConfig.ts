export const googleFormAction = 'https://docs.google.com/forms/d/e/1FAIpQLScSFmy_QHEicAjmTfCfIVfvpgkkaNXQGlS-mwNVhRRDaUR4TQ/formResponse'

// Estos son los entry IDs públicos del formulario, no credenciales privadas.
// Se obtienen del formulario publicado y permiten el envío HTML sin depender de CORS.
export const googleFormFieldIds = {
  nombre: 'entry.1279932246',
  correo: 'entry.442914669',
  telefono: 'entry.158561798',
  empresa: 'entry.320657198',
  proyecto: 'entry.1222268284',
  mensaje: 'entry.72339472',
} as const
