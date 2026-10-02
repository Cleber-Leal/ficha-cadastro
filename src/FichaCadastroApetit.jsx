import { PDFDownloadLink } from "@react-pdf/renderer";
import { useState, useCallback } from "react";
import FichaFornecedorPDF from "./FichaFornecedor";
import { MdOutlineAttachFile } from "react-icons/md";

// ─── OpenCNPJ Integration ─────────────────────────────────────────────────────

function formatCNPJ(raw) {
    return raw.replace(/\D/g, "")
        .replace(/^(\d{2})(\d)/, "$1.$2")
        .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
        .replace(/\.(\d{3})(\d)/, ".$1/$2")
        .replace(/(\d{4})(\d)/, "$1-$2")
        .slice(0, 18);
}

async function buscarCNPJ(cnpj) {
    const raw = cnpj.replace(/\D/g, "");
    if (raw.length !== 14) throw new Error("CNPJ deve ter 14 dígitos");
    const response = await fetch(`https://kitana.opencnpj.com/cnpj/${raw}`);
    if (!response.ok) throw new Error("Erro ao consultar CNPJ");
    const json = await response.json();
    return json.data;
}

function validarEmpresa(empresa) {
    if (empresa.situacaoCadastral !== "Ativa") {
        return { status: "Reprovado", motivo: `CNPJ com situação: ${empresa.situacaoCadastral}` };
    }
    if (!empresa.razaoSocial || !empresa.municipio || !empresa.uf) {
        return { status: "Pendente", motivo: "Cadastro incompleto na Receita Federal" };
    }
    const cnaePrincipal = empresa.cnaePrincipal?.codigo || "";
    const exigeIE = ["46", "47", "10", "20", "25", "28"].some(p => cnaePrincipal.startsWith(p));
    if (exigeIE) return { status: "Aprovado com Ressalva", motivo: "Necessário validar Inscrição Estadual" };
    return { status: "Aprovado", motivo: "CNPJ ativo e cadastro válido" };
}

const STATUS_COLORS = {
    "Aprovado": "#2E7D32",
    "Aprovado com Ressalva": "#E65100",
    "Reprovado": "#C62828",
    "Pendente": "#1565C0",
    "Erro": "#6A1B9A",
};

// ─── Campos Obrigatórios por Tab ──────────────────────────────────────────────
// key: campo no form | label: nome exibido no erro | tab: índice da aba
// Observação: "observacoesControle" NÃO é obrigatório (uso interno da APETIT).
const CAMPOS_OBRIGATORIOS = [
    // Tab 0 — Dados Cadastrais
    { key: "razaoSocial", label: "Razão Social", tab: 0, type: "text" },
    { key: "endereco", label: "Endereço", tab: 0, type: "text" },
    { key: "bairro", label: "Bairro", tab: 0, type: "text" },
    { key: "cep", label: "CEP", tab: 0, type: "text" },
    { key: "cidade", label: "Cidade", tab: 0, type: "text" },
    { key: "estado", label: "Estado", tab: 0, type: "text" },
    { key: "cnpj", label: "CNPJ", tab: 0, type: "text" },
    { key: "telefoneCel", label: "Telefone Celular", tab: 0, type: "text" },
    { key: "nomeComercial", label: "Nome Contato Comercial", tab: 0, type: "text" },
    { key: "cargoEmailComercial", label: "Cargo / E-mail Comercial", tab: 0, type: "text" },
    { key: "mesmoCnpj", label: "Mesmo Fornecedor c/ Mudança CNPJ?", tab: 0, type: "text" },

    // Tab 1 — Insumos e Regiões
    { key: "insumos", label: "Insumos Fornecidos (selecione ao menos 1)", tab: 1, type: "array" },
    { key: "regioes", label: "Região de Atuação (selecione ao menos 1)", tab: 1, type: "array" },

    // Tab 2 — Pagamento
    { key: "formasPagamento", label: "Forma de Pagamento (selecione ao menos 1)", tab: 2, type: "array" },
    { key: "prazo", label: "Prazo de Pagamento", tab: 2, type: "text" },
    { key: "banco", label: "Banco", tab: 2, type: "text" },
    { key: "agencia", label: "Agência", tab: 2, type: "text" },
    { key: "contaCorrente", label: "Conta Corrente", tab: 2, type: "text" },
    { key: "tipoFornecedor", label: "Tipo de Fornecedor (selecione ao menos 1)", tab: 2, type: "array" },
    { key: "tiposNF", label: "Nota Fiscal (selecione ao menos 1)", tab: 2, type: "array" },

    // Tab 3 — Resumo
    { key: "responsavel", label: "E-mail do Responsável pela Ficha", tab: 3, type: "text" },
    { key: "concordoInstrucoes", label: "Confirmação de leitura das instruções", tab: 3, type: "boolean" },
];

function validarTab(form, tabIndex) {
    const erros = [];
    CAMPOS_OBRIGATORIOS
        .filter(c => c.tab === tabIndex)
        .forEach(c => {
            const val = form[c.key];
            if (c.type === "array") {
                if (!Array.isArray(val) || val.length === 0) erros.push(c.label);
            } else if (c.type === "boolean") {
                if (!val) erros.push(c.label);
            } else {
                if (!val || String(val).trim() === "") erros.push(c.label);
            }
        });
    return erros;
}

// ─── Data from XLSX ───────────────────────────────────────────────────────────
const SETOR = ["Selecionar", "Suprimentos", "Comercial", "Jurídico", "Operação", "Marketing", "TI", "Financeiro", "Controladoria", "Industria"];
const INSUMOS = [
    "Perecíveis", "Hortifruti", "Estocáveis", "Eventos",
    "Lanchonete", "Indiretos", "Padaria", "Imobilizado",
    "Gás", "Serviços", "Outros",
];

const REGIOES = [
    "Alagoas", "Pernambuco", "Bahia", "Paraná", "Goiás",
    "Santa Catarina", "Minas Gerais", "São Paulo", "Mato Grosso",
    "CD", "Mato Grosso do Sul", "Paraíba",
];

const TIPOS_FORNECEDOR = ["Optante Simples", "Regime Normal", "Produtor Rural", "Pessoa Física"];
const FORMAS_PAGAMENTO = ["Depósito em Conta Corrente", "Boleto Bancário"];
const TIPOS_NF = ["NF-e", "NFS-e", "CT-e", "Modelo 1 (talão)", "NF Prod. Rural", "CTRC"];

