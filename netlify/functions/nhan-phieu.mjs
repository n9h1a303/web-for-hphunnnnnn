// Netlify calls this once a form submission has passed its spam check.
import { phieu } from '../goi/goi.mjs';
export default { async formSubmitted(event) { await phieu(event.data); } };
