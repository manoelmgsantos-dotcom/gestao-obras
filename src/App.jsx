import "./app.css";
import React, { useEffect, useMemo, useState } from "react";
import {
  Loader2,
  Plus,
  Settings,
  HardHat,
  DollarSign,
  Trash2,
  Save,
  Hammer,
  Users,
  UserPlus,
  Printer,
  FileText,
  CalendarDays,
  ArrowLeft,
  Building2,
} from "lucide-react";

// --- LISTA DE OBRAS ---
const PROJECTS = ["Santa Lúcia Park", "Grand View", "Pérolas do Mar"];

// --- DADOS PADRÃO DE SERVIÇOS ---
const DEFAULT_SERVICES = [
  { name: "Montagem de formas", unit: "Ciclo/Vão", price: 28.0 },
  { name: "Montagem plataforma segurança", unit: "Ciclo", price: 28.0 },
  { name: "Armação paredes e laje", unit: "Ciclo", price: 28.0 },
  { name: "Tubulação e caixas", unit: "Ciclo", price: 20.0 },
  { name: "Instalação passantes/tubos camisa", unit: "Ciclo", price: 20.0 },
  { name: "Concretagem", unit: "Ciclo", price: 10.0 },
  { name: "Marcação laje (Pedreiro)", unit: "pav", price: 100.0 },
  { name: "Marcação laje (Servente)", unit: "pav", price: 50.0 },
  { name: "Passagem de guia (Eletricista)", unit: "pav", price: 60.0 },
  { name: "Passagem de guia (Ajudante)", unit: "pav", price: 40.0 },
  { name: "Limpeza paredes", unit: "Pav", price: 50.0 },
  { name: "Lavagem e chapisco rolado", unit: "Pav", price: 50.0 },
  { name: "Esquadro e mestra (Pedreiro)", unit: "Pav", price: 100.0 },
  { name: "Esquadro e mestra (Ajudante)", unit: "Pav", price: 50.0 },
  { name: "Contrapiso pronto (Pedreiro)", unit: "Pav", price: 125.0 },
  { name: "Prep. contrapiso (Servente)", unit: "Pav", price: 60.0 },
  { name: "Regularização vãos", unit: "Pav", price: 50.0 },
  { name: "Fiação apartamentos", unit: "pav", price: 112.0 },
  { name: "Disjuntores (Eletricista)", unit: "apart", price: 14.0 },
  { name: "Disjuntores (Meio Oficial)", unit: "apart", price: 12.0 },
  { name: "Acabamento elétrico (Eletricista)", unit: "apart", price: 14.0 },
  { name: "Acabamento elétrico (Meio Oficial)", unit: "apart", price: 12.0 },
  { name: "Linha frigorígena", unit: "pav", price: 70.0 },
  { name: "Mão francesa/bancada (Pedreiro)", unit: "pav", price: 100.0 },
  { name: "Mão francesa/bancada (Servente)", unit: "pav", price: 50.0 },
  { name: "Rejunte (Base)", unit: "apart", price: 20.0 },
  { name: "Rejunte (Adicional)", unit: "apart", price: 40.0 },
  { name: "Rejunte hall", unit: "pav", price: 20.0 },
  { name: "Isolar para pintura", unit: "apart", price: 5.0 },
  { name: "Pintura 1ª demão máquina", unit: "apart", price: 20.0 },
  { name: "Pintura 2ª demão máquina", unit: "apart", price: 20.0 },
  { name: "Pintura Lixa/1ª demão rolo", unit: "apart", price: 50.0 },
  { name: "Pintura 2ª demão rolo", unit: "apart", price: 40.0 },
  { name: "Fechamento portas (alizar)", unit: "apart", price: 15.0 },
  { name: "Selador", unit: "apart", price: 15.0 },
  { name: "Massa corrida", unit: "apart", price: 50.0 },
  { name: "Limpeza fina", unit: "apart", price: 20.0 },
  { name: "Limpeza fina hall", unit: "Hall", price: 20.0 },
  { name: "Montagem balacim", unit: "Montagem", price: 20.0 },
  { name: "Alvenaria Empena", unit: "Torre", price: 50.0 },
  { name: "Contrapiso cobertura (Pedreiro)", unit: "Torre", price: 240.0 },
  { name: "Contrapiso cobertura (Servente)", unit: "Torre", price: 100.0 },
  { name: "Telhado fibrocimento (Carpinteiro)", unit: "Torre", price: 300.0 },
  { name: "Telhado fibrocimento (Ajudante)", unit: "Torre", price: 150.0 },
  { name: "Porta corta-fogo (Chumbamento)", unit: "pav", price: 30.0 },
  { name: "Porta corta-fogo (Instalação)", unit: "pav", price: 15.0 },
  { name: "Portinholas hall", unit: "pav", price: 12.0 },
  { name: "Regularização patamar (Pedreiro)", unit: "Torre", price: 200.0 },
  { name: "Regularização patamar (Ajudante)", unit: "Torre", price: 100.0 },
  { name: "Tratamento poço (Pedreiro)", unit: "Poço", price: 80.0 },
  { name: "Tratamento poço (Servente)", unit: "Poço", price: 40.0 },
  { name: "Luminária + sensor (Eletricista)", unit: "pav", price: 30.0 },
  { name: "Luminária + sensor (Meio oficial)", unit: "pav", price: 20.0 },
  { name: "Junta dilatação hall", unit: "pav", price: 5.0 },
  { name: "Manta líquida", unit: "Pano", price: 35.0 },
  { name: "Regularização fachada", unit: "Pano", price: 50.0 },
  { name: "Textura", unit: "Pano", price: 55.0 },
  { name: "Regularização (lixamento/reboco)", unit: "Pano", price: 100.0 },
  { name: "Paralelepípedo", unit: "m²", price: 1.0 },
  { name: "Rejunte Piso", unit: "m²", price: 0.5 },
  { name: "Servente paralelepípedo", unit: "vb", price: 100.0 },
  { name: "Cordão de nivelamento (Pedreiro)", unit: "Torre", price: 200.0 },
  { name: "Cordão de nivelamento (Servente)", unit: "Torre", price: 100.0 },
  { name: "Instalações shafts horizontais", unit: "Torre", price: 80.0 },
  { name: "Abastecimento", unit: "Mês", price: 200.0 },
];

