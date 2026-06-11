import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Layout from "./components/layout/Layout";

import Login from "./pages/Login";

// ADUANAS
import Aduanas from "./pages/aduanas/Aduanas";

// ARANCELES
import Aranceles from "./pages/aduanas/aranceles/Aranceles";
import CrearArancel from "./pages/aduanas/aranceles/CrearArancel";
import EditarArancel from "./pages/aduanas/aranceles/EditarArancel";

// RESTRICCIONES
import Restricciones from "./pages/aduanas/restricciones/Restricciones";
import CrearRestricciones from "./pages/aduanas/restricciones/CrearRestricciones";
import EditarRestricciones from "./pages/aduanas/restricciones/EditarRestricciones";

// ETIQUETADOS
import Etiquetados from "./pages/aduanas/etiquetados/Etiquetados";
import CrearEtiquetados from "./pages/aduanas/etiquetados/CrearEtiquetados";
import EditarEtiquetados from "./pages/aduanas/etiquetados/EditarEtiquetados";

// FITOSANITARIOS
import Fitosanitarios from "./pages/aduanas/fitosanitarios/Fitosanitarios";
import CrearFitosanitarios from "./pages/aduanas/fitosanitarios/CrearFitosanitarios";
import EditarFitosanitarios from "./pages/aduanas/fitosanitarios/EditarFitosanitarios";

// COMERCIAL
import Ventas from "./pages/comercial/Ventas";
import ReporteVentasPais from "./pages/comercial/ReporteVentasPais";
import Comercial from "./pages/comercial/Comercial";
import Campanias from "./pages/comercial/Campanias";
import CampaniasReporte from "./pages/comercial/CampaniasReporte";
import CampaniaDetalle from "./pages/comercial/CampaniaDetalle";

// DISTRIBUIDORES
import Distribuidor from "./pages/distribuidores/Distribuidor";
import Agentes from "./pages/distribuidores/Agentes";

// EMPRESAS
import Empresas from "./pages/empresas/Empresa";
import ListaEmpresas from "./pages/empresas/ListaEmpresas";
import CrearEmpresa from "./pages/empresas/CrearEmpresa";
import EditarEmpresa from "./pages/empresas/EditarEmpresa";
import EmpresasInactivas from "./pages/empresas/EmpresasInactivas";

// GEOGRAFICO
import Geografico from "./pages/geografico/Geografico";
import ListaPaises from "./pages/geografico/ListaPaises";
import CrearPais from "./pages/geografico/CrearPais";
import EditarPais from "./pages/geografico/EditarPais";
import PaisesInactivos from "./pages/geografico/PaisesInactivos";

import Logistica from "./pages/logistica/Logistica";

// EXPORTACIONES
import ExportacionesPage from "./pages/logistica/exportaciones/ExportacionesPage";
import ExportacionCreate from "./pages/logistica/exportaciones/ExportacionCreate";
import ExportacionEdit from "./pages/logistica/exportaciones/ExportacionEdit";

// ITEMS
import ItemsPage from "./pages/logistica/items/ItemsPage";
import ItemCreate from "./pages/logistica/items/ItemCreate";
import ItemEdit from "./pages/logistica/items/ItemEdit";

// DOCUMENTOS
import DocumentosPage from "./pages/logistica/documentos/DocumentosPage";
import DocumentoCreate from "./pages/logistica/documentos/DocumentoCreate";
import DocumentoEdit from "./pages/logistica/documentos/DocumentoEdit";

// PRODUCTOS
import ProductosPage from "./pages/productos/ProductosPage";
import ProductoCreate from "./pages/productos/ProductoCreate";
import ProductoEdit from "./pages/productos/ProductoEdit";

// PREDICCION
import Prediccion from "./pages/prediccion/Prediccion";
import DashboardPrediccion from "./pages/prediccion/DashboardPrediccion";
import EntrenarModelo from "./pages/prediccion/EntrenarModelo";
import PrediccionVentas from "./pages/prediccion/PrediccionVentas";
import TopProductos from "./pages/prediccion/TopProductos";