const CATEGORIAS_RAW = [
    { grupo: "Alimentar", subgrupo: "Carnes", categoria: "Bovinas In Natura" },
    { grupo: "Alimentar", subgrupo: "Carnes", categoria: "Bovinas Pre Processadas" },
    { grupo: "Alimentar", subgrupo: "Carnes", categoria: "Suinas In Natura" },
    { grupo: "Alimentar", subgrupo: "Carnes", categoria: "Suinas Pre Processadas" },
    { grupo: "Alimentar", subgrupo: "Carnes", categoria: "Aves In Natura" },
    { grupo: "Alimentar", subgrupo: "Carnes", categoria: "Aves Pre Processadas" },
    { grupo: "Alimentar", subgrupo: "Carnes", categoria: "Pescados Pre Processados" },
    { grupo: "Alimentar", subgrupo: "Carnes", categoria: "Frutos do Mar" },
    { grupo: "Alimentar", subgrupo: "Carnes", categoria: "Embutidos" },
    { grupo: "Alimentar", subgrupo: "Frios / Queijos", categoria: "Frios" },
    { grupo: "Alimentar", subgrupo: "Frios / Queijos", categoria: "Queijos" },
    { grupo: "Alimentar", subgrupo: "Massas Frescas", categoria: "Massas Frescas" },
    { grupo: "Alimentar", subgrupo: "Laticínios", categoria: "Leites In Natura" },
    { grupo: "Alimentar", subgrupo: "Hortifrutigranjeiros", categoria: "Verduras / Folhas In Natura" },
    { grupo: "Alimentar", subgrupo: "Hortifrutigranjeiros", categoria: "Legumes / Tubérculos In Natura" },
    { grupo: "Alimentar", subgrupo: "Hortifrutigranjeiros", categoria: "Frutas In Natura" },
    { grupo: "Alimentar", subgrupo: "Hortifrutigranjeiros", categoria: "Ovos" },
    { grupo: "Alimentar", subgrupo: "Estocáveis", categoria: "Grãos / Cereais" },
    { grupo: "Alimentar", subgrupo: "Estocáveis", categoria: "Farinhas / Pós / Chás" },
    { grupo: "Alimentar", subgrupo: "Estocáveis", categoria: "Massas Secas" },
    { grupo: "Alimentar", subgrupo: "Estocáveis", categoria: "Condimentos / Temperos / Molhos" },
    { grupo: "Alimentar", subgrupo: "Estocáveis", categoria: "Biscoitos / Snacks" },
    { grupo: "Alimentar", subgrupo: "Estocáveis", categoria: "Doces Industrializados" },
    { grupo: "Alimentar", subgrupo: "Estocáveis", categoria: "Enlatados / Conservas" },
    { grupo: "Alimentar", subgrupo: "Estocáveis", categoria: "Açúcares / Adoçantes" },
    { grupo: "Alimentar", subgrupo: "Estocáveis", categoria: "Óleos / Margarinas" },
    { grupo: "Alimentar", subgrupo: "Estocáveis", categoria: "Café / Leite" },
    { grupo: "Alimentar", subgrupo: "Bebidas", categoria: "Sucos em Pó" },
    { grupo: "Alimentar", subgrupo: "Bebidas", categoria: "Sucos Polpa" },
    { grupo: "Alimentar", subgrupo: "Bebidas", categoria: "Refrigerantes" },
    { grupo: "Alimentar", subgrupo: "Bebidas", categoria: "Água" },
    { grupo: "Alimentar", subgrupo: "Bebidas", categoria: "Bebidas Alcoólicas" },
    { grupo: "Alimentar", subgrupo: "Lanchonete", categoria: "Balas / Bombons / Chocolates" },
    { grupo: "Alimentar", subgrupo: "Lanchonete", categoria: "Sorvetes" },
    { grupo: "Alimentar", subgrupo: "Lanchonete", categoria: "Salgados / Sanduíches / Tortas" },
    { grupo: "Alimentar", subgrupo: "Padaria", categoria: "Pães" },
    { grupo: "Alimentar", subgrupo: "Padaria", categoria: "Doces / Bolos" },
    { grupo: "Alimentar", subgrupo: "Padaria", categoria: "Kits Lanche" },
    { grupo: "Descartáveis", subgrupo: "Materiais Descartáveis", categoria: "Copo / Tampa / Canudos" },
    { grupo: "Descartáveis", subgrupo: "Materiais Descartáveis", categoria: "Talheres / Pratos / Cumbucas" },
    { grupo: "Descartáveis", subgrupo: "Materiais Descartáveis", categoria: "Guardanapos / Papéis" },
    { grupo: "Descartáveis", subgrupo: "Materiais Descartáveis", categoria: "Embalagens / Bobinas" },
    { grupo: "Descartáveis", subgrupo: "Materiais Descartáveis", categoria: "Touca / Luva / Avental" },
    { grupo: "Higiene e Limpeza", subgrupo: "Higiene e Limpeza", categoria: "Produtos Químicos" },
    { grupo: "Higiene e Limpeza", subgrupo: "Higiene e Limpeza", categoria: "Materiais de Higiene e Limpeza" },
    { grupo: "Higiene e Limpeza", subgrupo: "Higiene e Limpeza", categoria: "Sacos de Lixo" },
    { grupo: "Uniformes / EPI", subgrupo: "Uniformes", categoria: "Uniformes" },
    { grupo: "Uniformes / EPI", subgrupo: "EPI / EPC", categoria: "EPI (Equip. Proteção Individual)" },
    { grupo: "Uniformes / EPI", subgrupo: "EPI / EPC", categoria: "EPC (Equip. Proteção Coletiva)" },
    { grupo: "Ativos", subgrupo: "Utensílios / Equipamentos", categoria: "Utensílios de Cozinha" },
    { grupo: "Ativos", subgrupo: "Utensílios / Equipamentos", categoria: "Equipamentos de Cozinha" },
    { grupo: "Ativos", subgrupo: "Utensílios / Equipamentos", categoria: "Outros Equipamentos" },
    { grupo: "Materiais de Escritório / TI", subgrupo: "Escritório", categoria: "Materiais de Escritório" },
    { grupo: "Materiais de Escritório / TI", subgrupo: "Informática", categoria: "Materiais de Informática" },
    { grupo: "Despesas / Serviços", subgrupo: "Serviços", categoria: "Serv. Advocacia (17.14)" },
    { grupo: "Despesas / Serviços", subgrupo: "Serviços", categoria: "Assessoria / Consultoria (17.01)" },
    { grupo: "Despesas / Serviços", subgrupo: "Serviços", categoria: "Serv. Limpeza e Conservação (7.10)" },
    { grupo: "Despesas / Serviços", subgrupo: "Serviços", categoria: "Serv. Manutenção Equipamentos (14.01)" },
    { grupo: "Despesas / Serviços", subgrupo: "Serviços", categoria: "Serv. Transporte (26.01)" },
    { grupo: "Despesas / Serviços", subgrupo: "Serviços", categoria: "Serv. Terceirização Mão-de-Obra (17.04)" },
];

function buildHierarchy(data) {
    const map = {};
    data.forEach(({ grupo, subgrupo, categoria }) => {
        if (!map[grupo]) map[grupo] = {};
        if (!map[grupo][subgrupo]) map[grupo][subgrupo] = [];
        if (!map[grupo][subgrupo].includes(categoria)) map[grupo][subgrupo].push(categoria);
    });
    return map;
}
const HIERARCHY = buildHierarchy(CATEGORIAS_RAW);

// ─── Styles ───────────────────────────────────────────────────────────────────
const colors = {
    primary: "#C8102E",
    primaryLight: "#E8394F",
    primaryDark: "#8B0A20",
    bg: "#F8F8F8",
    card: "#FFFFFF",
    border: "#E0E0E0",
    text: "#1A1A1A",
    muted: "#6B6B6B",
    accent: "#FFF0F2",
    success: "#2E7D32",
    error: "#C62828",
    errorBg: "#FFEBEE",
    errorBorder: "#FFCDD2",
};