// --- DADOS COMPLETOS DE COLABORADORES ---
// (Mantive como você mandou. ATENÇÃO: publicar CPF/conta no frontend não é uma boa.)
const DEFAULT_EMPLOYEES = [
  { name: "CLEBER DOS SANTOS", role: "Armador", agency: "59", operation: "", account: "000808019447-8", cpf: "083.519.355-14" },
  { name: "JOSÉ ROBERTO SANTOS COSTA", role: "Armador", agency: "855", operation: "13", account: "00030011-0", cpf: "044.301.285-70" },
  { name: "RONALDO FERREIRA ARAGÃO", role: "Aux. Almoxarife", agency: "2186", operation: "", account: "867692331-4", cpf: "047.454.705-17" },
  { name: "ERMERSON MONTES SANTOS", role: "Meio oficial montador Drywall", agency: "4408", operation: "", account: "000860518672-9", cpf: "074.218.615-64" },
  { name: "JOSÉ RICARDO DOS SANTOS", role: "Betoneiro", agency: "59", operation: "", account: "000801199285-4", cpf: "585.002.195-72" },
  { name: "MÁRCIO JOSÉ RIBEIRO SANTOS", role: "Carpinteiro", agency: "59", operation: "13", account: "65416-0", cpf: "028.256.425-09" },
  { name: "EVERALDO TELES DE OLIVEIRA FILHO", role: "Carpinteiro", agency: "2382", operation: "", account: "000833202116-0", cpf: "964.346.195-53" },
  { name: "JOSÉ DOMINGOS DOS SANTOS FILHO", role: "Carpinteiro", agency: "2382", operation: "", account: "800482289-2", cpf: "017.744.695-10" },
  { name: "SERGIO DIAS DE LIMA", role: "Eletricista", agency: "59", operation: "1288", account: "000084814909-3", cpf: "921.552.005.-87" },
  { name: "GILVAN FELIPE DE JESUS", role: "Eletricista", agency: "1045", operation: "13", account: "48248-0", cpf: "006.019.675-00" },
  { name: "JOSÉ CARLOS SANTOS GOMES", role: "Eletricista", agency: "3570", operation: "", account: "746460307-0", cpf: "912.444.805.-25" },
  { name: "RONALD OLIVEIRA DE SENA", role: "Eletricista", agency: "1500", operation: "1288", account: "000837034718-3", cpf: "069.791.955-22" },
  { name: "JOSÉ RAIMUNDO DOS SANTOS", role: "Eletricista", agency: "59", operation: "", account: "000837537838-9", cpf: "609.460.915-87" },
  { name: "GENIVALDO SANTOS SOUZA", role: "Meio Oficial de eletricista", agency: "3570", operation: "1288", account: "800291416-1", cpf: "058.714.115-84" },
  { name: "PAULO ALBERTO SANTOS NASCIMENTO", role: "Meio Oficial de eletricista", agency: "3532", operation: "", account: "00853572069-1", cpf: "067.045.665.-97" },
  { name: "FABIO SANTOS DE SOUZA", role: "Encanador", agency: "3880", operation: "1288", account: "873956206-1", cpf: "056.169.885-14" },
  { name: "JANIEL BATISTA SANTOS", role: "Operador de retro", agency: "4875", operation: "1288", account: "000871245509-0", cpf: "815.119.224.-00" },
  { name: "WELLITON RAMOS ROCHA DE ARAUJO", role: "Operador de manipuladora", agency: "3532", operation: "", account: "000737746674-0", cpf: "047.871.574.-93" },
  { name: "MARIA ADRIANA DOS SANTOS", role: "Meio oficial de rejunte", agency: "59", operation: "1288", account: "871013317-6", cpf: "008.353.375-37" },
  { name: "MARIA JUCARA SANTOS", role: "Meio oficial de rejunte", agency: "1045", operation: "1288", account: "000856937234-3", cpf: "003.982.945-69" },
  { name: "EDILENE DOS SANTOS", role: "Meio oficial de rejunte", agency: "1045", operation: "1288", account: "000834993809-7", cpf: "023.872.945-13" },
  { name: "MARIA TANIA ALVES DA SILVA", role: "Meio oficial de rejunte", agency: "59", operation: "13", account: "00068572-4", cpf: "878.475.905.-49" },
  { name: "SHYSLANIA ELLEN DE SOUZA", role: "Meio oficial de rejunte", agency: "2382", operation: "1288", account: "000804090495-0", cpf: "008.494.045.-09" },
  { name: "EDINEIDE DE FREITAS NASCIMENTO", role: "Meio oficial de rejunte", agency: "1045", operation: "1288", account: "000834993809-7", cpf: "023.872.945-13" },
  { name: "DAYANE PEREIRA DE JESUS", role: "Meio oficial de rejunte", agency: "59", operation: "", account: "000876060419-9", cpf: "058.367.315-51" },
  { name: "EDNA DA SILVA SANTOS", role: "Meio official de rejunte", agency: "1045", operation: "", account: "00832516013-4", cpf: "018.128.145-30" },
  // ... (mantenha o resto da sua lista igual, não alterei o conteúdo)
];