// REPORTES
import Reportes from "./pages/reportes/Reportes";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      {/* LAYOUT GLOBAL */}
      <Route element={<Layout />}>
        
        <Route path="/dashboard" element={<Dashboard />} />

        {/* ADUANAS */}
        <Route path="/aduanas">
          <Route index element={<Aduanas />} />

          {/* ARANCELES */}
          <Route path="aranceles">
            <Route index element={<Aranceles />} />
            <Route path="crear" element={<CrearArancel />} />
            <Route path="editar/:id" element={<EditarArancel />} />
          </Route>

          {/* RESTRICCIONES */}
          <Route path="restricciones">
            <Route index element={<Restricciones />} />
            <Route path="crear" element={<CrearRestricciones />} />
            <Route path="editar/:id" element={<EditarRestricciones />} />
          </Route>

          {/* ETIQUETADOS */}
          <Route path="etiquetados">
            <Route index element={<Etiquetados />} />
            <Route path="crear" element={<CrearEtiquetados />} />
            <Route path="editar/:id" element={<EditarEtiquetados />} />
          </Route>

          {/* FITOSANITARIOS */}
          <Route path="fitosanitarios">
            <Route index element={<Fitosanitarios />} />
            <Route path="crear" element={<CrearFitosanitarios />} />
            <Route path="editar/:id" element={<EditarFitosanitarios />} />
          </Route>
        </Route>

        {/* COMERCIAL */}
        <Route path="/comercial" element={<Comercial />}>
          <Route path="ventas" element={<Ventas />} />
          <Route path="reporte-pais" element={<ReporteVentasPais />} />
          <Route path="campanias" element={<Campanias />} />
          <Route path="campanias/reporte" element={<CampaniasReporte />} />
          <Route path="campanias/:id/estadisticas" element={<CampaniaDetalle />} />        
        </Route>

        {/* DISTRIBUIDORES */}
        <Route path="/distribuidores" element={<Distribuidor />}>
          <Route path="agentes" element={<Agentes />} />
        </Route>

        {/* EMPRESAS */}
        <Route path="/empresas" element={<Empresas />}>
          <Route path="lista" element={<ListaEmpresas />} />
          <Route path="crear" element={<CrearEmpresa />} />
          <Route path="editar/:id" element={<EditarEmpresa />} />
          <Route path="inactivas" element={<EmpresasInactivas />} />
        </Route>

        {/* GEOGRAFICO */}
        <Route path="/geografico" element={<Geografico />}>
          <Route path="lista" element={<ListaPaises />} />
          <Route path="crear" element={<CrearPais />} />
          <Route path="editar/:id" element={<EditarPais />} />
          <Route path="inactivos" element={<PaisesInactivos />} />
        </Route>

        {/* LOGISTICA */}
        <Route path="/logistica" element={<Logistica />}>
          
          <Route path="exportaciones" element={<ExportacionesPage />} />
          <Route path="exportaciones/crear" element={<ExportacionCreate />} />
          <Route path="exportaciones/editar/:id" element={<ExportacionEdit />} />

          <Route path="items" element={<ItemsPage />} />
          <Route path="items/crear" element={<ItemCreate />} />
          <Route path="items/editar/:id" element={<ItemEdit />} />

          <Route path="documentos" element={<DocumentosPage />} />
          <Route path="documentos/crear" element={<DocumentoCreate />} />
          <Route path="documentos/editar/:id" element={<DocumentoEdit />} />
        </Route>

        {/* PRODUCTOS */}
        <Route path="/productos">
          <Route index element={<ProductosPage />} />
          <Route path="crear" element={<ProductoCreate />} />
          <Route path="editar/:id" element={<ProductoEdit />} />
        </Route>

        {/* PREDICCION IA */}
        <Route path="/prediccion">
          <Route index element={<Prediccion />} />
          <Route path="dashboard" element={<DashboardPrediccion />} />
          <Route path="entrenar" element={<EntrenarModelo />} />
          <Route path="ventas" element={<PrediccionVentas />} />
          <Route path="top-productos" element={<TopProductos />} />
        </Route>
        
        <Route path="reportes" element={<Reportes />} />

      </Route>
    </Routes>
  );
}