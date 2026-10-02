import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
} from "@react-pdf/renderer";

// ── Paleta ──────────────────────────────────────────────────────────────────
const RED = "#C8102E";
const DARK_RED = "#8B0A20";
const LIGHT_RED = "#FFF0F2";
const BORDER = "#CCCCCC";
const LABEL_BG = "#F2F2F2";
const WHITE = "#FFFFFF";
const BLACK = "#1A1A1A";
const MUTED = "#555555";
const YELLOW_BG = "#FFFDE7";

// ── Estilos ──────────────────────────────────────────────────────────────────
const s = StyleSheet.create({
  page: {
    fontFamily: "Helvetica",
    fontSize: 7,
    color: BLACK,
    paddingTop: 12,
    paddingBottom: 22,
    paddingHorizontal: 16,
    backgroundColor: WHITE,
  },

  // Cabeçalho
  headerBar: {
    backgroundColor: RED,
    borderRadius: 3,
    paddingVertical: 5,
    paddingHorizontal: 10,
    marginBottom: 4,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerTitle: {
    color: WHITE,
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 0.3,
  },
  headerSub: {
    color: "#FFCCCC",
    fontSize: 7,
    marginTop: 1,
  },
  headerRight: {
    alignItems: "flex-end",
  },
  headerDate: {
    color: WHITE,
    fontSize: 7,
  },
  headerDateVal: {
    color: WHITE,
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    marginTop: 1,
  },

  // Seções
  sectionWrap: {
    marginBottom: 3,
    border: `1pt solid ${BORDER}`,
    borderRadius: 2,
    overflow: "hidden",
  },
  sectionHeader: {
    backgroundColor: RED,
    paddingVertical: 2.5,
    paddingHorizontal: 6,
  },
  sectionHeaderText: {
    color: WHITE,
    fontFamily: "Helvetica-Bold",
    fontSize: 6.5,
    textTransform: "uppercase",
    letterSpacing: 0.3,
  },
  sectionBody: {
    paddingHorizontal: 6,
    paddingVertical: 4,
    backgroundColor: WHITE,
  },

  // Linhas de campos
  row: {
    flexDirection: "row",
    marginBottom: 3,
    gap: 5,
  },
  fieldWrap: {
    flex: 1,
  },
  fieldLabel: {
    fontSize: 5.5,
    color: MUTED,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    marginBottom: 1,
  },
  fieldBox: {
    borderBottom: `0.75pt solid ${BORDER}`,
    paddingBottom: 1,
    minHeight: 11,
  },
  fieldValue: {
    fontSize: 7,
    color: BLACK,
  },
  fieldEmpty: {
    fontSize: 7,
    color: "#CCCCCC",
    fontStyle: "italic",
  },

  // Checkboxes
  checkGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 2,
  },
  checkItem: {
    flexDirection: "row",
    alignItems: "center",
    width: "30%",
    marginBottom: 2,
  },
  checkItemWide: {
    flexDirection: "row",
    alignItems: "center",
    width: "46%",
    marginBottom: 2,
  },
  checkbox: {
    width: 7,
    height: 7,
    border: `0.75pt solid ${BORDER}`,
    borderRadius: 1,
    marginRight: 3,
    backgroundColor: WHITE,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  checkboxChecked: {
    backgroundColor: RED,
    borderColor: DARK_RED,
  },
  checkmark: {
    color: WHITE,
    fontSize: 5,
    fontFamily: "Helvetica-Bold",
    lineHeight: 1,
  },
  checkLabel: {
    fontSize: 6.5,
    color: BLACK,
    flexShrink: 1,
  },

  // Dois blocos lado a lado (Insumos | Regiões)
  twoCol: {
    flexDirection: "row",
    gap: 4,
    marginBottom: 3,
  },
  colBlock: {
    flex: 1,
    border: `1pt solid ${BORDER}`,
    borderRadius: 2,
    overflow: "hidden",
  },

  // Pagamento + Tipo Fornecedor + NF lado a lado
  threeCol: {
    flexDirection: "row",
    gap: 4,
    marginBottom: 3,
  },

  // Instrução
  instrucBox: {
    border: `0.75pt solid #FFD54F`,
    backgroundColor: YELLOW_BG,
    borderRadius: 2,
    padding: 5,
    marginBottom: 3,
  },
  instrucTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 6,
    color: "#7B5800",
    textTransform: "uppercase",
    marginBottom: 2,
  },
  instrucItem: {
    fontSize: 6,
    color: "#5D4037",
    marginBottom: 1.5,
    lineHeight: 1.3,
  },
  instrucDestaque: {
    backgroundColor: "#f3ef07",
    borderLeft: "2pt solid #E65100",
    borderRadius: 2,
    paddingVertical: 3,
    paddingHorizontal: 5,
    marginTop: 2,
    marginBottom: 2,
  },
  instrucDestaqueText: {
    fontSize: 6,
    color: "#7B3800",
    fontFamily: "Helvetica-Bold",
    lineHeight: 1.35,
  },

  // Controle Apetit
  controleBox: {
    border: `0.75pt solid ${BORDER}`,
    borderRadius: 2,
    backgroundColor: LABEL_BG,
    padding: 4,
    marginBottom: 3,
  },
  controleTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 6,
    color: DARK_RED,
    textTransform: "uppercase",
    marginBottom: 3,
  },
  controleRow: {
    flexDirection: "row",
    gap: 5,
  },
  controleField: {
    flex: 1,
  },
  // Observações — bloco de largura total abaixo da linha de controle
  controleObsWrap: {
    marginTop: 4,
  },
  controleObsBox: {
    borderBottom: `0.75pt solid ${BORDER}`,
    paddingBottom: 2,
    minHeight: 22,
  },

  // Pessoas de Contato (dinâmico)
  contatoRowPdf: {
    flexDirection: "row",
    marginBottom: 3,
    gap: 5,
  },
  contatoEmpty: {
    fontSize: 6.5,
    color: "#CCCCCC",
    fontStyle: "italic",
  },

  // Categorias
  catSection: {
    marginBottom: 3,
    border: `1pt solid ${BORDER}`,
    borderRadius: 2,
    overflow: "hidden",
  },
  catTag: {
    backgroundColor: LIGHT_RED,
    borderRadius: 2,
    paddingHorizontal: 4,
    paddingVertical: 1.5,
    marginRight: 2,
    marginBottom: 2,
  },
  catTagText: {
    fontSize: 6,
    color: DARK_RED,
    fontFamily: "Helvetica-Bold",
  },
  catEmpty: {
    fontSize: 6.5,
    color: "#CCCCCC",
    fontStyle: "italic",
  },
  catTagsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  // Assinatura
  signatureSection: {
    flexDirection: "row",
    gap: 14,
    marginTop: 5,
  },
  signatureBox: {
    flex: 1,
    borderTop: `0.75pt solid ${BLACK}`,
    paddingTop: 3,
    alignItems: "center",
  },
  signatureLabel: {
    fontSize: 6,
    color: MUTED,
    textAlign: "center",
  },

  // Rodapé
  footer: {
    position: "absolute",
    bottom: 8,
    left: 16,
    right: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTop: `0.5pt solid ${BORDER}`,
    paddingTop: 3,
  },
  footerText: {
    fontSize: 6,
    color: "#AAAAAA",
  },
  footerRed: {
    fontSize: 6,
    color: RED,
    fontFamily: "Helvetica-Bold",
  },

  // Página de Anexo
  anexoPage: {
    fontFamily: "Helvetica",
    fontSize: 7,
    color: BLACK,
    paddingTop: 12,
    paddingBottom: 22,
    paddingHorizontal: 16,
    backgroundColor: WHITE,
  },
  anexoTitle: {
    color: WHITE,
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
  },
  anexoImage: {
    width: "100%",
    objectFit: "contain",
    marginTop: 8,
    borderRadius: 3,
    border: `0.75pt solid ${BORDER}`,
  },
});

