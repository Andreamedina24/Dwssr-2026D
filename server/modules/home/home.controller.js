import getHomeViewModel from './home.service.js';

export const about = (req, res) => {
  res.send('⚠️ UNDER CONSTRUCTION: GET /about ⚠️');
};

export default function renderHome(req, res) {
  // Cargando el viewModel
 const viewModel = getHomeViewModel();
  // Entregando la vista
  res.render('index', viewModel);
}