const s = {
    app: { fontFamily: "'Inter', 'Segoe UI', sans-serif", background: colors.bg, minHeight: "100vh", padding: "0" },
    header: {
        background: `linear-gradient(135deg, ${colors.primaryDark} 0%, ${colors.primary} 100%)`,
        color: "#fff", padding: "24px 32px", display: "flex", alignItems: "center", gap: "16px",
        boxShadow: "0 2px 12px rgba(200,16,46,0.3)", margin: "0 auto", maxWidth: "1000px"
    },
    logo: { width: 48, height: 48, background: "#fff", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
    headerTitle: { margin: 0, fontSize: 22, fontWeight: 700, letterSpacing: "-0.3px" },
    headerSub: { margin: "2px 0 0", fontSize: 13, opacity: 0.85 },
    image: { width: "50%", height: "50%" },
    nav: {
        display: "flex", gap: 0, background: "#fff", borderBottom: `2px solid ${colors.border}`,
        padding: "0 32px", overflowX: "auto", margin: "auto", maxWidth: "1000px", alignItems: "center", justifyContent: "center"
    },
    navBtn: (active) => ({
        padding: "14px 20px", border: "none", background: "transparent", cursor: "pointer",
        fontSize: 13, fontWeight: active ? 700 : 500, color: active ? colors.primary : colors.muted,
        borderBottom: active ? `2px solid ${colors.primary}` : "2px solid transparent",
        marginBottom: -2, whiteSpace: "nowrap", transition: "all .15s",
    }),
    body: { maxWidth: 900, margin: "0 auto", padding: "28px 24px" },
    section: { background: colors.card, borderRadius: 10, border: `1px solid ${colors.border}`, marginBottom: 20, overflow: "hidden" },
    sectionHeader: {
        background: colors.accent, padding: "12px 20px", borderBottom: `1px solid #f0c0c8`,
        display: "flex", alignItems: "center", gap: 8,
    },
    sectionTitle: { margin: 0, fontSize: 13, fontWeight: 700, color: colors.primaryDark, textTransform: "uppercase", letterSpacing: "0.5px" },
    sectionTitleSimplesN: { margin: 0, fontSize: 13, fontWeight: 700, color: "red", textTransform: "uppercase", letterSpacing: "0.5px" },
    sectionTitleSimplesS: { margin: 0, fontSize: 13, fontWeight: 700, color: "green", textTransform: "uppercase", letterSpacing: "0.5px" },
    sectionBody: { padding: "20px" },
    row: { display: "flex", gap: 16, marginBottom: 14, flexWrap: "wrap" },
    fieldWrap: (flex = 1) => ({ flex, minWidth: 180 }),
    label: { display: "block", fontSize: 12, fontWeight: 600, color: colors.muted, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.3px" },
    labelRequired: { display: "block", fontSize: 12, fontWeight: 600, color: colors.muted, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.3px" },
    input: {
        width: "100%", padding: "9px 12px", border: `1px solid ${colors.border}`, borderRadius: 6,
        fontSize: 14, color: colors.text, background: "#fff", boxSizing: "border-box",
        outline: "none", transition: "border-color .15s",
    },
    inputError: {
        width: "100%", padding: "9px 12px", border: `1.5px solid ${colors.error}`, borderRadius: 6,
        fontSize: 14, color: colors.text, background: colors.errorBg, boxSizing: "border-box",
        outline: "none",
    },
    textarea: {
        width: "100%", padding: "9px 12px", border: `1px solid ${colors.border}`, borderRadius: 6,
        fontSize: 14, color: colors.text, background: "#fff", boxSizing: "border-box",
        outline: "none", resize: "vertical", minHeight: 80, fontFamily: "inherit",
    },
    select: {
        width: "100%", padding: "9px 12px", border: `1px solid ${colors.border}`, borderRadius: 6,
        fontSize: 14, color: colors.text, background: "#fff", boxSizing: "border-box", cursor: "pointer",
    },
    select2: {
        width: "100%", padding: "9px 8px", border: `1px solid ${colors.border}`, borderRadius: 6,
        fontSize: 13, color: colors.text, background: "#fff", boxSizing: "border-box", cursor: "pointer",
    },
    selectError: {
        width: "100%", padding: "9px 12px", border: `1.5px solid ${colors.error}`, borderRadius: 6,
        fontSize: 14, color: colors.text, background: colors.errorBg, boxSizing: "border-box", cursor: "pointer",
    },
    checkGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: "8px 12px" },
    checkLabel: { display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: colors.text, cursor: "pointer" },
    checkbox: { width: 15, height: 15, accentColor: colors.primary, flexShrink: 0 },
    radioLabel: { display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: colors.text, cursor: "pointer" },
    instrucoes: { background: "#FFF8E1", border: "1px solid #FFE082", borderRadius: 8, padding: "16px 20px", marginBottom: 20 },
    instrTitle: { fontSize: 13, fontWeight: 700, color: "#7B5800", marginBottom: 8, textTransform: "uppercase" },
    instrItem: { fontSize: 13, color: "#5D4037", marginBottom: 6, paddingLeft: 16, position: "relative" },
    btnRow: { display: "flex", gap: 12, justifyContent: "flex-end", marginTop: 28, flexWrap: "wrap", alignItems: "center" },
    btnPrimary: {
        background: colors.primary, color: "#fff", border: "none", borderRadius: 7,
        padding: "12px 28px", fontSize: 14, fontWeight: 700, cursor: "pointer",
        boxShadow: "0 2px 8px rgba(200,16,46,0.25)", transition: "background .15s",
    },
    btnSecondary: {
        background: "#fff", color: colors.primary, border: `1.5px solid ${colors.primary}`,
        borderRadius: 7, padding: "11px 24px", fontSize: 14, fontWeight: 600, cursor: "pointer",
    },
    btnDownload: { display: "none" },
    badge: (color) => ({
        display: "inline-block", padding: "2px 8px", borderRadius: 12,
        fontSize: 11, fontWeight: 700, background: color + "20", color: color,
    }),
    successBox: {
        background: "#E8F5E9", border: "1px solid #A5D6A7", borderRadius: 10,
        padding: "32px", textAlign: "center", marginTop: 20,
    },
    // Caixa de erros de validação
    errorBox: {
        background: colors.errorBg,
        border: `1px solid ${colors.errorBorder}`,
        borderRadius: 8,
        padding: "14px 18px",
        marginBottom: 16,
    },
    errorBoxTitle: { fontSize: 13, fontWeight: 700, color: colors.error, marginBottom: 6 },
    errorItem: { fontSize: 13, color: colors.error, marginBottom: 3 },
    // Asterisco de obrigatório
    asterisk: { color: colors.error, marginLeft: 2 },
    // Contatos dinâmicos
    contatoRow: { display: "flex", gap: 12, marginBottom: 10, alignItems: "flex-end", flexWrap: "wrap" },
    btnRemoveContato: {
        background: "#fff", color: colors.error, border: `1px solid ${colors.error}`,
        borderRadius: 6, padding: "9px 14px", cursor: "pointer", fontSize: 13, height: 38, whiteSpace: "nowrap",
    },
    btnAddContato: {
        background: "#fff", color: colors.primary, border: `1.5px dashed ${colors.primary}`,
        borderRadius: 7, padding: "10px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer", marginTop: 4,
    },
    // Anexos (chips com opção de remover)
    anexoList: { display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12, width: "100%" },
    anexoChip: {
        display: "inline-flex", alignItems: "center", gap: 8,
        background: "#fff", border: `1px solid ${colors.border}`, borderRadius: 20,
        padding: "6px 8px 6px 14px", fontSize: 12, color: colors.text, maxWidth: 280,
    },
    anexoChipNome: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
    anexoChipRemove: {
        background: colors.error, color: "#fff", border: "none", borderRadius: "50%",
        width: 18, height: 18, minWidth: 18, fontSize: 12, lineHeight: "18px", cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center", padding: 0, flexShrink: 0,
    },
};

// ─── Converte File para base64 ────────────────────────────────────────────────
function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            // result é "data:image/jpeg;base64,XXXXX" — queremos só o XXXXX
            const base64 = reader.result.split(",")[1];
            resolve(base64);
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// ─── Geração de CSV ────────────────────────────────────────────────────────
function gerarCSV(form) {
    const cabecalho = [
        "CNPJ", "Razão Social", "Nome Fantasia",
        "Prazo de Pagamento", "Banco", "Agência", "Conta Corrente",
        "Forma de Pagamento", "Outros Contatos (Nome / E-mail)",
    ];
    const tipoContatoLabel = { N: "Comercial", P: "Pedido", C: "Cotacão", T: "Todos" };
    const outrosContatos = (form.contatos || [])
        .filter(c => c.nome || c.email || c.telefone)
        .map(c => {
            const tipo = tipoContatoLabel[c.tipoContato] || "";
            return `${c.nome || ""} <${c.email || ""}> [Tipo: ${tipo}; Telefone: ${c.telefone || ""}]`;
        })
        .join(" | ");
    const linha = [
        form.cnpj || "",
        form.razaoSocial || "",
        form.nomeFantasia || "",
        form.prazo || "",
        form.banco || "",
        form.agencia || "",
        form.contaCorrente || "",
        (form.formasPagamento || []).join(" / "),
        outrosContatos,
    ];

    const escapar = (campo) => {
        const str = String(campo ?? "");
        // Se contiver ; " ou quebra de linha, envolve em aspas
        if (/[;"\n]/.test(str)) {
            return `"${str.replace(/"/g, '""')}"`;
        }
        return str;
    };

    return [cabecalho, linha]
        .map(l => l.map(escapar).join(";"))
        .join("\r\n");
}

function baixarCSV(form) {
    const csv = "\uFEFF" + gerarCSV(form); // BOM garante acentuação correta no Excel
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `Ficha_${form.razaoSocial || "Fornecedor"}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}


// ─── Sub-components ───────────────────────────────────────────────────────────

function Field({ label, flex, required, children }) {
    return (
        <div style={s.fieldWrap(flex)}>
            <label style={s.label}>
                {label}
                {required && <span style={s.asterisk}>*</span>}
            </label>
            {children}
        </div>
    );
}

function TextInput({ value, onChange, placeholder, type = "text", hasError }) {
    return (
        <input
            type={type}
            value={value}
            onChange={e => onChange(e.target.value)}
            placeholder={placeholder}
            style={hasError ? s.inputError : s.input}
        />
    );
}

// Campo de texto multilinha (usado para Observações)
function TextArea({ value, onChange, placeholder, rows = 4 }) {
    return (
        <textarea
            value={value}
            onChange={e => onChange(e.target.value)}
            placeholder={placeholder}
            rows={rows}
            style={s.textarea}
        />
    );
}

function CheckGroup({ options, selected, onChange, cols, hasError }) {
    const toggle = (opt) => {
        if (selected.includes(opt)) onChange(selected.filter(x => x !== opt));
        else onChange([...selected, opt]);
    };
    return (
        <div style={{
            ...s.checkGrid,
            gridTemplateColumns: cols ? `repeat(${cols}, 1fr)` : s.checkGrid.gridTemplateColumns,
            ...(hasError ? { padding: 8, background: colors.errorBg, borderRadius: 6, border: `1.5px solid ${colors.error}` } : {})
        }}>
            {options.map(opt => (
                <label key={opt} style={s.checkLabel}>
                    <input type="checkbox" checked={selected.includes(opt)} onChange={() => toggle(opt)} style={s.checkbox} />
                    {opt}
                </label>
            ))}
        </div>
    );
}

function RadioGroup({ options, value, onChange, hasError }) {
    return (
        <div style={{
            display: "flex", gap: 20, flexWrap: "wrap",
            ...(hasError ? { padding: 8, background: colors.errorBg, borderRadius: 6, border: `1.5px solid ${colors.error}` } : {})
        }}>
            {options.map(opt => (
                <label key={opt} style={s.radioLabel}>
                    <input type="radio" checked={value === opt} onChange={() => onChange(opt)} style={s.checkbox} />
                    {opt}
                </label>
            ))}
        </div>
    );
}

// Caixa de erros exibida acima dos botões
function ErrorBox({ erros }) {
    if (!erros || erros.length === 0) return null;
    return (
        <div style={s.errorBox}>
            <div style={s.errorBoxTitle}>⚠️ Preencha os campos obrigatórios antes de continuar:</div>
            {erros.map((e, i) => (
                <div key={i} style={s.errorItem}>• {e}</div>
            ))}
        </div>
    );
}

// Linha de um "Outro Contato" dinâmico:
// Tipo de Contato + Nome + E-mail + Telefone + botão remover.
// Recebe tudo via props — não depende de nenhuma variável externa/escopo do form.
function ContatoRow({ index, contato, onChange, onRemove, podeRemover }) {
    return (
        <div style={s.contatoRow}>

            <Field label="Tipo de Contato" flex={2}>
                <select
                    value={contato.tipoContato}
                    onChange={(e) => onChange(index, "tipoContato", e.target.value)}
                    style={s.select}
                >
                    <option value="">Nenhum</option>
                    <option value="P">Pedido</option>
                    <option value="C">Cotação</option>
                    <option value="T">Financeiro</option>
                </select>
            </Field>
            <Field label={`Nome Contato ${index + 1}`} flex={2}>
                <TextInput
                    value={contato.nome}
                    onChange={(val) => onChange(index, "nome", val)}
                    placeholder="Nome completo"
                />
            </Field>
            <Field label="Cargo / E-mail" flex={2}>
                <TextInput
                    value={contato.email}
                    onChange={(val) => onChange(index, "email", val)}
                    placeholder="cargo@empresa.com"
                />
            </Field>
            <Field label="Telefone" flex={1.5}>
                <TextInput
                    value={contato.telefone}
                    onChange={(val) => onChange(index, "telefone", val)}
                    placeholder="(00) 00000-0000"
                />
            </Field>

            {podeRemover && (
                <button
                    type="button"
                    onClick={() => onRemove(index)}
                    style={s.btnRemoveContato}
                    title="Remover este contato"
                >
                    🗑 Remover
                </button>
            )}
        </div>
    );
}

// ─── TABS ─────────────────────────────────────────────────────────────────────
const TABS = ["Dados Cadastrais", "Insumos e Regiões", "Pagamento", "Resumo"];

// ─── Main Component ───────────────────────────────────────────────────────────

export default function FichaCadastroApetit() {
    const [tab, setTab] = useState(0);
    const [submitted, setSubmitted] = useState(false);
    const [cnpjStatus, setCnpjStatus] = useState(null);
    const [arquivo, setArquivo] = useState([]);
    const [anexoBase64, setAnexoBase64] = useState([]);
    const [errosValidacao, setErrosValidacao] = useState([]);
    // Rastreia quais campos foram "tocados" para highlight individual
    const [tocados, setTocados] = useState({});

    const [form, setForm] = useState({
        razaoSocial: "", nomeFantasia: "", endereco: "", bairro: "",
        cep: "", cidade: "", estado: "",
        cnpj: "", inscMunicipal: "", inscEstadual: "",
        telefoneFix: "", telefoneCel: "",
        nomeComercial: "", cargoEmailComercial: "",
        mesmoCnpj: "",
        insumos: [], regioes: [], outraUF: "",
        formasPagamento: [], prazo: "", banco: "", agencia: "", contaCorrente: "",
        tipoFornecedor: [], tiposNF: [],
        grupoSel: "", subgrupoSel: "", categoriasSel: [],
        opcaoSimples: "",
        responsavel: "",
        concordoInstrucoes: false,

        // ── Pessoas de Contato (Cotação / Pedidos / outros) ──
        // Lista dinâmica: começa com 1 contato vazio; o botão "Criar Novo Contato" adiciona mais.
        contatos: [{ nome: "", email: "", telefone: "", tipoContato: "" }],
        setor: "",

        // Campo de uso interno da APETIT — exibido na ficha em "Para Controle da APETIT"
        observacoesControle: "",
    });

    const set = (key) => (val) => {
        setForm(f => ({ ...f, [key]: val }));
        setTocados(t => ({ ...t, [key]: true }));
    };

    // Verifica se um campo tem erro E foi tocado
    const temErro = (key) => {
        if (!tocados[key]) return false;
        const campo = CAMPOS_OBRIGATORIOS.find(c => c.key === key);
        if (!campo) return false;
        const val = form[key];
        if (campo.type === "array") return !Array.isArray(val) || val.length === 0;
        if (campo.type === "boolean") return !val;
        return !val || String(val).trim() === "";
    };

    const handleCnpjChange = (val) => {
        set("cnpj")(formatCNPJ(val));
        setCnpjStatus(null);
    };

    const buscarDadosCNPJ = useCallback(async () => {
        setCnpjStatus({ loading: true });
        try {
            const empresa = await buscarCNPJ(form.cnpj);
            const validacao = validarEmpresa(empresa);
            setForm(f => ({
                ...f,
                razaoSocial: empresa.razaoSocial || "",
                nomeFantasia: empresa.nomeFantasia || "",
                endereco: [empresa.logradouro, empresa.numero, empresa.complemento].filter(Boolean).join(", "),
                bairro: empresa.bairro || "",
                cidade: empresa.municipio || "",
                estado: empresa.uf || "",
                cep: empresa.cep ? empresa.cep.replace(/\D/g, "").replace(/(\d{5})(\d{3})/, "$1-$2") : "",
                telefoneFix: empresa.telefone || "",
                email: empresa.email || "",
                naturezaJuridica: empresa.naturezaJuridica || "",
                capitalSocial: empresa.capitalSocial || "",
                opcaoSimples: empresa.opcaoSimples === "S" ? ["Sim"] : ["Não!"],
                opcaoMei: empresa.opcaoMei || "",
                dataInicioAtividades: empresa.dataInicioAtividades || "",
                socios: empresa.socios || [],
                cnaePrincipal: empresa.cnaes?.length ? empresa.cnaes[0].descricao : "",
            }));
            setCnpjStatus({ ...validacao, loading: false });
        } catch (err) {
            setCnpjStatus({ status: "Erro", motivo: err.message, loading: false });
            console.log("Erro ao buscar CNPJ:", err);
        }
    }, [form.cnpj]);

    // Troca de aba com validação
    const irParaProximaTab = () => {
        const erros = validarTab(form, tab);
        if (erros.length > 0) {
            setErrosValidacao(erros);
            // Marca todos os campos obrigatórios da tab como tocados
            const novosTocados = {};
            CAMPOS_OBRIGATORIOS.filter(c => c.tab === tab).forEach(c => { novosTocados[c.key] = true; });
            setTocados(t => ({ ...t, ...novosTocados }));
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }
        setErrosValidacao([]);
        setTab(t => t + 1);
    };

    // ── Anexos ──────────────────────────────────────────────────────────────
    const handleAnexo = async (e) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        const listaArquivos = Array.from(files);
        setArquivo(prev => [...prev, ...listaArquivos]);

        try {
            const convertidos = await Promise.all(
                listaArquivos.map(async (file) => ({
                    nome: file.name,
                    mimeType: file.type,
                    base64: await fileToBase64(file),
                }))
            );
            // Mescla corretamente: mantém os anteriores + adiciona os novos
            setAnexoBase64(prev => [...prev, ...convertidos]);
        } catch {
            setAnexoBase64([]);
        }

        // Permite selecionar o mesmo arquivo novamente depois de removê-lo
        e.target.value = "";
    };

    // Remove um anexo específico (em caso de upload errado), tanto da lista
    // de exibição (arquivo) quanto da lista usada para gerar o PDF (anexoBase64).
    const removerAnexo = (index) => {
        setArquivo(prev => prev.filter((_, i) => i !== index));
        setAnexoBase64(prev => prev.filter((_, i) => i !== index));
    };

    // ── Contatos dinâmicos ──────────────────────────────────────────────────
    const atualizarContato = (index, campo, valor) => {
        setForm(f => {
            const novosContatos = [...f.contatos];
            novosContatos[index] = { ...novosContatos[index], [campo]: valor };
            return { ...f, contatos: novosContatos };
        });
    };

    const adicionarContato = () => {
        setForm(f => ({
            ...f,
            contatos: [...f.contatos, { nome: "", email: "", telefone: "", tipoContato: "" }],
        }));
    };

    const removerContato = (index) => {
        setForm(f => ({ ...f, contatos: f.contatos.filter((_, i) => i !== index) }));
    };

    // Category selectors
    const grupos = Object.keys(HIERARCHY);
    const subgrupos = form.grupoSel ? Object.keys(HIERARCHY[form.grupoSel] || {}) : [];
    const categorias = form.grupoSel && form.subgrupoSel ? (HIERARCHY[form.grupoSel]?.[form.subgrupoSel] || []) : [];

    const toggleCategoria = (cat) => {
        const key = `${form.grupoSel} > ${form.subgrupoSel} > ${cat}`;
        set("categoriasSel")(
            form.categoriasSel.includes(key)
                ? form.categoriasSel.filter(x => x !== key)
                : [...form.categoriasSel, key]
        );
    };

    if (submitted) {
        return (
            <div style={s.app}>
                <div style={s.header}>
                    <div style={s.logo}>
                        <img style={s.image} src="/logo-red-300x150.png" alt="logo" />
                    </div>
                    <div>
                        <h1 style={s.headerTitle}>APETIT — Ficha de Cadastro</h1>
                        <p style={s.headerSub}>Grupo Dela Foods</p>
                    </div>
                </div>
                <div style={s.body}>
                    <div style={s.successBox}>
                        <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
                        <h2 style={{ color: colors.success, margin: "0 0 8px" }}>Ficha enviada com sucesso!</h2>
                        <p style={{ color: "#555", margin: "0 0 20px" }}>
                            Os dados de <strong>{form.razaoSocial || "fornecedor"}</strong> foram registrados.
                        </p>
                        <button style={s.btnPrimary} onClick={() => { setSubmitted(false); setTab(0); }}>
                            Nova Ficha
                        </button>
                    </div>
                    <div style={{ ...s.section, marginTop: 20 }}>
                        <div style={s.sectionHeader}><span style={s.sectionTitle}>📋 JSON gerado (para integração)</span></div>
                        <div style={s.sectionBody}>
                            <pre style={{ fontSize: 11, color: "#333", overflow: "auto", margin: 0, maxHeight: 340 }}>
                                {JSON.stringify(form, null, 2)}
                            </pre>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div style={s.app}>
            {/* Header */}
            <div style={s.header}>
                <div style={s.logo}>
                    <img style={s.image} src="/logo-red-300x150.png" alt="logo" />
                </div>
                <div style={{ flex: 1 }}>
                    <h1 style={s.headerTitle}>APETIT — Ficha de Inscrição Cadastral</h1>
                    <p style={s.headerSub}>Grupo Dela Foods · Data: {new Date().toLocaleDateString("pt-BR")}</p>
                </div>
                <span style={s.badge("#fff")}>{tab + 1}/{TABS.length}</span>
            </div>

            {/* Nav */}
            <nav style={s.nav}>
                {TABS.map((t, i) => (
                    <button key={t} style={s.navBtn(tab === i)} onClick={() => setTab(i)}>
                        {i + 1}. {t}
                    </button>
                ))}
            </nav>

            <div style={s.body}>

                {/* Caixa de erros global */}
                <ErrorBox erros={errosValidacao} />

                {/* ── TAB 0: Dados Cadastrais ── */}
                {tab === 0 && (
                    <>
                        <div style={s.section}>
                            <div style={s.sectionHeader}><span style={s.sectionTitle}>📄 Dados Fiscais</span></div>
                            <div style={s.sectionBody}>
                                <div style={{ ...s.row, alignItems: "flex-end" }}>
                                    <Field label="CNPJ" flex={1} required>
                                        <div style={{ display: "flex", gap: 8 }}>
                                            <input
                                                style={{ ...(temErro("cnpj") ? s.inputError : s.input), flex: 1 }}
                                                value={form.cnpj}
                                                onChange={e => handleCnpjChange(e.target.value)}
                                                placeholder="00.000.000/0000-00"
                                                maxLength={18}
                                                onKeyDown={e => e.key === "Enter" && buscarDadosCNPJ()}
                                                onBlur={() => setTocados(t => ({ ...t, cnpj: true }))}
                                            />
                                            <button
                                                onClick={buscarDadosCNPJ}
                                                disabled={cnpjStatus?.loading || form.cnpj.replace(/\D/g, "").length !== 14}
                                                style={{
                                                    padding: "9px 16px", borderRadius: 6, border: "none", cursor: "pointer",
                                                    background: colors.primary, color: "#fff", fontWeight: 700, fontSize: 13,
                                                    opacity: (cnpjStatus?.loading || form.cnpj.replace(/\D/g, "").length !== 14) ? 0.5 : 1,
                                                    whiteSpace: "nowrap", flexShrink: 0,
                                                }}
                                            >
                                                {cnpjStatus?.loading ? "⏳ Buscando..." : "🔍 Buscar"}
                                            </button>
                                        </div>
                                        {cnpjStatus && !cnpjStatus.loading && (
                                            <div style={{
                                                marginTop: 6, padding: "6px 10px", borderRadius: 5, fontSize: 12, fontWeight: 600,
                                                background: (STATUS_COLORS[cnpjStatus.status] || "#666") + "18",
                                                color: STATUS_COLORS[cnpjStatus.status] || "#666",
                                                border: "1px solid " + (STATUS_COLORS[cnpjStatus.status] || "#666") + "44",
                                            }}>
                                                {cnpjStatus.status === "Aprovado" ? "✅" : cnpjStatus.status === "Reprovado" ? "❌" : "⚠️"} {cnpjStatus.status} — {cnpjStatus.motivo}
                                            </div>
                                        )}
                                    </Field>
                                    {/* Inscrição Municipal e Estadual — NÃO obrigatórios */}
                                    <Field label="Inscrição Municipal">
                                        <TextInput value={form.inscMunicipal} onChange={set("inscMunicipal")} />
                                    </Field>
                                    <Field label="Inscrição Estadual">
                                        <TextInput value={form.inscEstadual} onChange={set("inscEstadual")} />
                                    </Field>
                                </div>
                            </div>
                        </div>
                        <div style={s.section}>
                            <div style={s.sectionHeader}><span style={s.sectionTitle}>🏢 Identificação da Empresa</span></div>
                            <div style={s.sectionBody}>
                                <div style={s.row}>
                                    <Field label="Razão Social" flex={2} required>
                                        <TextInput value={form.razaoSocial} onChange={set("razaoSocial")} hasError={temErro("razaoSocial")} />
                                    </Field>
                                    <Field label="Nome Fantasia" flex={1}>
                                        <TextInput value={form.nomeFantasia} onChange={set("nomeFantasia")} />
                                    </Field>
                                </div>
                                <div style={s.row}>
                                    <Field label="Endereço" flex={2} required>
                                        <TextInput value={form.endereco} onChange={set("endereco")} hasError={temErro("endereco")} />
                                    </Field>
                                    <Field label="Bairro" required>
                                        <TextInput value={form.bairro} onChange={set("bairro")} hasError={temErro("bairro")} />
                                    </Field>
                                </div>
                                <div style={s.row}>
                                    <Field label="CEP" required>
                                        <TextInput value={form.cep} onChange={set("cep")} placeholder="00000-000" hasError={temErro("cep")} />
                                    </Field>
                                    <Field label="Cidade" flex={2} required>
                                        <TextInput value={form.cidade} onChange={set("cidade")} hasError={temErro("cidade")} />
                                    </Field>
                                    <Field label="Estado" required>
                                        <TextInput value={form.estado} onChange={set("estado")} placeholder="UF" hasError={temErro("estado")} />
                                    </Field>
                                </div>
                            </div>
                        </div>

                        <div style={s.section}>
                            <div style={s.sectionHeader}><span style={s.sectionTitle}>📞 Contatos</span></div>
                            <div style={s.sectionBody}>
                                <div style={s.row}>
                                    <Field label="Telefone Fixo">
                                        <TextInput value={form.telefoneFix} onChange={set("telefoneFix")} placeholder="(00) 0000-0000" />
                                    </Field>
                                    <Field label="Telefone Celular" required>
                                        <TextInput value={form.telefoneCel} onChange={set("telefoneCel")} placeholder="(00) 00000-0000" hasError={temErro("telefoneCel")} />
                                    </Field>
                                </div>
                                <div style={s.row}>
                                    <Field label="Nome Contato Comercial" flex={2} required>
                                        <TextInput value={form.nomeComercial} onChange={set("nomeComercial")} hasError={temErro("nomeComercial")} />
                                    </Field>
                                    <Field label="Cargo / E-mail" flex={2} required>
                                        <TextInput value={form.cargoEmailComercial} onChange={set("cargoEmailComercial")} hasError={temErro("cargoEmailComercial")} />
                                    </Field>
                                </div>

                                {/* ── Pessoas de Contato dinâmicas (Cotação, Pedidos, etc.) ── */}
                                <div style={{ marginTop: 8, marginBottom: 18 }}>
                                    <label style={s.label}>Outras Pessoas de Contato</label>


                                    {form.contatos.map((contato, index) => (
                                        <ContatoRow
                                            key={index}
                                            index={index}
                                            contato={contato}
                                            onChange={atualizarContato}
                                            onRemove={removerContato}
                                            podeRemover={form.contatos.length > 1}
                                        />
                                    ))}

                                    <button
                                        type="button"
                                        style={s.btnAddContato}
                                        onClick={adicionarContato}
                                    >
                                        + Criar Novo Contato
                                    </button>
                                </div>

                                <div style={{ marginTop: 4 }}>
                                    <label style={s.label}>
                                        Mesmo Fornecedor com Mudança de CNPJ? <span style={s.asterisk}>*</span>
                                    </label>
                                    <RadioGroup
                                        options={["Sim", "Não"]}
                                        value={form.mesmoCnpj}
                                        onChange={set("mesmoCnpj")}
                                        hasError={temErro("mesmoCnpj")}
                                    />
                                </div>
                            </div>
                        </div>
                    </>
                )}

                {/* ── TAB 1: Insumos e Regiões ── */}
                {tab === 1 && (
                    <>
                        <div style={s.section}>
                            <div style={s.sectionHeader}><span style={s.sectionTitle}>🗂️ Setor de Origem <span style={s.asterisk}>*</span></span></div>
                            <select
                                value={form.setor}
                                onChange={(e) => setForm(f => ({ ...f, setor: e.target.value }))}
                                style={s.select}
                                required
                                hasError={temErro("setor")}
                            >
                                {SETOR.map((setor, i) => (
                                    <option key={i} value={setor}>{setor}</option>
                                ))}
                            </select>
                        </div>

                        <div style={s.section}>
                            <div style={s.sectionHeader}><span style={s.sectionTitle}>📦 Insumos Fornecidos <span style={s.asterisk}>*</span></span></div>
                            <div style={s.sectionBody}>
                                <CheckGroup
                                    options={INSUMOS}
                                    selected={form.insumos}
                                    onChange={set("insumos")}
                                    hasError={temErro("insumos")}
                                />
                                {form.insumos.includes("Outros") && (
                                    <div style={{ marginTop: 12 }}>
                                        <label style={s.label}>Especifique "Outros"</label>
                                        <input style={s.input} value={form.outrosInsumos || ""} onChange={e => setForm(f => ({ ...f, outrosInsumos: e.target.value }))} />
                                    </div>
                                )}
                            </div>
                        </div>

                        <div style={s.section}>
                            <div style={s.sectionHeader}><span style={s.sectionTitle}>🗺️ Região de Atuação <span style={s.asterisk}>*</span></span></div>
                            <div style={s.sectionBody}>
                                <CheckGroup
                                    options={REGIOES}
                                    selected={form.regioes}
                                    onChange={set("regioes")}
                                    cols={3}
                                    hasError={temErro("regioes")}
                                />
                                <div style={{ marginTop: 14 }}>
                                    <label style={s.label}>Outra UF</label>
                                    <input style={{ ...s.input, maxWidth: 360 }} value={form.outraUF} onChange={e => set("outraUF")(e.target.value)} placeholder="Especifique outra(s) UF(s)" />
                                </div>
                            </div>
                        </div>
                    </>
                )}

                {/* ── TAB 2: Pagamento ── */}
                {tab === 2 && (
                    <>
                        <div style={s.section}>
                            <div style={s.sectionHeader}><span style={s.sectionTitle}>💳 Forma de Pagamento <span style={s.asterisk}>*</span></span></div>
                            <div style={s.sectionBody}>
                                <CheckGroup
                                    options={FORMAS_PAGAMENTO}
                                    selected={form.formasPagamento}
                                    onChange={set("formasPagamento")}
                                    cols={2}
                                    hasError={temErro("formasPagamento")}
                                />
                                <div style={{ marginTop: 16 }}>
                                    <label style={s.label}>Prazo de Pagamento <span style={s.asterisk}>*</span></label>
                                    <input
                                        style={{ ...(temErro("prazo") ? s.inputError : s.input), maxWidth: 280 }}
                                        value={form.prazo}
                                        onChange={e => set("prazo")(e.target.value)}
                                        onBlur={() => setTocados(t => ({ ...t, prazo: true }))}
                                        placeholder="Ex: 30 dias"
                                    />
                                </div>
                                <div style={{ marginTop: 12, ...s.row }}>
                                    <Field label="Banco" required>
                                        <TextInput value={form.banco} onChange={set("banco")} hasError={temErro("banco")} />
                                    </Field>
                                    <Field label="Agência" required>
                                        <TextInput value={form.agencia} onChange={set("agencia")} hasError={temErro("agencia")} />
                                    </Field>
                                    <Field label="Conta Corrente" flex={2} required>
                                        <TextInput value={form.contaCorrente} onChange={set("contaCorrente")} hasError={temErro("contaCorrente")} />
                                    </Field>
                                </div>
                            </div>
                        </div>

                        <div style={s.section}>
                            <div style={s.sectionHeader}>
                                <span style={s.sectionTitle}>🏷️ Tipo de Fornecedor <span style={s.asterisk}>*</span> <span style={form.opcaoSimples == "Não!" ? s.sectionTitleSimplesN : s.sectionTitleSimplesS}>Simples: {form.opcaoSimples}</span></span>
                            </div>
                            <div style={s.sectionBody}>
                                <CheckGroup
                                    options={TIPOS_FORNECEDOR}
                                    selected={form.tipoFornecedor}
                                    onChange={set("tipoFornecedor")}
                                    cols={2}
                                    hasError={temErro("tipoFornecedor")}
                                />
                            </div>
                        </div>

                        <div style={s.section}>
                            <div style={s.sectionHeader}><span style={s.sectionTitle}>🧾 Nota Fiscal <span style={s.asterisk}>*</span></span></div>
                            <div style={s.sectionBody}>
                                <CheckGroup
                                    options={TIPOS_NF}
                                    selected={form.tiposNF}
                                    onChange={set("tiposNF")}
                                    cols={3}
                                    hasError={temErro("tiposNF")}
                                />
                            </div>
                        </div>

                        <div style={s.instrucoes}>
                            <p style={s.instrTitle}>ℹ️ Informações de Pagamento</p>
                            {[
                                "Os pagamentos são realizados apenas nos dias 01, 11 e 21  ou, em caso da unidade GPA - GESTORES PRISIONAIS ASSOCIADOS / Ribeirão das Neves - MG, dias 03 e 18 de cada mês (ou no dia útil subsequente).",
                                "O prazo de pagamento se inicia após a emissão da nota fiscal.",
                                "O Grupo Dela Foods não autoriza o desconto ou antecipação de seus títulos junto a quaisquer instituições financeiras.",
                                "O beneficiário do título deve ser OBRIGATORIAMENTE o emissor da NF.",
                            ].map((t, i) => (
                                <p key={i} style={s.instrItem}>• {t}</p>
                            ))}
                        </div>
                    </>
                )}

                {/* ── TAB 3: Resumo ── */}
                {tab === 3 && (
                    <>
                        {/* ── RESPONSÁVEL PELA FICHA ── */}
                        <div style={s.section}>
                            <div style={s.sectionHeader}><span style={s.sectionTitle}>👤 Responsável pela Ficha</span></div>
                            <div style={s.sectionBody}>
                                <Field label="E-mail do Responsável" required>
                                    <TextInput
                                        type="email"
                                        value={form.responsavel}
                                        onChange={set("responsavel")}
                                        placeholder="nome@empresa.com"
                                        hasError={temErro("responsavel")}
                                    />
                                </Field>
                            </div>
                        </div>

                        {/* ── PARA CONTROLE DA APETIT (uso interno) ── */}
                        <div style={s.section}>
                            <div style={s.sectionHeader}><span style={s.sectionTitle}>🗂️ Para Controle da APETIT</span></div>
                            <div style={s.sectionBody}>
                                <Field label="Observações">
                                    <TextArea
                                        value={form.observacoesControle}
                                        onChange={set("observacoesControle")}
                                        placeholder="Observações internas sobre o cadastro deste fornecedor..."
                                        rows={4}
                                    />
                                </Field>
                            </div>
                        </div>

                        <div style={s.instrucoes}>
                            <p style={s.instrTitle}>📋 Instruções ao Fornecedor</p>
                            {[
                                "Todas as informações aqui preenchidas são verdadeiras e poderão ser alteradas apenas mediante assinatura de uma nova ficha cadastral.",
                                "O fornecimento só está autorizado mediante envio de PEDIDO DE COMPRA, exceto para prestação de serviços.",
                                "Na nota fiscal deverá conter o número do pedido de compra e filial informado no XML e nos dados complementares.",
                                "Notas emitidas com informações divergentes (prazo, forma de pagamento, sem pedido) poderão ser recusadas.",
                                "Qualquer tratativa diferente deverá ser previamente autorizada pelo comprador da categoria negociada.",
                            ].map((t, i) => <p key={i} style={s.instrItem}>• {t}</p>)}

                            <label
                                style={{
                                    display: "flex", alignItems: "flex-start", gap: 8, marginTop: 12,
                                    padding: "10px 12px", borderRadius: 6,
                                    background: temErro("concordoInstrucoes") ? colors.errorBg : "#FFF3CD",
                                    border: temErro("concordoInstrucoes") ? `1.5px solid ${colors.error}` : "1px solid #E65100",
                                    cursor: "pointer",
                                }}
                            >
                                <input
                                    type="checkbox"
                                    checked={form.concordoInstrucoes}
                                    onChange={e => set("concordoInstrucoes")(e.target.checked)}
                                    style={{ ...s.checkbox, marginTop: 2 }}
                                />
                                <span style={{ fontSize: 13, color: "#5D4037", lineHeight: 1.4 }}>
                                    <strong>Li e concordo</strong> que os pagamentos são realizados apenas nos dias 01, 11 e 21  ou, em caso da unidade GPA - GESTORES PRISIONAIS ASSOCIADOS / Ribeirão das Neves MG, dias 03 e 18 de cada mês (ou no dia útil subsequente), com prazo iniciado após a emissão da nota fiscal, e que o Grupo Dela Foods <strong>não autoriza</strong> desconto ou antecipação de seus títulos junto a instituições financeiras — o beneficiário do título deve ser obrigatoriamente o emissor da NF.
                                    <span style={s.asterisk}>*</span>
                                </span>
                            </label>
                        </div>

                        {[
                            {
                                title: "🏢 Identificação", rows: [
                                    ["Razão Social", form.razaoSocial], ["Nome Fantasia", form.nomeFantasia],
                                    ["CNPJ", form.cnpj], ["Cidade/UF", `${form.cidade} / ${form.estado}`],
                                    ["Telefone", form.telefoneFix || form.telefoneCel],
                                ]
                            },
                            {
                                title: "📇 Pessoas de Contato", rows:
                                    form.contatos.filter(c => c.nome || c.email || c.telefone).length > 0
                                        ? form.contatos
                                            .filter(c => c.nome || c.email || c.telefone)
                                            .map((c, i) => {
                                                const tipoLabel = { N: "Comercial", P: "Pedido", C: "Cotação", T: "Todos" }[c.tipoContato] || "—";
                                                return [
                                                    `Contato ${i + 1}`,
                                                    `${c.nome || "—"} ${c.email ? `(${c.email})` : ""} · Tel: ${c.telefone || "—"} · Tipo: ${tipoLabel}`,
                                                ];
                                            })
                                        : [["Contatos", "—"]]
                            },
                            {
                                title: "📦 Insumos e Regiões", rows: [
                                    ["Insumos", form.insumos.join(", ") || "—"],
                                    ["Regiões", [...form.regioes, form.outraUF].filter(Boolean).join(", ") || "—"],
                                ]
                            },
                            {
                                title: "💳 Pagamento", rows: [
                                    ["Formas", form.formasPagamento.join(", ") || "—"],
                                    ["Prazo", form.prazo || "—"], ["Banco", form.banco || "—"],
                                    ["Tipo Fornecedor", form.tipoFornecedor[0] || "—"],
                                    ["Nota Fiscal", form.tiposNF.join(", ") || "—"],
                                ]
                            },
                        ].map(({ title, rows }) => (
                            <div key={title} style={s.section}>
                                <div style={s.sectionHeader}><span style={s.sectionTitle}>{title}</span></div>
                                <div style={s.sectionBody}>
                                    {rows.map(([k, v]) => (
                                        <div key={k} style={{ display: "flex", gap: 12, marginBottom: 8, fontSize: 13 }}>
                                            <span style={{ minWidth: 160, color: colors.muted, fontWeight: 600 }}>{k}</span>
                                            <span style={{ color: colors.text }}>{v || <em style={{ color: "#bbb" }}>não preenchido</em>}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </>
                )}

                {/* Navigation Buttons */}
                <div style={s.btnRow}>
                    {tab > 0 && (
                        <button style={s.btnSecondary} onClick={() => { setErrosValidacao([]); setTab(t => t - 1); }}>← Anterior</button>
                    )}
                    {tab < TABS.length - 1 ? (
                        <button style={s.btnPrimary} onClick={irParaProximaTab}>Próximo →</button>
                    ) : (
                        <>
                            <button style={s.btnPrimary} onClick={() => {
                                const erros = validarTab(form, 3);
                                if (erros.length > 0) {
                                    setErrosValidacao(erros);
                                    const novosTocados = {};
                                    CAMPOS_OBRIGATORIOS.filter(c => c.tab === 3).forEach(c => { novosTocados[c.key] = true; });
                                    setTocados(t => ({ ...t, ...novosTocados }));
                                    return;
                                }
                                setSubmitted(true);
                            }}>
                                ✔ Enviar Ficha
                            </button>

                            {/* Input de arquivo oculto */}
                            <input
                                style={s.btnDownload}
                                id="anexo"
                                type="file"
                                accept="image/*"
                                onChange={handleAnexo}
                                multiple
                            />
                            <label
                                htmlFor="anexo"
                                style={arquivo.length > 0 ? {
                                    background: "#fff", color: "#C8102E", border: "1px solid #C8102E",
                                    padding: "12px 20px", borderRadius: "8px", cursor: "pointer",
                                    display: "inline-flex", alignItems: "center", gap: 6, fontSize: 14, fontWeight: 600,
                                } : {
                                    background: "#C8102E", color: "#fff",
                                    padding: "12px 20px", borderRadius: "8px", cursor: "pointer",
                                    display: "inline-flex", alignItems: "center", gap: 6, fontSize: 14, fontWeight: 600,
                                }}
                            >
                                <MdOutlineAttachFile />
                                {arquivo.length > 0
                                    ? `${arquivo.length} arquivo${arquivo.length > 1 ? "s" : ""} selecionado${arquivo.length > 1 ? "s" : ""}`
                                    : "Carregar Anexo(s)"}
                            </label>
                            <button
                                style={s.btnSecondary}
                                onClick={() => baixarCSV(form)}
                                type="button"
                            >
                                📊 Baixar CSV
                            </button>

                            <PDFDownloadLink
                                document={
                                    <FichaFornecedorPDF
                                        dados={form}
                                        anexoBase64={anexoBase64}
                                    />
                                }
                                fileName={`Ficha_${form.razaoSocial || "Fornecedor"}.pdf`}
                            >
                                {({ loading }) => (
                                    <button style={s.btnPrimary}>
                                        {loading ? "Gerando PDF..." : "📄 Baixar PDF"}
                                    </button>
                                )}
                            </PDFDownloadLink>

                            {/* ── Lista de anexos com opção de remover (upload errado) ── */}
                            {arquivo.length > 0 && (
                                <div style={s.anexoList}>
                                    {arquivo.map((file, idx) => (
                                        <span key={`${file.name}-${idx}`} style={s.anexoChip}>
                                            <span style={s.anexoChipNome} title={file.name}>{file.name}</span>
                                            <button
                                                type="button"
                                                onClick={() => removerAnexo(idx)}
                                                style={s.anexoChipRemove}
                                                title="Remover este anexo"
                                            >
                                                ×
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