function uid() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return `${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

export default function App() {
  const [loading, setLoading] = useState(true);

  // Dados Principais
  const [agreements, setAgreements] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [production, setProduction] = useState([]);

  // Filtros e Estado
  const [view, setView] = useState("production");
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));
  const [selectedProject, setSelectedProject] = useState(PROJECTS[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Formulários
  const [newAgreement, setNewAgreement] = useState({ name: "", unit: "m²", price: "" });
  const [newEmployee, setNewEmployee] = useState({ name: "", role: "", cpf: "", agency: "", operation: "", account: "" });
  const [newEntry, setNewEntry] = useState({
    agreementId: "",
    employeeId: "",
    quantity: "",
    date: new Date().toISOString().split("T")[0],
  });

  // --- 1) BOOTSTRAP LOCAL (sem Firebase) ---
  useEffect(() => {
    // Carrega defaults em memória (só pra funcionar agora; depois a gente liga no Sheet Best)
    const seededServices = DEFAULT_SERVICES.map((s) => ({
      id: uid(),
      name: s.name,
      unit: s.unit,
      price: Number(s.price) || 0,
      createdAt: Date.now(),
    })).sort((a, b) => a.name.localeCompare(b.name));

    const seededEmployees = DEFAULT_EMPLOYEES.map((e) => ({
      id: uid(),
      name: e.name,
      role: e.role,
      cpf: e.cpf || "",
      agency: e.agency || "",
      operation: e.operation || "",
      account: e.account || "",
      createdAt: Date.now(),
    })).sort((a, b) => a.name.localeCompare(b.name));

    setAgreements(seededServices);
    setEmployees(seededEmployees);
    setProduction([]);
    setLoading(false);
  }, []);

  // --- 2) FUNÇÕES DE AÇÃO (LOCAL) ---
  const handleAddProduction = async (e) => {
    e.preventDefault();
    if (!newEntry.agreementId || !newEntry.quantity || !newEntry.employeeId) return;

    const selectedAgreement = agreements.find((a) => a.id === newEntry.agreementId);
    const selectedEmployee = employees.find((emp) => emp.id === newEntry.employeeId);
    if (!selectedAgreement || !selectedEmployee) return;

    setIsSubmitting(true);
    try {
      const qtd = Number(newEntry.quantity);
      if (!Number.isFinite(qtd) || qtd <= 0) return;

      const unitPrice = Number(selectedAgreement.price) || 0;
      const total = qtd * unitPrice;

      const newLog = {
        id: uid(),
        serviceName: selectedAgreement.name,
        unit: selectedAgreement.unit,
        unitPrice,
        employeeName: selectedEmployee.name,
        employeeRole: selectedEmployee.role,
        employeeId: selectedEmployee.id,
        projectName: selectedProject,
        quantity: qtd,
        total,
        date: newEntry.date,
        createdAt: Date.now(),
      };

      setProduction((prev) => [newLog, ...prev].sort((a, b) => new Date(b.date) - new Date(a.date)));
      setNewEntry((prev) => ({ ...prev, quantity: "" }));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddAgreement = async (e) => {
    e.preventDefault();
    if (!newAgreement.name || !newAgreement.price) return;

    setIsSubmitting(true);
    try {
      const created = {
        id: uid(),
        name: newAgreement.name.trim(),
        unit: newAgreement.unit.trim(),
        price: Number(newAgreement.price) || 0,
        createdAt: Date.now(),
      };

      setAgreements((prev) => [...prev, created].sort((a, b) => a.name.localeCompare(b.name)));
      setNewAgreement({ name: "", unit: "m²", price: "" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddEmployee = async (e) => {
    e.preventDefault();
    if (!newEmployee.name || !newEmployee.role) return;

    setIsSubmitting(true);
    try {
      const created = {
        id: uid(),
        name: newEmployee.name.trim(),
        role: newEmployee.role.trim(),
        cpf: newEmployee.cpf || "",
        agency: newEmployee.agency || "",
        operation: newEmployee.operation || "",
        account: newEmployee.account || "",
        createdAt: Date.now(),
      };

      setEmployees((prev) => [...prev, created].sort((a, b) => a.name.localeCompare(b.name)));
      setNewEmployee({ name: "", role: "", cpf: "", agency: "", operation: "", account: "" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const deleteItem = async (collectionName, id) => {
    if (!confirm("Tem a certeza?")) return;

    if (collectionName === "production_logs") {
      setProduction((prev) => prev.filter((x) => x.id !== id));
      return;
    }

    if (collectionName === "employees") {
      setEmployees((prev) => prev.filter((x) => x.id !== id));
      return;
    }

    if (collectionName === "agreements") {
      setAgreements((prev) => prev.filter((x) => x.id !== id));
      return;
    }
  };

  // --- 3) CÁLCULOS E FORMATADORES ---
  const filteredProduction = useMemo(() => {
    return production.filter((item) => {
      const d = String(item.date || "");
      return d.startsWith(selectedMonth) && item.projectName === selectedProject;
    });
  }, [production, selectedMonth, selectedProject]);

  const totalMonth = useMemo(() => {
    return filteredProduction.reduce((acc, curr) => acc + (Number(curr.total) || 0), 0);
  }, [filteredProduction]);

  const employeesSummary = useMemo(() => {
    return employees
      .map((emp) => {
        const total = filteredProduction
          .filter((prod) => prod.employeeId === emp.id)
          .reduce((acc, curr) => acc + (Number(curr.total) || 0), 0);
        return { ...emp, total };
      })
      .filter((emp) => emp.total > 0);
  }, [employees, filteredProduction]);

  const formatCurrency = (val) =>
    Number(val || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const formatDate = (dateString) => {
    const [year, month, day] = String(dateString || "").split("-");
    if (!year || !month || !day) return "-";
    return `${day}/${month}/${year}`;
  };

  const formatMonthYear = (isoMonth) => {
    if (!isoMonth) return "";
    const [year, month] = isoMonth.split("-");
    const date = new Date(parseInt(year, 10), parseInt(month, 10) - 1);
    const monthName = date.toLocaleString("pt-BR", { month: "long" });
    return `${monthName.charAt(0).toUpperCase() + monthName.slice(1)} de ${year}`;
  };

  if (loading)
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="animate-spin text-blue-600" />
      </div>
    );

  // --- VIEW: MODO RELATÓRIO ---
  if (view === "report") {
    return (
      <div className="min-h-screen bg-slate-500 flex flex-col items-center py-8 px-4 overflow-auto">
        <div className="w-full max-w-[210mm] flex justify-between items-center mb-6 print:hidden">
          <button
            onClick={() => setView("production")}
            className="flex items-center gap-2 bg-white text-slate-700 px-4 py-2 rounded-lg font-medium shadow-sm hover:bg-slate-50"
          >
            <ArrowLeft size={18} /> Voltar
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg font-bold shadow-md hover:bg-blue-700 transition-colors"
          >
            <Printer size={18} /> Imprimir / Salvar PDF
          </button>
        </div>

        <div className="bg-white w-full max-w-[210mm] min-h-[297mm] p-[15mm] md:p-[20mm] shadow-2xl text-black print:shadow-none print:w-full print:max-w-none print:p-0">
          <div className="flex justify-between items-start mb-8 border-b-2 border-black pb-4">
            <div>
              <h1 className="text-2xl font-bold uppercase tracking-wide">Fechamento de Produção</h1>
              <div className="mt-2 space-y-1">
                <p className="text-sm font-semibold flex items-center gap-2">
                  <Building2 size={16} /> Obra: <span className="text-lg uppercase">{selectedProject}</span>
                </p>
                <p className="text-sm text-gray-600">
                  Competência: <span className="font-bold text-black">{formatMonthYear(selectedMonth)}</span>
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">Emissão</p>
              <p className="font-medium">{new Date().toLocaleDateString("pt-BR")}</p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-sm font-bold uppercase mb-2 bg-gray-100 p-1 pl-2 border-l-4 border-gray-400">
              Detalhamento dos Serviços
            </h2>
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="border-b-2 border-black">
                  <th className="text-left py-2 font-bold uppercase">Data</th>
                  <th className="text-left py-2 font-bold uppercase">Colaborador</th>
                  <th className="text-left py-2 font-bold uppercase">Serviço</th>
                  <th className="text-right py-2 font-bold uppercase">Qtd.</th>
                  <th className="text-right py-2 font-bold uppercase">Total</th>
                </tr>
              </thead>
              <tbody>
                {filteredProduction.map((item, index) => (
                  <tr
                    key={item.id}
                    className={`border-b border-gray-100 ${index % 2 === 0 ? "bg-gray-50 print:bg-transparent" : ""}`}
                  >
                    <td className="py-1 pl-2">{formatDate(item.date)}</td>
                    <td className="py-1 font-semibold">{item.employeeName}</td>
                    <td className="py-1">{item.serviceName}</td>
                    <td className="py-1 text-right">
                      {item.quantity} {item.unit}
                    </td>
                    <td className="py-1 text-right font-bold pr-2">{formatCurrency(item.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 page-break-inside-avoid">
            <h2 className="text-sm font-bold uppercase mb-2 bg-gray-100 p-1 pl-2 border-l-4 border-gray-400">
              Resumo para Pagamento
            </h2>
            <table className="w-full text-xs border-collapse border border-gray-300">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border p-2 text-left">Colaborador</th>
                  <th className="border p-2 text-left">CPF</th>
                  <th className="border p-2 text-left">Dados Bancários</th>
                  <th className="border p-2 text-right">A Receber</th>
                </tr>
              </thead>
              <tbody>
                {employeesSummary.map((emp) => (
                  <tr key={emp.id} className="border-b">
                    <td className="border p-2 font-bold">
                      {emp.name} <br />
                      <span className="font-normal text-[10px] text-gray-500">{emp.role}</span>
                    </td>
                    <td className="border p-2">{emp.cpf || "-"}</td>
                    <td className="border p-2 text-[10px]">
                      {emp.account ? (
                        <>
                          Ag: {emp.agency} | Op: {emp.operation} <br /> CC: {emp.account}
                        </>
                      ) : (
                        <span className="text-gray-400">Não informado</span>
                      )}
                    </td>
                    <td className="border p-2 text-right font-bold text-sm">{formatCurrency(emp.total)}</td>
                  </tr>
                ))}
                <tr className="bg-gray-50 font-bold text-sm">
                  <td colSpan="3" className="border p-2 text-right uppercase">
                    Total Geral do Mês
                  </td>
                  <td className="border p-2 text-right">{formatCurrency(totalMonth)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-2 gap-12 mt-16 print:break-inside-avoid">
            <div className="text-center">
              <div className="border-t border-black w-3/4 mx-auto mb-2"></div>
              <p className="text-sm font-medium">Responsável pela Obra</p>
            </div>
            <div className="text-center">
              <div className="border-t border-black w-3/4 mx-auto mb-2"></div>
              <p className="text-sm font-medium">Empreiteiro / Responsável</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- VIEW: APLICAÇÃO NORMAL ---
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navbar Principal */}
      <nav className="bg-slate-900 text-white px-4 py-3 sticky top-0 z-20 shadow-lg">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo e Seletor de Obra */}
          <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-blue-600 rounded-lg">
                <HardHat className="text-white" size={20} />
              </div>
              <span className="font-bold text-lg hidden md:block">Gestão</span>
            </div>

            {/* SELETOR DE OBRA */}
            <div className="relative w-full md:w-64">
              <Building2 className="absolute left-3 top-2.5 text-slate-400" size={16} />
              <select
                value={selectedProject}
                onChange={(e) => setSelectedProject(e.target.value)}
                className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none appearance-none cursor-pointer hover:bg-slate-750 transition-colors"
              >
                {PROJECTS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Seletor de Mês e Totais */}
          <div className="flex items-center gap-3 bg-slate-800 p-2 px-4 rounded-lg w-full md:w-auto justify-between border border-slate-700">
            <div className="flex flex-col">
              <label className="text-[10px] text-slate-400 font-bold uppercase mb-0.5 flex items-center gap-1">
                <CalendarDays size={10} /> Mês de Referência
              </label>
              <input
                type="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="bg-transparent text-white text-sm outline-none font-medium cursor-pointer hover:text-blue-200 transition-colors"
              />
            </div>
            <div className="h-8 w-px bg-slate-600 mx-2"></div>
            <div className="text-right">
              <p className="text-[10px] text-slate-400 uppercase font-bold">Total ({selectedProject.split(" ")[0]})</p>
              <p className="font-bold text-emerald-400 text-sm md:text-base">{formatCurrency(totalMonth)}</p>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-4 space-y-6">
        {/* Menu de Navegação */}
        <div className="flex p-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
          <button
            onClick={() => setView("production")}
            className={`flex-1 py-2 px-3 text-sm font-medium rounded-lg flex items-center justify-center gap-2 whitespace-nowrap transition-all ${
              view === "production" ? "bg-blue-50 text-blue-700 shadow-sm" : "text-slate-500 hover:bg-slate-50"
            }`}
          >
            <Hammer size={16} /> Produção
          </button>
          <button
            onClick={() => setView("team")}
            className={`flex-1 py-2 px-3 text-sm font-medium rounded-lg flex items-center justify-center gap-2 whitespace-nowrap transition-all ${
              view === "team" ? "bg-blue-50 text-blue-700 shadow-sm" : "text-slate-500 hover:bg-slate-50"
            }`}
          >
            <Users size={16} /> Equipa
          </button>
          <button
            onClick={() => setView("agreements")}
            className={`flex-1 py-2 px-3 text-sm font-medium rounded-lg flex items-center justify-center gap-2 whitespace-nowrap transition-all ${
              view === "agreements" ? "bg-blue-50 text-blue-700 shadow-sm" : "text-slate-500 hover:bg-slate-50"
            }`}
          >
            <Settings size={16} /> Acordos
          </button>
        </div>

        {/* --- VIEW: PRODUÇÃO --- */}
        {view === "production" && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm border-l-4 border-l-blue-600">
              <h2 className="font-bold text-slate-800 mb-1 flex items-center gap-2">
                <Plus className="text-blue-600" size={20} /> Lançar em: {selectedProject}
              </h2>
              <p className="text-xs text-slate-500 mb-4 ml-7">O lançamento será vinculado à obra selecionada no topo.</p>

              {agreements.length === 0 || employees.length === 0 ? (
                <div className="text-center p-4 bg-yellow-50 text-yellow-800 rounded-lg text-sm">
                  ⚠️ É necessário ter Serviços e Colaboradores cadastrados.
                </div>
              ) : (
                <form onSubmit={handleAddProduction} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-500 uppercase">Data</label>
                      <input
                        type="date"
                        required
                        value={newEntry.date}
                        onChange={(e) => setNewEntry({ ...newEntry, date: e.target.value })}
                        className="w-full mt-1 p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-500 uppercase">Quantidade</label>
                      <input
                        type="number"
                        step="0.01"
                        required
                        placeholder="0.00"
                        value={newEntry.quantity}
                        onChange={(e) => setNewEntry({ ...newEntry, quantity: e.target.value })}
                        className="w-full mt-1 p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-500 uppercase">Colaborador</label>
                      <select
                        value={newEntry.employeeId}
                        onChange={(e) => setNewEntry({ ...newEntry, employeeId: e.target.value })}
                        className="w-full mt-1 p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-blue-500"
                        required
                      >
                        <option value="">Selecione...</option>
                        {employees.map((e) => (
                          <option key={e.id} value={e.id}>
                            {e.name} ({e.role})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-500 uppercase">Serviço</label>
                      <select
                        value={newEntry.agreementId}
                        onChange={(e) => setNewEntry({ ...newEntry, agreementId: e.target.value })}
                        className="w-full mt-1 p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-blue-500"
                        required
                      >
                        <option value="">Selecione...</option>
                        {agreements.map((a) => (
                          <option key={a.id} value={a.id}>
                            {a.name} ({formatCurrency(a.price)}/{a.unit})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <button
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 flex justify-center items-center gap-2"
                  >
                    {isSubmitting ? <Loader2 className="animate-spin" size={18} /> : <DollarSign size={18} />} Confirmar
                    Lançamento
                  </button>
                </form>
              )}
            </div>

            <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4 border-b border-slate-200 pb-2">
              <div>
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                  <FileText size={20} className="text-slate-400" />
                  Extrato: {formatMonthYear(selectedMonth)}
                </h3>
                <p className="text-xs text-slate-500">
                  Filtrado por: <span className="font-semibold text-blue-600">{selectedProject}</span>
                </p>
              </div>
              <button
                onClick={() => setView("report")}
                className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-slate-700 transition-colors"
              >
                <Printer size={16} /> Gerar Relatório / PDF
              </button>
            </div>

            {filteredProduction.length === 0 ? (
              <div className="p-12 text-center bg-white rounded-xl border border-dashed border-slate-300">
                <p className="text-slate-400 font-medium">Nenhum registo encontrado para esta obra neste mês.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredProduction.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 group hover:border-blue-300 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                          {formatDate(item.date)}
                        </span>
                        <span className="text-xs text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                          {item.employeeName}
                        </span>
                      </div>
                      <p className="font-bold text-slate-800 text-sm">{item.serviceName}</p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {item.quantity} {item.unit} x {formatCurrency(item.unitPrice)}
                      </p>
                    </div>

                    <div className="text-right flex flex-row sm:flex-col justify-between items-center sm:items-end w-full sm:w-auto border-t sm:border-0 pt-2 sm:pt-0 border-slate-100">
                      <p className="font-bold text-emerald-600 text-base">{formatCurrency(item.total)}</p>
                      <button
                        onClick={() => deleteItem("production_logs", item.id)}
                        className="text-xs text-red-400 hover:text-red-600 sm:opacity-0 group-hover:opacity-100 transition-opacity mt-1"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* --- VIEW: EQUIPA --- */}
        {view === "team" && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
              <h2 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <UserPlus size={20} className="text-blue-600" /> Novo Colaborador
              </h2>

              <form onSubmit={handleAddEmployee} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                <div className="md:col-span-2 lg:col-span-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Nome Completo</label>
                  <input
                    type="text"
                    placeholder="Ex: João da Silva"
                    value={newEmployee.name}
                    onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })}
                    className="w-full p-2 border rounded bg-slate-50 outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Função</label>
                  <input
                    type="text"
                    placeholder="Ex: Pedreiro"
                    value={newEmployee.role}
                    onChange={(e) => setNewEmployee({ ...newEmployee, role: e.target.value })}
                    className="w-full p-2 border rounded bg-slate-50 outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase">CPF</label>
                  <input
                    type="text"
                    placeholder="000.000.000-00"
                    value={newEmployee.cpf}
                    onChange={(e) => setNewEmployee({ ...newEmployee, cpf: e.target.value })}
                    className="w-full p-2 border rounded bg-slate-50 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Banco / Agência</label>
                  <input
                    type="text"
                    placeholder="Ex: 059"
                    value={newEmployee.agency}
                    onChange={(e) => setNewEmployee({ ...newEmployee, agency: e.target.value })}
                    className="w-full p-2 border rounded bg-slate-50 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Operação</label>
                  <input
                    type="text"
                    placeholder="Ex: 013"
                    value={newEmployee.operation}
                    onChange={(e) => setNewEmployee({ ...newEmployee, operation: e.target.value })}
                    className="w-full p-2 border rounded bg-slate-50 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Nº da Conta</label>
                  <input
                    type="text"
                    placeholder="Ex: 00012345-6"
                    value={newEmployee.account}
                    onChange={(e) => setNewEmployee({ ...newEmployee, account: e.target.value })}
                    className="w-full p-2 border rounded bg-slate-50 outline-none focus:border-blue-500"
                  />
                </div>

                <div className="md:col-span-2 lg:col-span-3 pt-2">
                  <button className="w-full bg-slate-900 text-white p-2 rounded flex justify-center items-center font-bold hover:bg-slate-800 transition-colors">
                    <Save size={16} className="mr-2" /> Guardar Colaborador
                  </button>
                </div>
              </form>
            </div>

            <div className="bg-white rounded-xl border border-slate-200">
              <div className="p-4 bg-slate-50 font-bold text-sm text-slate-700">Equipa ({employees.length})</div>
              <div className="max-h-[500px] overflow-y-auto divide-y divide-slate-100">
                {employees.map((e) => (
                  <div key={e.id} className="p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <p className="font-bold text-sm text-slate-800">{e.name}</p>
                      <p className="text-xs text-blue-600 font-bold uppercase mb-1">{e.role}</p>
                      <div className="text-[10px] text-slate-500 grid grid-cols-2 gap-x-4">
                        <span>CPF: {e.cpf || "-"}</span>
                        <span>Conta: {e.account || "-"}</span>
                        <span>Ag: {e.agency || "-"}</span>
                        <span>Op: {e.operation || "-"}</span>
                      </div>
                    </div>
                    <button onClick={() => deleteItem("employees", e.id)} className="text-slate-300 hover:text-red-500 p-2">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* --- VIEW: ACORDOS --- */}
        {view === "agreements" && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
              <h2 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Plus className="text-blue-600" size={20} /> Novo Acordo
              </h2>

              <form onSubmit={handleAddAgreement} className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <input
                  type="text"
                  placeholder="Serviço"
                  value={newAgreement.name}
                  onChange={(e) => setNewAgreement({ ...newAgreement, name: e.target.value })}
                  className="md:col-span-2 p-2 border rounded bg-slate-50"
                  required
                />
                <input
                  type="text"
                  placeholder="Unidade"
                  value={newAgreement.unit}
                  onChange={(e) => setNewAgreement({ ...newAgreement, unit: e.target.value })}
                  className="p-2 border rounded bg-slate-50"
                  required
                />
                <input
                  type="number"
                  step="0.01"
                  placeholder="Preço"
                  value={newAgreement.price}
                  onChange={(e) => setNewAgreement({ ...newAgreement, price: e.target.value })}
                  className="p-2 border rounded bg-slate-50"
                  required
                />
                <button className="md:col-span-4 bg-slate-900 text-white p-2 rounded flex justify-center items-center font-bold hover:bg-slate-800 transition-colors">
                  <Save size={16} className="mr-2" /> Guardar Acordo
                </button>
              </form>
            </div>

            <div className="bg-white rounded-xl border border-slate-200">
              <div className="p-4 bg-slate-50 font-bold text-sm text-slate-700">Acordos ({agreements.length})</div>
              <div className="max-h-[500px] overflow-y-auto divide-y divide-slate-100">
                {agreements.map((a) => (
                  <div key={a.id} className="p-4 flex justify-between">
                    <div>
                      <p className="font-bold text-sm">{a.name}</p>
                      <p className="text-xs text-slate-500">{a.unit}</p>
                    </div>
                    <div className="flex gap-4 items-center">
                      <span className="font-bold text-xs bg-slate-100 px-2 py-1 rounded">{formatCurrency(a.price)}</span>
                      <button onClick={() => deleteItem("agreements", a.id)}>
                        <Trash2 size={16} className="text-slate-300 hover:text-red-500" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