// ── Helpers ──────────────────────────────────────────────────────────────────
function Field({ label, value, flex }) {
  return (
    <View style={[s.fieldWrap, flex ? { flex } : {}]}>
      <Text style={s.fieldLabel}>{label}</Text>
      <View style={s.fieldBox}>
        {value ? (
          <Text style={s.fieldValue}>{value}</Text>
        ) : (
          <Text style={s.fieldEmpty}>—</Text>
        )}
      </View>
    </View>
  );
}

function Checkbox({ label, checked, wide }) {
  return (
    <View style={wide ? s.checkItemWide : s.checkItem}>
      <View style={[s.checkbox, checked && s.checkboxChecked]}>
        {checked && <Text style={s.checkmark}>✓</Text>}
      </View>
      <Text style={s.checkLabel}>{label}</Text>
    </View>
  );
}

function SectionHeader({ title }) {
  return (
    <View style={s.sectionHeader}>
      <Text style={s.sectionHeaderText}>{title}</Text>
    </View>
  );
}



// ── Componente Principal ──────────────────────────────────────────────────────
export default function FichaFornecedorPDF({ dados, anexoBase64 = [] }) {
  const d = dados || {};
  const today = new Date().toLocaleDateString("pt-BR");

  const isChecked = (arr, val) => Array.isArray(arr) && arr.includes(val);

  // Extrai só o nome da categoria (último segmento após ">")
  const categorias = (d.categoriasSel || []).map((c) => {
    const parts = c.split(" > ");
    return { full: c, cat: parts[2] || c, grupo: parts[0] || "" };
  });

  // Pessoas de Contato — lista dinâmica preenchida no formulário (aba Dados Cadastrais)
  const contatosPreenchidos = (d.contatos || []).filter(
    (c) => (c?.nome && c.nome.trim()) || (c?.email && c.email.trim()) || (c?.telefone && c.telefone.trim())
  );

  return (
    <Document title={`${d.razaoSocial || "Fornecedor"} - ${d.cnpj ? d.cnpj.replace(/\D/g, "") : ""}`}>
      <Page size="A4" style={s.page}>

        {/* ── CABEÇALHO ── */}
        <View style={s.headerBar}>
          <View>
            <Text style={s.headerTitle}>FICHA DE INSCRIÇÃO CADASTRAL</Text>
            <Text style={s.headerSub}>Grupo Dela Foods · APETIT Serviços de Alimentação</Text>
          </View>
          <View style={s.headerRight}>
            <Text style={s.headerDate}>Responsável: {d.responsavel || "—"}</Text>
            <Text style={s.headerDate}>Data de emissão</Text>
            <Text style={s.headerDateVal}>{today}</Text>
          </View>
        </View>

        {/* ── IDENTIFICAÇÃO DA EMPRESA ── */}
        <View style={s.sectionWrap}>
          <SectionHeader title="Identificação da Empresa" />
          <View style={s.sectionBody}>
            <View style={s.row}>
              <Field label="Razão Social" value={d.razaoSocial} flex={3} />
              <Field label="Nome Fantasia" value={d.nomeFantasia} flex={2} />
            </View>
            <View style={s.row}>
              <Field label="Endereço" value={d.endereco} flex={3} />
              <Field label="Bairro" value={d.bairro} flex={1.5} />
            </View>
            <View style={s.row}>
              <Field label="CEP" value={d.cep} flex={1} />
              <Field label="Cidade" value={d.cidade} flex={2} />
              <Field label="Estado" value={d.estado} flex={0.8} />
            </View>
          </View>
        </View>

        {/* ── DADOS FISCAIS ── */}
        <View style={s.sectionWrap}>
          <SectionHeader title="Dados Fiscais" />
          <View style={s.sectionBody}>
            <View style={s.row}>
              <Field label="CNPJ" value={d.cnpj} flex={1.5} />
              <Field label="Inscrição Municipal" value={d.inscMunicipal} flex={1.5} />
              <Field label="Inscrição Estadual" value={d.inscEstadual} flex={1.5} />
            </View>
            <View style={s.row}>
              <Field label="CNAE Principal" value={d.cnaePrincipal} flex={1} />
            </View>
          </View>
        </View>

        {/* ── CONTATOS ── */}
        <View style={s.sectionWrap}>
          <SectionHeader title="Contatos" />
          <View style={s.sectionBody}>
            <View style={s.row}>
              <Field label="Telefone Fixo" value={d.telefoneFix} flex={1} />
              <Field label="Telefone Celular" value={d.telefoneCel} flex={1} />
              <Field label="Nome Contato Comercial" value={d.nomeComercial} flex={1.5} />
              <Field label="Cargo / E-mail Comercial" value={d.cargoEmailComercial} flex={1.5} />
            </View>
            <View style={s.row}>
              <View style={[s.fieldWrap, { flex: 1 }]}>
                <Text style={s.fieldLabel}>Mesmo Fornecedor com Mudança de CNPJ?</Text>
                <View style={s.fieldBox}>
                  <Text style={s.fieldValue}>{d.mesmoCnpj || "—"}</Text>
                </View>
              </View>
            </View>

            {/* ── Outras Pessoas de Contato (dinâmico: Cotação, Pedidos, etc.) ── */}
            <View style={{ marginTop: 3, paddingTop: 3, borderTop: `0.5pt solid ${BORDER}` }}>
              <Text style={[s.fieldLabel, { marginBottom: 2 }]}>Outras Pessoas de Contato</Text>
              {contatosPreenchidos.length > 0 ? (
                contatosPreenchidos.map((c, i) => {
                  const tipoLabel = { N: "Comercial", P: "Pedido", C: "Cotacao", T: "Todos" }[c.tipoContato] || "—";
                  return (
                    <View key={i} style={s.contatoRowPdf}>
                      <Field label={`Nome Contato ${i + 1}`} value={c.nome} flex={1.5} />
                      <Field label="Cargo / E-mail" value={c.email} flex={1.5} />
                      <Field label="Telefone" value={c.telefone} flex={1} />
                      <Field label="Tipo de Contato" value={tipoLabel} flex={1} />
                    </View>
                  );
                })
              ) : (
                <Text style={s.contatoEmpty}>Nenhum contato adicional informado</Text>
              )}
            </View>
          </View>
        </View>

        {/* ── SETOR DE ORIGEM ── */}
        <View style={s.sectionWrap}>
          <SectionHeader title="Setor de Origem" />
          <View style={s.sectionBody}>
            <View style={s.row}>
              <Field label="Setor" value={d.setor} flex={1} />
            </View>
          </View>
        </View>

        {/* ── INSUMOS | REGIÕES ── */}
        <View style={s.twoCol}>
          {/* Insumos */}
          <View style={s.colBlock}>
            <SectionHeader title="Insumos Fornecidos" />
            <View style={[s.sectionBody]}>
              <View style={s.checkGrid}>
                {["Perecíveis", "Hortifruti", "Estocáveis", "Eventos",
                  "Lanchonete", "Indiretos", "Padaria", "Imobilizado",
                  "Gás", "Serviços", "Outros"].map((item) => (
                    <Checkbox
                      key={item}
                      label={item}
                      checked={isChecked(d.insumos, item)}
                    />
                  ))}
              </View>
              {d.outrosInsumos ? (
                <View style={{ marginTop: 3 }}>
                  <Text style={[s.fieldLabel, { marginBottom: 1 }]}>Outros:</Text>
                  <Text style={s.fieldValue}>{d.outrosInsumos}</Text>
                </View>
              ) : null}
            </View>
          </View>

          {/* Regiões */}
          <View style={s.colBlock}>
            <SectionHeader title="Região de Atuação" />
            <View style={s.sectionBody}>
              <View style={s.checkGrid}>
                {["Alagoas", "Pernambuco", "Bahia", "Paraná", "Goiás",
                  "Santa Catarina", "Minas Gerais", "São Paulo",
                  "Mato Grosso", "CD", "Mato Grosso do Sul", "Paraíba"].map((r) => (
                    <Checkbox
                      key={r}
                      label={r}
                      checked={isChecked(d.regioes, r)}
                    />
                  ))}
              </View>
              {d.outraUF ? (
                <View style={{ marginTop: 3 }}>
                  <Text style={[s.fieldLabel, { marginBottom: 1 }]}>Outra UF:</Text>
                  <Text style={s.fieldValue}>{d.outraUF}</Text>
                </View>
              ) : null}
            </View>
          </View>
        </View>

        {/* ── PAGAMENTO | TIPO FORNECEDOR | NOTA FISCAL ── */}
        <View style={s.threeCol}>
          {/* Pagamento */}
          <View style={[s.colBlock, { flex: 2 }]}>
            <SectionHeader title="Pagamento" />
            <View style={s.sectionBody}>
              <View style={{ flexDirection: "row", gap: 8, marginBottom: 5 }}>
                <Checkbox
                  label="Depósito em Conta Corrente"
                  checked={isChecked(d.formasPagamento, "Depósito em Conta Corrente")}
                  wide
                />
                <Checkbox
                  label="Boleto Bancário"
                  checked={isChecked(d.formasPagamento, "Boleto Bancário")}
                  wide
                />
              </View>
              <View style={[s.row, { marginBottom: 3 }]}>
                <Field label="Prazo de Pagamento" value={d.prazo} flex={1} />
              </View>
              <View style={s.row}>
                <Field label="Banco" value={d.banco} flex={1} />
                <Field label="Agência" value={d.agencia} flex={1} />
              </View>
              <View style={s.row}>
                <Field label="Conta Corrente" value={d.contaCorrente} flex={1} />
              </View>
            </View>
          </View>

          {/* Tipo de Fornecedor */}
          <View style={[s.colBlock, { flex: 1.2 }]}>
            <SectionHeader title="Tipo de Fornecedor" />
            <View style={s.sectionBody}>
              {["Optante Simples", "Regime Normal", "Produtor Rural", "Pessoa Física"].map((t) => (
                <View key={t} style={[s.checkItem, { width: "100%", marginBottom: 4 }]}>
                  <View style={[s.checkbox, isChecked(d.tipoFornecedor, t) && s.checkboxChecked]}>
                    {isChecked(d.tipoFornecedor, t) && <Text style={s.checkmark}>✓</Text>}
                  </View>
                  <Text style={s.checkLabel}>{t}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Nota Fiscal */}
          <View style={[s.colBlock, { flex: 1 }]}>
            <SectionHeader title="Nota Fiscal" />
            <View style={s.sectionBody}>
              {["NF-e", "NFS-e", "CT-e", "Modelo 1 (talão)", "NF Prod. Rural", "CTRC"].map((nf) => (
                <View key={nf} style={[s.checkItem, { width: "100%", marginBottom: 4 }]}>
                  <View style={[s.checkbox, isChecked(d.tiposNF, nf) && s.checkboxChecked]}>
                    {isChecked(d.tiposNF, nf) && <Text style={s.checkmark}>✓</Text>}
                  </View>
                  <Text style={s.checkLabel}>{nf}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* ── CATEGORIAS ── */}
        <View style={s.catSection}>
          <SectionHeader title="Categoria de Produtos" />
          <View style={s.sectionBody}>
            {categorias.length > 0 ? (
              <View style={s.catTagsWrap}>
                {categorias.map((c, i) => (
                  <View key={i} style={s.catTag}>
                    <Text style={s.catTagText}>{c.cat}</Text>
                    <Text style={{ fontSize: 6, color: MUTED }}>{c.grupo}</Text>
                  </View>
                ))}
              </View>
            ) : (
              <Text style={s.catEmpty}>Nenhuma categoria selecionada</Text>
            )}
          </View>
        </View>

        {/* ── PARA CONTROLE DA APETIT ── */}
        <View style={s.controleBox}>
          <Text style={s.controleTitle}>Para Controle da APETIT</Text>
          <View style={s.controleRow}>
            <View style={s.controleField}>
              <Text style={s.fieldLabel}>Responsável pelo Cadastro</Text>
              <View style={s.fieldBox}>
                <Text style={s.fieldValue}>{d.responsavel || "—"}</Text>
              </View>
            </View>
            <View style={s.controleField}>
              <Text style={s.fieldLabel}>Data de Cadastro</Text>
              <View style={s.fieldBox}>
                <Text style={s.fieldValue}>{today}</Text>
              </View>
            </View>
            <View style={s.controleField}>
              <Text style={s.fieldLabel}>Status</Text>
              <View style={s.fieldBox} />
            </View>
          </View>
          {/* Observações — campo de texto de largura total, preenchido pelo formulário */}
          <View style={s.controleObsWrap}>
            <Text style={s.fieldLabel}>Observações</Text>
            <View style={s.controleObsBox}>
              {d.observacoesControle ? (
                <Text style={s.fieldValue}>{d.observacoesControle}</Text>
              ) : (
                <Text style={s.fieldEmpty}>—</Text>
              )}
            </View>
          </View>
        </View>

        {/* ── INSTRUÇÕES AO FORNECEDOR ── */}
        <View style={s.instrucBox}>
          <Text style={s.instrucTitle}>Instruções ao Fornecedor</Text>
          {[
            "Todas as informações aqui preenchidas são verdadeiras e poderão ser alteradas apenas mediante assinatura de uma nova ficha cadastral.",
            "O fornecimento só está autorizado mediante envio de PEDIDO DE COMPRA, exceto para categoria de prestação de serviços.",
            "Na nota fiscal deverá conter o número do pedido de compra e filial informado no XML e nos dados complementares da nota.",
            "Notas emitidas com informações divergentes (prazo, forma de pagamento, sem pedido) poderão ser recusadas.",
            "Qualquer tratativa diferente daqui acordada deverá ser previamente autorizada pelo comprador da categoria negociada.",
          ].map((txt, i) => (
            <Text key={i} style={s.instrucItem}>{"• " + txt}</Text>
          ))}

          <View style={s.instrucDestaque}>
            <Text style={s.instrucDestaqueText}>
              {"• Os pagamentos são realizados apenas nos dias 01, 11 e 21, ou, em caso da unidade GPA - GESTORES PRISIONAIS ASSOCIADOS / Ribeirão das Neves MG, dias 03 e 18 de cada mês (ou no dia útil subsequente), decorrido o prazo acordado. O prazo se inicia após a emissão da nota fiscal."}
            </Text>
          </View>
          <View style={[s.instrucDestaque, { marginBottom: 0 }]}>
            <Text style={s.instrucDestaqueText}>
              {"• O Grupo Dela Foods não autoriza o desconto ou antecipação de seus títulos junto a quaisquer instituições financeiras. O beneficiário do título deve ser OBRIGATORIAMENTE o emissor da NF."}
            </Text>
          </View>
        </View>

        {/* ── ASSINATURAS ── */}
        <View style={s.signatureSection}>
          <View style={s.signatureBox}>
            <Text style={s.signatureLabel}>Assinatura do Representante Legal do Fornecedor</Text>
          </View>
          <View style={s.signatureBox}>
            <Text style={s.signatureLabel}>Assinatura / Carimbo APETIT</Text>
          </View>
        </View>

        {/* ── RODAPÉ ── */}
        <View style={s.footer} fixed>
          <Text style={s.footerText}>
            {d.razaoSocial ? `${d.razaoSocial} · CNPJ ${d.cnpj}` : "Grupo Dela Foods · APETIT Serviços de Alimentação"}
          </Text>
          <Text style={s.footerRed}>FICHA CADASTRAL DE FORNECEDOR</Text>
        </View>

      </Page>

      {/* ── PÁGINAS DE ANEXO (uma para cada arquivo) ── */}
      {anexoBase64.map((anexo, index) => (
        <Page key={index} size="A4" style={s.anexoPage}>
          {/* Cabeçalho da página de anexo */}
          <View style={[s.headerBar, { marginBottom: 10 }]}>
            <View>
              <Text style={s.headerTitle}>
                ANEXO {index + 1} DE {anexoBase64.length}
              </Text>
              <Text style={s.headerSub}>
                {d.razaoSocial || "Fornecedor"} · CNPJ {d.cnpj || "—"} · {anexo.nome || ""}
              </Text>
            </View>
            <View style={s.headerRight}>
              <Text style={s.headerDate}>Data de emissão</Text>
              <Text style={s.headerDateVal}>{today}</Text>
            </View>
          </View>

          {/* Imagem anexada */}
          <Image
            style={s.anexoImage}
            src={`data:${anexo.mimeType || "image/jpeg"};base64,${anexo.base64}`}
          />

          {/* Rodapé da página de anexo */}
          <View style={s.footer} fixed>
            <Text style={s.footerText}>
              {d.razaoSocial ? `${d.razaoSocial} · CNPJ ${d.cnpj}` : "Grupo Dela Foods · APETIT Serviços de Alimentação"}
            </Text>
            <Text style={s.footerRed}>ANEXO — FICHA CADASTRAL</Text>
          </View>
        </Page>
      ))}

    </Document>
  );
}
