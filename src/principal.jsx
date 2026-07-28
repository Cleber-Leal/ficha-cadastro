// import {
//   Document,
//   Page,
//   Text,
//   View,
//   StyleSheet,
//   Font,
// } from "@react-pdf/renderer";

// // ── Paleta ──────────────────────────────────────────────────────────────────
// const RED = "#C8102E";
// const DARK_RED = "#8B0A20";
// const LIGHT_RED = "#FFF0F2";
// const BORDER = "#CCCCCC";
// const LABEL_BG = "#F2F2F2";
// const WHITE = "#FFFFFF";
// const BLACK = "#1A1A1A";
// const MUTED = "#555555";
// const YELLOW_BG = "#FFFDE7";

// // ── Estilos ──────────────────────────────────────────────────────────────────
// const s = StyleSheet.create({
//   page: {
//     fontFamily: "Helvetica",
//     fontSize: 7,
//     color: BLACK,
//     paddingTop: 12,
//     paddingBottom: 22,
//     paddingHorizontal: 16,
//     backgroundColor: WHITE,
//   },

//   // Cabeçalho
//   headerBar: {
//     backgroundColor: RED,
//     borderRadius: 3,
//     paddingVertical: 5,
//     paddingHorizontal: 10,
//     marginBottom: 4,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//   },
//   headerTitle: {
//     color: WHITE,
//     fontSize: 11,
//     fontFamily: "Helvetica-Bold",
//     letterSpacing: 0.3,
//   },
//   headerSub: {
//     color: "#FFCCCC",
//     fontSize: 7,
//     marginTop: 1,
//   },
//   headerRight: {
//     alignItems: "flex-end",
//   },
//   headerDate: {
//     color: WHITE,
//     fontSize: 7,
//   },
//   headerDateVal: {
//     color: WHITE,
//     fontSize: 8,
//     fontFamily: "Helvetica-Bold",
//     marginTop: 1,
//   },

//   // Seções
//   sectionWrap: {
//     marginBottom: 3,
//     border: `1pt solid ${BORDER}`,
//     borderRadius: 2,
//     overflow: "hidden",
//   },
//   sectionHeader: {
//     backgroundColor: RED,
//     paddingVertical: 2.5,
//     paddingHorizontal: 6,
//   },
//   sectionHeaderText: {
//     color: WHITE,
//     fontFamily: "Helvetica-Bold",
//     fontSize: 6.5,
//     textTransform: "uppercase",
//     letterSpacing: 0.3,
//   },
//   sectionBody: {
//     paddingHorizontal: 6,
//     paddingVertical: 4,
//     backgroundColor: WHITE,
//   },

//   // Linhas de campos
//   row: {
//     flexDirection: "row",
//     marginBottom: 3,
//     gap: 5,
//   },
//   fieldWrap: {
//     flex: 1,
//   },
//   fieldLabel: {
//     fontSize: 5.5,
//     color: MUTED,
//     fontFamily: "Helvetica-Bold",
//     textTransform: "uppercase",
//     marginBottom: 1,
//   },
//   fieldBox: {
//     borderBottom: `0.75pt solid ${BORDER}`,
//     paddingBottom: 1,
//     minHeight: 11,
//   },
//   fieldValue: {
//     fontSize: 7,
//     color: BLACK,
//   },
//   fieldEmpty: {
//     fontSize: 7,
//     color: "#CCCCCC",
//     fontStyle: "italic",
//   },

//   // Checkboxes
//   checkGrid: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     gap: 2,
//   },
//   checkItem: {
//     flexDirection: "row",
//     alignItems: "center",
//     width: "30%",
//     marginBottom: 2,
//   },
//   checkItemWide: {
//     flexDirection: "row",
//     alignItems: "center",
//     width: "46%",
//     marginBottom: 2,
//   },
//   checkbox: {
//     width: 7,
//     height: 7,
//     border: `0.75pt solid ${BORDER}`,
//     borderRadius: 1,
//     marginRight: 3,
//     backgroundColor: WHITE,
//     alignItems: "center",
//     justifyContent: "center",
//     flexShrink: 0,
//   },
//   checkboxChecked: {
//     backgroundColor: RED,
//     borderColor: DARK_RED,
//   },
//   checkmark: {
//     color: WHITE,
//     fontSize: 5,
//     fontFamily: "Helvetica-Bold",
//     lineHeight: 1,
//   },
//   checkLabel: {
//     fontSize: 6.5,
//     color: BLACK,
//     flexShrink: 1,
//   },

//   // Dois blocos lado a lado (Insumos | Regiões)
//   twoCol: {
//     flexDirection: "row",
//     gap: 4,
//     marginBottom: 3,
//   },
//   colBlock: {
//     flex: 1,
//     border: `1pt solid ${BORDER}`,
//     borderRadius: 2,
//     overflow: "hidden",
//   },

//   // Pagamento + Tipo Fornecedor + NF lado a lado
//   threeCol: {
//     flexDirection: "row",
//     gap: 4,
//     marginBottom: 3,
//   },

//   // Instrução
//   instrucBox: {
//     border: `0.75pt solid #FFD54F`,
//     backgroundColor: YELLOW_BG,
//     borderRadius: 2,
//     padding: 5,
//     marginBottom: 3,
//   },
//   instrucTitle: {
//     fontFamily: "Helvetica-Bold",
//     fontSize: 6,
//     color: "#7B5800",
//     textTransform: "uppercase",
//     marginBottom: 2,
//   },
//   instrucItem: {
//     fontSize: 6,
//     color: "#5D4037",
//     marginBottom: 1.5,
//     lineHeight: 1.3,
//   },
//   instrucDestaque: {
//     backgroundColor: "#FFF3CD",
//     borderLeft: "2pt solid #E65100",
//     borderRadius: 2,
//     paddingVertical: 3,
//     paddingHorizontal: 5,
//     marginTop: 2,
//     marginBottom: 2,
//   },
//   instrucDestaqueText: {
//     fontSize: 6,
//     color: "#7B3800",
//     fontFamily: "Helvetica-Bold",
//     lineHeight: 1.35,
//   },

//   // Controle Apetit
//   controleBox: {
//     border: `0.75pt solid ${BORDER}`,
//     borderRadius: 2,
//     backgroundColor: LABEL_BG,
//     padding: 4,
//     marginBottom: 3,
//   },
//   controleTitle: {
//     fontFamily: "Helvetica-Bold",
//     fontSize: 6,
//     color: DARK_RED,
//     textTransform: "uppercase",
//     marginBottom: 3,
//   },
//   controleRow: {
//     flexDirection: "row",
//     gap: 5,
//   },
//   controleField: {
//     flex: 1,
//   },

//   // Categorias
//   catSection: {
//     marginBottom: 3,
//     border: `1pt solid ${BORDER}`,
//     borderRadius: 2,
//     overflow: "hidden",
//   },
//   catTag: {
//     backgroundColor: LIGHT_RED,
//     borderRadius: 2,
//     paddingHorizontal: 4,
//     paddingVertical: 1.5,
//     marginRight: 2,
//     marginBottom: 2,
//   },
//   catTagText: {
//     fontSize: 6,
//     color: DARK_RED,
//     fontFamily: "Helvetica-Bold",
//   },
//   catEmpty: {
//     fontSize: 6.5,
//     color: "#CCCCCC",
//     fontStyle: "italic",
//   },
//   catTagsWrap: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//   },

//   // Assinatura
//   signatureSection: {
//     flexDirection: "row",
//     gap: 14,
//     marginTop: 5,
//   },
//   signatureBox: {
//     flex: 1,
//     borderTop: `0.75pt solid ${BLACK}`,
//     paddingTop: 3,
//     alignItems: "center",
//   },
//   signatureLabel: {
//     fontSize: 6,
//     color: MUTED,
//     textAlign: "center",
//   },

//   // Rodapé
//   footer: {
//     position: "absolute",
//     bottom: 8,
//     left: 16,
//     right: 16,
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     borderTop: `0.5pt solid ${BORDER}`,
//     paddingTop: 3,
//   },
//   footerText: {
//     fontSize: 6,
//     color: "#AAAAAA",
//   },
//   footerRed: {
//     fontSize: 6,
//     color: RED,
//     fontFamily: "Helvetica-Bold",
//   },
// });

// // ── Helpers ──────────────────────────────────────────────────────────────────
// function Field({ label, value, flex }) {
//   return (
//     <View style={[s.fieldWrap, flex ? { flex } : {}]}>
//       <Text style={s.fieldLabel}>{label}</Text>
//       <View style={s.fieldBox}>
//         {value ? (
//           <Text style={s.fieldValue}>{value}</Text>
//         ) : (
//           <Text style={s.fieldEmpty}>—</Text>
//         )}
//       </View>
//     </View>
//   );
// }

// function Checkbox({ label, checked, wide }) {
//   return (
//     <View style={wide ? s.checkItemWide : s.checkItem}>
//       <View style={[s.checkbox, checked && s.checkboxChecked]}>
//         {checked && <Text style={s.checkmark}>✓</Text>}
//       </View>
//       <Text style={s.checkLabel}>{label}</Text>
//     </View>
//   );
// }

// function SectionHeader({ title }) {
//   return (
//     <View style={s.sectionHeader}>
//       <Text style={s.sectionHeaderText}>{title}</Text>
//     </View>
//   );
// }

// // ── Componente Principal ──────────────────────────────────────────────────────
// export default function FichaFornecedorPDF({ dados }) {
//   const d = dados || {};
//   const today = new Date().toLocaleDateString("pt-BR");

//   const isChecked = (arr, val) => Array.isArray(arr) && arr.includes(val);

//   // Extrai só o nome da categoria (último segmento após ">")
//   const categorias = (d.categoriasSel || []).map((c) => {
//     const parts = c.split(" > ");
//     return { full: c, cat: parts[2] || c, grupo: parts[0] || "" };
//   });

//   return (
//     <Document title={`Ficha Cadastral - ${d.razaoSocial || "Fornecedor"}`}>
//       <Page size="A4" style={s.page}>

//         {/* ── CABEÇALHO ── */}
//         <View style={s.headerBar}>
//           <View>
//             <Text style={s.headerTitle}>FICHA DE INSCRIÇÃO CADASTRAL</Text>
//             <Text style={s.headerSub}>Grupo Dela Foods · APETIT Serviços de Alimentação</Text>
//           </View>
//           <img src="/logo-branco-300x150.png" alt="logo" />
//           <View style={s.headerRight}>
//             <Text style={s.headerDate}>Data de emissão</Text>
//             <Text style={s.headerDateVal}>{today}</Text>
//           </View>
//         </View>

//         {/* ── IDENTIFICAÇÃO DA EMPRESA ── */}
//         <View style={s.sectionWrap}>
//           <SectionHeader title="Identificação da Empresa" />
//           <View style={s.sectionBody}>
//             <View style={s.row}>
//               <Field label="Razão Social" value={d.razaoSocial} flex={3} />
//               <Field label="Nome Fantasia" value={d.nomeFantasia} flex={2} />
//             </View>
//             <View style={s.row}>
//               <Field label="Endereço" value={d.endereco} flex={3} />
//               <Field label="Bairro" value={d.bairro} flex={1.5} />
//             </View>
//             <View style={s.row}>
//               <Field label="CEP" value={d.cep} flex={1} />
//               <Field label="Cidade" value={d.cidade} flex={2} />
//               <Field label="Estado" value={d.estado} flex={0.8} />
//             </View>
//           </View>
//         </View>

//         {/* ── DADOS FISCAIS ── */}
//         <View style={s.sectionWrap}>
//           <SectionHeader title="Dados Fiscais" />
//           <View style={s.sectionBody}>
//             <View style={s.row}>
//               <Field label="CNPJ" value={d.cnpj} flex={1.5} />
//               <Field label="Inscrição Municipal" value={d.inscMunicipal} flex={1.5} />
//               <Field label="Inscrição Estadual" value={d.inscEstadual} flex={1.5} />
//             </View>
//             <View style={s.row}>
//               <Field label="CNAE Principal" value={d.cnaePrincipal} flex={1} />
//             </View>
//           </View>
//         </View>

//         {/* ── CONTATOS ── */}
//         <View style={s.sectionWrap}>
//           <SectionHeader title="Contatos" />
//           <View style={s.sectionBody}>
//             <View style={s.row}>
//               <Field label="Telefone Fixo" value={d.telefoneFix} flex={1} />
//               <Field label="Telefone Celular" value={d.telefoneCel} flex={1} />
//               <Field label="Nome Contato Comercial" value={d.nomeComercial} flex={1.5} />
//               <Field label="Cargo / E-mail Comercial" value={d.cargoEmailComercial} flex={1.5} />
//             </View>
//             <View style={s.row}>
//               <View style={[s.fieldWrap, { flex: 1 }]}>
//                 <Text style={s.fieldLabel}>Mesmo Fornecedor com Mudança de CNPJ?</Text>
//                 <View style={s.fieldBox}>
//                   <Text style={s.fieldValue}>{d.mesmoCnpj || "—"}</Text>
//                 </View>
//               </View>
//               <Field label="Nome Contato Financeiro" value={d.nomeFinanceiro} flex={1.5} />
//               <Field label="Cargo / E-mail Financeiro" value={d.cargoEmailFinanceiro} flex={1.5} />
//             </View>
//           </View>
//         </View>

//         {/* ── INSUMOS | REGIÕES ── */}
//         <View style={s.twoCol}>
//           {/* Insumos */}
//           <View style={s.colBlock}>
//             <SectionHeader title="Insumos Fornecidos" />
//             <View style={[s.sectionBody]}>
//               <View style={s.checkGrid}>
//                 {["Perecíveis", "Hortifruti", "Estocáveis", "Eventos",
//                   "Lanchonete", "Indiretos", "Padaria", "Imobilizado",
//                   "Gás", "Serviços", "Outros"].map((item) => (
//                   <Checkbox
//                     key={item}
//                     label={item}
//                     checked={isChecked(d.insumos, item)}
//                   />
//                 ))}
//               </View>
//               {d.outrosInsumos ? (
//                 <View style={{ marginTop: 3 }}>
//                   <Text style={[s.fieldLabel, { marginBottom: 1 }]}>Outros:</Text>
//                   <Text style={s.fieldValue}>{d.outrosInsumos}</Text>
//                 </View>
//               ) : null}
//             </View>
//           </View>

//           {/* Regiões */}
//           <View style={s.colBlock}>
//             <SectionHeader title="Região de Atuação" />
//             <View style={s.sectionBody}>
//               <View style={s.checkGrid}>
//                 {["Alagoas", "Pernambuco", "Bahia", "Paraná", "Goiás",
//                   "Santa Catarina", "Minas Gerais", "São Paulo",
//                   "Mato Grosso", "CD", "Mato Grosso do Sul", "Paraíba"].map((r) => (
//                   <Checkbox
//                     key={r}
//                     label={r}
//                     checked={isChecked(d.regioes, r)}
//                   />
//                 ))}
//               </View>
//               {d.outraUF ? (
//                 <View style={{ marginTop: 3 }}>
//                   <Text style={[s.fieldLabel, { marginBottom: 1 }]}>Outra UF:</Text>
//                   <Text style={s.fieldValue}>{d.outraUF}</Text>
//                 </View>
//               ) : null}
//             </View>
//           </View>
//         </View>

//         {/* ── PAGAMENTO | TIPO FORNECEDOR | NOTA FISCAL ── */}
//         <View style={s.threeCol}>
//           {/* Pagamento */}
//           <View style={[s.colBlock, { flex: 2 }]}>
//             <SectionHeader title="Pagamento" />
//             <View style={s.sectionBody}>
//               <View style={{ flexDirection: "row", gap: 8, marginBottom: 5 }}>
//                 <Checkbox
//                   label="Depósito em Conta Corrente"
//                   checked={isChecked(d.formasPagamento, "Depósito em Conta Corrente")}
//                   wide
//                 />
//                 <Checkbox
//                   label="Boleto Bancário"
//                   checked={isChecked(d.formasPagamento, "Boleto Bancário")}
//                   wide
//                 />
//               </View>
//               <View style={[s.row, { marginBottom: 3 }]}>
//                 <Field label="Prazo de Pagamento" value={d.prazo} flex={1} />
//               </View>
//               <View style={s.row}>
//                 <Field label="Banco" value={d.banco} flex={1} />
//                 <Field label="Agência" value={d.agencia} flex={1} />
//               </View>
//               <View style={s.row}>
//                 <Field label="Conta Corrente" value={d.contaCorrente} flex={1} />
//               </View>
//             </View>
//           </View>

//           {/* Tipo de Fornecedor */}
//           <View style={[s.colBlock, { flex: 1.2 }]}>
//             <SectionHeader title="Tipo de Fornecedor" />
//             <View style={s.sectionBody}>
//               {["Optante Simples", "Regime Normal", "Produtor Rural", "Pessoa Física"].map((t) => (
//                 <View key={t} style={[s.checkItem, { width: "100%", marginBottom: 4 }]}>
//                   <View style={[s.checkbox, isChecked(d.tipoFornecedor, t) && s.checkboxChecked]}>
//                     {isChecked(d.tipoFornecedor, t) && <Text style={s.checkmark}>✓</Text>}
//                   </View>
//                   <Text style={s.checkLabel}>{t}</Text>
//                 </View>
//               ))}
//             </View>
//           </View>

//           {/* Nota Fiscal */}
//           <View style={[s.colBlock, { flex: 1 }]}>
//             <SectionHeader title="Nota Fiscal" />
//             <View style={s.sectionBody}>
//               {["NF-e", "NFS-e", "CT-e", "Modelo 1 (talão)", "NF Prod. Rural", "CTRC"].map((nf) => (
//                 <View key={nf} style={[s.checkItem, { width: "100%", marginBottom: 4 }]}>
//                   <View style={[s.checkbox, isChecked(d.tiposNF, nf) && s.checkboxChecked]}>
//                     {isChecked(d.tiposNF, nf) && <Text style={s.checkmark}>✓</Text>}
//                   </View>
//                   <Text style={s.checkLabel}>{nf}</Text>
//                 </View>
//               ))}
//             </View>
//           </View>
//         </View>

//         {/* ── CATEGORIAS ── */}
//         <View style={s.catSection}>
//           <SectionHeader title="Categoria de Produtos" />
//           <View style={s.sectionBody}>
//             {categorias.length > 0 ? (
//               <View style={s.catTagsWrap}>
//                 {categorias.map((c, i) => (
//                   <View key={i} style={s.catTag}>
//                     <Text style={s.catTagText}>{c.cat}</Text>
//                     <Text style={{ fontSize: 6, color: MUTED }}>{c.grupo}</Text>
//                   </View>
//                 ))}
//               </View>
//             ) : (
//               <Text style={s.catEmpty}>Nenhuma categoria selecionada</Text>
//             )}
//           </View>
//         </View>

//         {/* ── PARA CONTROLE DA APETIT ── */}
//         <View style={s.controleBox}>
//           <Text style={s.controleTitle}>Para Controle da APETIT</Text>
//           <View style={s.controleRow}>
//             <View style={s.controleField}>
//               <Text style={s.fieldLabel}>Responsável pelo Cadastro</Text>
//               <View style={s.fieldBox} />
//             </View>
//             <View style={s.controleField}>
//               <Text style={s.fieldLabel}>Data de Cadastro</Text>
//               <View style={s.fieldBox} />
//             </View>
//             <View style={s.controleField}>
//               <Text style={s.fieldLabel}>Status</Text>
//               <View style={s.fieldBox} />
//             </View>
//             <View style={s.controleField}>
//               <Text style={s.fieldLabel}>Observações</Text>
//               <View style={s.fieldBox} />
//             </View>
//           </View>
//         </View>

//         {/* ── INSTRUÇÕES AO FORNECEDOR ── */}
//         <View style={s.instrucBox}>
//           <Text style={s.instrucTitle}>Instruções ao Fornecedor</Text>
//           {[
//             "Todas as informações aqui preenchidas são verdadeiras e poderão ser alteradas apenas mediante assinatura de uma nova ficha cadastral.",
//             "O fornecimento só está autorizado mediante envio de PEDIDO DE COMPRA, exceto para categoria de prestação de serviços.",
//             "Na nota fiscal deverá conter o número do pedido de compra e filial informado no XML e nos dados complementares da nota.",
//             "Notas emitidas com informações divergentes (prazo, forma de pagamento, sem pedido) poderão ser recusadas.",
//             "Qualquer tratativa diferente daqui acordada deverá ser previamente autorizada pelo comprador da categoria negociada.",
//           ].map((txt, i) => (
//             <Text key={i} style={s.instrucItem}>{"• " + txt}</Text>
//           ))}

//           {/* Itens com ênfase */}
//           <View style={s.instrucDestaque}>
//             <Text style={s.instrucDestaqueText}>
//               {"• Os pagamentos são realizados apenas nos dias 01, 11 e 21 de cada mês (ou no dia útil subsequente), decorrido o prazo acordado. O prazo se inicia após a emissão da nota fiscal."}
//             </Text>
//           </View>
//           <View style={[s.instrucDestaque, { marginBottom: 0 }]}>
//             <Text style={s.instrucDestaqueText}>
//               {"• O Grupo Dela Foods não autoriza o desconto ou antecipação de seus títulos junto a quaisquer instituições financeiras. O beneficiário do título deve ser OBRIGATORIAMENTE o emissor da NF."}
//             </Text>
//           </View>
//         </View>

//         {/* ── ASSINATURAS ── */}
//         <View style={s.signatureSection}>
//           <View style={s.signatureBox}>
//             <Text style={s.signatureLabel}>Assinatura do Representante Legal do Fornecedor</Text>
//           </View>
//           <View style={s.signatureBox}>
//             <Text style={s.signatureLabel}>Assinatura / Carimbo APETIT</Text>
//           </View>
//         </View>

//         {/* ── RODAPÉ ── */}
//         <View style={s.footer} fixed>
//           <Text style={s.footerText}>
//             {d.razaoSocial ? `${d.razaoSocial} · CNPJ ${d.cnpj}` : "Grupo Dela Foods · APETIT Serviços de Alimentação"}
//           </Text>
//           <Text style={s.footerRed}>FICHA CADASTRAL DE FORNECEDOR</Text>
//         </View>

//       </Page>
//     </Document>
//   );
// }





// -------------------------

// FICHA CADASTRO

// import { PDFDownloadLink } from "@react-pdf/renderer";
// import { useState, useCallback } from "react";
// import FichaFornecedorPDF from "./FichaFornecedor";
// import { MdOutlineAttachFile } from "react-icons/md";

// // ─── OpenCNPJ Integration ─────────────────────────────────────────────────────

// function formatCNPJ(raw) {
//     return raw.replace(/\D/g, "")
//         .replace(/^(\d{2})(\d)/, "$1.$2")
//         .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
//         .replace(/\.(\d{3})(\d)/, ".$1/$2")
//         .replace(/(\d{4})(\d)/, "$1-$2")
//         .slice(0, 18);
// }

// async function buscarCNPJ(cnpj) {
//     const raw = cnpj.replace(/\D/g, "");
//     if (raw.length !== 14) throw new Error("CNPJ deve ter 14 dígitos");
//     const response = await fetch(`https://kitana.opencnpj.com/cnpj/${raw}`);
//     if (!response.ok) throw new Error("Erro ao consultar CNPJ");
//     const json = await response.json();
//     return json.data;
// }

// function validarEmpresa(empresa) {
//     if (empresa.situacaoCadastral !== "Ativa") {
//         return { status: "Reprovado", motivo: `CNPJ com situação: ${empresa.situacaoCadastral}` };
//     }
//     if (!empresa.razaoSocial || !empresa.municipio || !empresa.uf) {
//         return { status: "Pendente", motivo: "Cadastro incompleto na Receita Federal" };
//     }
//     const cnaePrincipal = empresa.cnaePrincipal?.codigo || "";
//     const exigeIE = ["46", "47", "10", "20", "25", "28"].some(p => cnaePrincipal.startsWith(p));
//     if (exigeIE) return { status: "Aprovado com Ressalva", motivo: "Necessário validar Inscrição Estadual" };
//     return { status: "Aprovado", motivo: "CNPJ ativo e cadastro válido" };
// }

// const STATUS_COLORS = {
//     "Aprovado": "#2E7D32",
//     "Aprovado com Ressalva": "#E65100",
//     "Reprovado": "#C62828",
//     "Pendente": "#1565C0",
//     "Erro": "#6A1B9A",
// };

// // ─── Data from XLSX ───────────────────────────────────────────────────────────

// const INSUMOS = [
//     "Perecíveis", "Hortifruti", "Estocáveis", "Eventos",
//     "Lanchonete", "Indiretos", "Padaria", "Imobilizado",
//     "Gás", "Serviços", "Outros",
// ];

// const REGIOES = [
//     "Alagoas", "Pernambuco", "Bahia", "Paraná", "Goiás",
//     "Santa Catarina", "Minas Gerais", "São Paulo", "Mato Grosso",
//     "CD", "Mato Grosso do Sul", "Paraíba",
// ];

// const TIPOS_FORNECEDOR = ["Optante Simples", "Regime Normal", "Produtor Rural", "Pessoa Física"];

// const FORMAS_PAGAMENTO = ["Depósito em Conta Corrente", "Boleto Bancário"];

// const TIPOS_NF = ["NF-e", "NFS-e", "CT-e", "Modelo 1 (talão)", "NF Prod. Rural", "CTRC"];

// // Product categories from Planilha1
// const CATEGORIAS_RAW = [
//     { grupo: "Alimentar", subgrupo: "Carnes", categoria: "Bovinas In Natura" },
//     { grupo: "Alimentar", subgrupo: "Carnes", categoria: "Bovinas Pre Processadas" },
//     { grupo: "Alimentar", subgrupo: "Carnes", categoria: "Suinas In Natura" },
//     { grupo: "Alimentar", subgrupo: "Carnes", categoria: "Suinas Pre Processadas" },
//     { grupo: "Alimentar", subgrupo: "Carnes", categoria: "Aves In Natura" },
//     { grupo: "Alimentar", subgrupo: "Carnes", categoria: "Aves Pre Processadas" },
//     { grupo: "Alimentar", subgrupo: "Carnes", categoria: "Pescados Pre Processados" },
//     { grupo: "Alimentar", subgrupo: "Carnes", categoria: "Frutos do Mar" },
//     { grupo: "Alimentar", subgrupo: "Carnes", categoria: "Embutidos" },
//     { grupo: "Alimentar", subgrupo: "Frios / Queijos", categoria: "Frios" },
//     { grupo: "Alimentar", subgrupo: "Frios / Queijos", categoria: "Queijos" },
//     { grupo: "Alimentar", subgrupo: "Massas Frescas", categoria: "Massas Frescas" },
//     { grupo: "Alimentar", subgrupo: "Laticínios", categoria: "Leites In Natura" },
//     { grupo: "Alimentar", subgrupo: "Hortifrutigranjeiros", categoria: "Verduras / Folhas In Natura" },
//     { grupo: "Alimentar", subgrupo: "Hortifrutigranjeiros", categoria: "Legumes / Tubérculos In Natura" },
//     { grupo: "Alimentar", subgrupo: "Hortifrutigranjeiros", categoria: "Frutas In Natura" },
//     { grupo: "Alimentar", subgrupo: "Hortifrutigranjeiros", categoria: "Ovos" },
//     { grupo: "Alimentar", subgrupo: "Estocáveis", categoria: "Grãos / Cereais" },
//     { grupo: "Alimentar", subgrupo: "Estocáveis", categoria: "Farinhas / Pós / Chás" },
//     { grupo: "Alimentar", subgrupo: "Estocáveis", categoria: "Massas Secas" },
//     { grupo: "Alimentar", subgrupo: "Estocáveis", categoria: "Condimentos / Temperos / Molhos" },
//     { grupo: "Alimentar", subgrupo: "Estocáveis", categoria: "Biscoitos / Snacks" },
//     { grupo: "Alimentar", subgrupo: "Estocáveis", categoria: "Doces Industrializados" },
//     { grupo: "Alimentar", subgrupo: "Estocáveis", categoria: "Enlatados / Conservas" },
//     { grupo: "Alimentar", subgrupo: "Estocáveis", categoria: "Açúcares / Adoçantes" },
//     { grupo: "Alimentar", subgrupo: "Estocáveis", categoria: "Óleos / Margarinas" },
//     { grupo: "Alimentar", subgrupo: "Estocáveis", categoria: "Café / Leite" },
//     { grupo: "Alimentar", subgrupo: "Bebidas", categoria: "Sucos em Pó" },
//     { grupo: "Alimentar", subgrupo: "Bebidas", categoria: "Sucos Polpa" },
//     { grupo: "Alimentar", subgrupo: "Bebidas", categoria: "Refrigerantes" },
//     { grupo: "Alimentar", subgrupo: "Bebidas", categoria: "Água" },
//     { grupo: "Alimentar", subgrupo: "Bebidas", categoria: "Bebidas Alcoólicas" },
//     { grupo: "Alimentar", subgrupo: "Lanchonete", categoria: "Balas / Bombons / Chocolates" },
//     { grupo: "Alimentar", subgrupo: "Lanchonete", categoria: "Sorvetes" },
//     { grupo: "Alimentar", subgrupo: "Lanchonete", categoria: "Salgados / Sanduíches / Tortas" },
//     { grupo: "Alimentar", subgrupo: "Padaria", categoria: "Pães" },
//     { grupo: "Alimentar", subgrupo: "Padaria", categoria: "Doces / Bolos" },
//     { grupo: "Alimentar", subgrupo: "Padaria", categoria: "Kits Lanche" },
//     { grupo: "Descartáveis", subgrupo: "Materiais Descartáveis", categoria: "Copo / Tampa / Canudos" },
//     { grupo: "Descartáveis", subgrupo: "Materiais Descartáveis", categoria: "Talheres / Pratos / Cumbucas" },
//     { grupo: "Descartáveis", subgrupo: "Materiais Descartáveis", categoria: "Guardanapos / Papéis" },
//     { grupo: "Descartáveis", subgrupo: "Materiais Descartáveis", categoria: "Embalagens / Bobinas" },
//     { grupo: "Descartáveis", subgrupo: "Materiais Descartáveis", categoria: "Touca / Luva / Avental" },
//     { grupo: "Higiene e Limpeza", subgrupo: "Higiene e Limpeza", categoria: "Produtos Químicos" },
//     { grupo: "Higiene e Limpeza", subgrupo: "Higiene e Limpeza", categoria: "Materiais de Higiene e Limpeza" },
//     { grupo: "Higiene e Limpeza", subgrupo: "Higiene e Limpeza", categoria: "Sacos de Lixo" },
//     { grupo: "Uniformes / EPI", subgrupo: "Uniformes", categoria: "Uniformes" },
//     { grupo: "Uniformes / EPI", subgrupo: "EPI / EPC", categoria: "EPI (Equip. Proteção Individual)" },
//     { grupo: "Uniformes / EPI", subgrupo: "EPI / EPC", categoria: "EPC (Equip. Proteção Coletiva)" },
//     { grupo: "Ativos", subgrupo: "Utensílios / Equipamentos", categoria: "Utensílios de Cozinha" },
//     { grupo: "Ativos", subgrupo: "Utensílios / Equipamentos", categoria: "Equipamentos de Cozinha" },
//     { grupo: "Ativos", subgrupo: "Utensílios / Equipamentos", categoria: "Outros Equipamentos" },
//     { grupo: "Materiais de Escritório / TI", subgrupo: "Escritório", categoria: "Materiais de Escritório" },
//     { grupo: "Materiais de Escritório / TI", subgrupo: "Informática", categoria: "Materiais de Informática" },
//     { grupo: "Despesas / Serviços", subgrupo: "Serviços", categoria: "Serv. Advocacia (17.14)" },
//     { grupo: "Despesas / Serviços", subgrupo: "Serviços", categoria: "Assessoria / Consultoria (17.01)" },
//     { grupo: "Despesas / Serviços", subgrupo: "Serviços", categoria: "Serv. Limpeza e Conservação (7.10)" },
//     { grupo: "Despesas / Serviços", subgrupo: "Serviços", categoria: "Serv. Manutenção Equipamentos (14.01)" },
//     { grupo: "Despesas / Serviços", subgrupo: "Serviços", categoria: "Serv. Transporte (26.01)" },
//     { grupo: "Despesas / Serviços", subgrupo: "Serviços", categoria: "Serv. Terceirização Mão-de-Obra (17.04)" },
// ];

// // Build hierarchical structure
// function buildHierarchy(data) {
//     const map = {};
//     data.forEach(({ grupo, subgrupo, categoria }) => {
//         if (!map[grupo]) map[grupo] = {};
//         if (!map[grupo][subgrupo]) map[grupo][subgrupo] = [];
//         if (!map[grupo][subgrupo].includes(categoria)) map[grupo][subgrupo].push(categoria);
//     });
//     return map;
// }
// const HIERARCHY = buildHierarchy(CATEGORIAS_RAW);

// // ─── Styles ───────────────────────────────────────────────────────────────────
// const colors = {
//     primary: "#C8102E",
//     primaryLight: "#E8394F",
//     primaryDark: "#8B0A20",
//     bg: "#F8F8F8",
//     card: "#FFFFFF",
//     border: "#E0E0E0",
//     text: "#1A1A1A",
//     muted: "#6B6B6B",
//     accent: "#FFF0F2",
//     success: "#2E7D32",
// };

// const s = {
//     app: { fontFamily: "'Inter', 'Segoe UI', sans-serif", background: colors.bg, minHeight: "100vh", padding: "0" },
//     header: {
//         background: `linear-gradient(135deg, ${colors.primaryDark} 0%, ${colors.primary} 100%)`,
//         color: "#fff", padding: "24px 32px", display: "flex", alignItems: "center", gap: "16px",
//         boxShadow: "0 2px 12px rgba(200,16,46,0.3)", margin: "0 auto", maxWidth: "1000px"
//     },
//     logo: { width: 48, height: 48, background: "#fff", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
//     headerTitle: { margin: 0, fontSize: 22, fontWeight: 700, letterSpacing: "-0.3px" },
//     headerSub: { margin: "2px 0 0", fontSize: 13, opacity: 0.85 },
//     image: {
//         with: "50%", height: "50%"

//     },
//     nav: {
//         display: "flex", gap: 0, background: "#fff", borderBottom: `2px solid ${colors.border}`,
//         padding: "0 32px", overflowX: "auto", margin: "auto", maxWidth: "1000px", alignItems: "center", justifyContent: "center"
//     },
//     navBtn: (active) => ({
//         padding: "14px 20px", border: "none", background: "transparent", cursor: "pointer",
//         fontSize: 13, fontWeight: active ? 700 : 500, color: active ? colors.primary : colors.muted,
//         borderBottom: active ? `2px solid ${colors.primary}` : "2px solid transparent",
//         marginBottom: -2, whiteSpace: "nowrap", transition: "all .15s",
//     }),
//     body: { maxWidth: 900, margin: "0 auto", padding: "28px 24px" },
//     section: { background: colors.card, borderRadius: 10, border: `1px solid ${colors.border}`, marginBottom: 20, overflow: "hidden" },
//     sectionHeader: {
//         background: colors.accent, padding: "12px 20px", borderBottom: `1px solid #f0c0c8`,
//         display: "flex", alignItems: "center", gap: 8,
//     },
//     sectionTitle: { margin: 0, fontSize: 13, fontWeight: 700, color: colors.primaryDark, textTransform: "uppercase", letterSpacing: "0.5px" },
//     sectionBody: { padding: "20px" },
//     row: { display: "flex", gap: 16, marginBottom: 14, flexWrap: "wrap" },
//     fieldWrap: (flex = 1) => ({ flex, minWidth: 180 }),
//     label: { display: "block", fontSize: 12, fontWeight: 600, color: colors.muted, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.3px" },
//     input: {
//         width: "100%", padding: "9px 12px", border: `1px solid ${colors.border}`, borderRadius: 6,
//         fontSize: 14, color: colors.text, background: "#fff", boxSizing: "border-box",
//         outline: "none", transition: "border-color .15s",
//     },
//     select: {
//         width: "100%", padding: "9px 12px", border: `1px solid ${colors.border}`, borderRadius: 6,
//         fontSize: 14, color: colors.text, background: "#fff", boxSizing: "border-box", cursor: "pointer",
//     },
//     checkGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: "8px 12px" },
//     checkLabel: { display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: colors.text, cursor: "pointer" },
//     checkbox: { width: 15, height: 15, accentColor: colors.primary, flexShrink: 0 },
//     radioLabel: { display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: colors.text, cursor: "pointer" },
//     instrucoes: { background: "#FFF8E1", border: "1px solid #FFE082", borderRadius: 8, padding: "16px 20px", marginBottom: 20 },
//     instrTitle: { fontSize: 13, fontWeight: 700, color: "#7B5800", marginBottom: 8, textTransform: "uppercase" },
//     instrItem: { fontSize: 13, color: "#5D4037", marginBottom: 6, paddingLeft: 16, position: "relative" },
//     btnRow: { display: "flex", gap: 12, justifyContent: "flex-end", marginTop: 28 },
//     btnPrimary: {
//         background: colors.primary, color: "#fff", border: "none", borderRadius: 7,
//         padding: "12px 28px", fontSize: 14, fontWeight: 700, cursor: "pointer",
//         boxShadow: "0 2px 8px rgba(200,16,46,0.25)", transition: "background .15s",
//     },
//     btnSecondary: {
//         background: "#fff", color: colors.primary, border: `1.5px solid ${colors.primary}`,
//         borderRadius: 7, padding: "11px 24px", fontSize: 14, fontWeight: 600, cursor: "pointer",
//     },
//     btnDownload: {
//         display: "none"
//     },
//     badge: (color) => ({
//         display: "inline-block", padding: "2px 8px", borderRadius: 12,
//         fontSize: 11, fontWeight: 700, background: color + "20", color: color,
//     }),
//     successBox: {
//         background: "#E8F5E9", border: "1px solid #A5D6A7", borderRadius: 10,
//         padding: "32px", textAlign: "center", marginTop: 20,
//     },
// };

// // ─── Sub-components ───────────────────────────────────────────────────────────

// function Field({ label, flex, children }) {
//     return (
//         <div style={s.fieldWrap(flex)}>
//             <label style={s.label}>{label}</label>
//             {children}
//         </div>
//     );
// }

// function TextInput({ value, onChange, placeholder, type = "text" }) {
//     return (
//         <input
//             type={type}
//             value={value}
//             onChange={e => onChange(e.target.value)}
//             placeholder={placeholder}
//             style={s.input}
//         />
//     );
// }

// function CheckGroup({ options, selected, onChange, cols }) {
//     const toggle = (opt) => {
//         if (selected.includes(opt)) onChange(selected.filter(x => x !== opt));
//         else onChange([...selected, opt]);
//     };
//     return (
//         <div style={{ ...s.checkGrid, gridTemplateColumns: cols ? `repeat(${cols}, 1fr)` : s.checkGrid.gridTemplateColumns }}>
//             {options.map(opt => (
//                 <label key={opt} style={s.checkLabel}>
//                     <input type="checkbox" checked={selected.includes(opt)} onChange={() => toggle(opt)} style={s.checkbox} />
//                     {opt}
//                 </label>
//             ))}
//         </div>
//     );
// }

// function RadioGroup({ options, value, onChange }) {
//     return (
//         <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
//             {options.map(opt => (
//                 <label key={opt} style={s.radioLabel}>
//                     <input type="radio" checked={value === opt} onChange={() => onChange(opt)} style={s.checkbox} />
//                     {opt}
//                 </label>
//             ))}
//         </div>
//     );
// }

// // ─── TABS ─────────────────────────────────────────────────────────────────────

// const TABS = ["Dados Cadastrais", "Insumos e Regiões", "Pagamento", "Resumo"];

// // ─── Main Component ───────────────────────────────────────────────────────────

// export default function FichaCadastroApetit() {
//     const [tab, setTab] = useState(0);
//     const [submitted, setSubmitted] = useState(false);
//     const [cnpjStatus, setCnpjStatus] = useState(null);
//     const [arquivo, setArquivo] = useState([]);


//     console.log(arquivo)
//     const [form, setForm] = useState({
//         razaoSocial: "", nomeFantasia: "", endereco: "", bairro: "",
//         cep: "", cidade: "", estado: "",
//         cnpj: "", inscMunicipal: "", inscEstadual: "",
//         telefoneFix: "", telefoneCel: "",
//         nomeComercial: "", cargoEmailComercial: "",
//         nomeFinanceiro: "", cargoEmailFinanceiro: "",
//         mesmoCnpj: "",
//         insumos: [], regioes: [], outraUF: "",
//         formasPagamento: [], prazo: "", banco: "", agencia: "", contaCorrente: "",
//         tipoFornecedor: [], tiposNF: [],
//         grupoSel: "", subgrupoSel: "", categoriasSel: [], opcaoSimples: ""
//     });

//     const set = (key) => (val) => setForm(f => ({ ...f, [key]: val }));

//     const handleCnpjChange = (val) => {
//         set("cnpj")(formatCNPJ(val));
//         setCnpjStatus(null);
//     };

//     const buscarDadosCNPJ = useCallback(async () => {
//         setCnpjStatus({ loading: true });
//         try {
//             const empresa = await buscarCNPJ(form.cnpj);
//             const validacao = validarEmpresa(empresa);

//             const logradouro = [empresa.logradouro, empresa.numero ? "n\u00ba " + empresa.numero : "", empresa.complemento || ""].filter(Boolean).join(", ");
          
//             setForm(f => ({
//                 ...f,

//                 razaoSocial: empresa.razaoSocial || "",
//                 nomeFantasia: empresa.nomeFantasia || "",

//                 endereco: [
//                     empresa.logradouro,
//                     empresa.numero,
//                     empresa.complemento
//                 ].filter(Boolean).join(", "),

//                 bairro: empresa.bairro || "",
//                 cidade: empresa.municipio || "",
//                 estado: empresa.uf || "",
//                 cep: empresa.cep
//                     ? empresa.cep.replace(/\D/g, "").replace(/(\d{5})(\d{3})/, "$1-$2")
//                     : "",

//                 telefoneFix: empresa.telefone || "",

//                 email: empresa.email || "",

//                 naturezaJuridica: empresa.naturezaJuridica || "",

//                 capitalSocial: empresa.capitalSocial || "",

//                 opcaoSimples: empresa.opcaoSimples === "S" ? ["Optante Simples"] : ["Regime Normal"],

//                 opcaoMei: empresa.opcaoMei || "",

//                 dataInicioAtividades: empresa.dataInicioAtividades || "",

//                 socios: empresa.socios || [],

//                 cnaePrincipal:
//                     empresa.cnaes?.length
//                         ? empresa.cnaes[0].descricao
//                         : ""
//             }));
//             setCnpjStatus({ ...validacao, loading: false });
//         } catch (err) {
//             setCnpjStatus({ status: "Erro", motivo: err.message, loading: false });
//         }
//     }, [form.cnpj]);

//     // Category selectors
//     const grupos = Object.keys(HIERARCHY);
//     const subgrupos = form.grupoSel ? Object.keys(HIERARCHY[form.grupoSel] || {}) : [];
//     const categorias = form.grupoSel && form.subgrupoSel ? (HIERARCHY[form.grupoSel]?.[form.subgrupoSel] || []) : [];

//     const toggleCategoria = (cat) => {
//         const key = `${form.grupoSel} > ${form.subgrupoSel} > ${cat}`;
//         set("categoriasSel")(
//             form.categoriasSel.includes(key)
//                 ? form.categoriasSel.filter(x => x !== key)
//                 : [...form.categoriasSel, key]
//         );
//     };

//     if (submitted) {
//         return (
//             <div style={s.app}>
//                 <div style={s.header}>
//                     <div style={s.logo}>
//                         {/* <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
//             <rect width="28" height="28" rx="5" fill={colors.primary} />
//             <text x="14" y="20" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">A</text>
//           </svg> */}
//                         <img style={s.image} src="/logo-red-300x150.png" alt="logo" />
//                     </div>
//                     <div>
//                         <h1 style={s.headerTitle}>APETIT — Ficha de Cadastro</h1>
//                         <p style={s.headerSub}>Grupo Dela Foods</p>
//                     </div>
//                 </div>
//                 <div style={s.body}>
//                     <div style={s.successBox}>
//                         <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
//                         <h2 style={{ color: colors.success, margin: "0 0 8px" }}>Ficha enviada com sucesso!</h2>
//                         <p style={{ color: "#555", margin: "0 0 20px" }}>
//                             Os dados de <strong>{form.razaoSocial || "fornecedor"}</strong> foram registrados.
//                         </p>
//                         <button style={s.btnPrimary} onClick={() => { setSubmitted(false); setTab(0); }}>
//                             Nova Ficha
//                         </button>
//                     </div>
//                     <div style={{ ...s.section, marginTop: 20 }}>
//                         <div style={s.sectionHeader}><span style={s.sectionTitle}>📋 JSON gerado (para integração)</span></div>
//                         <div style={s.sectionBody}>
//                             <pre style={{ fontSize: 11, color: "#333", overflow: "auto", margin: 0, maxHeight: 340 }}>
//                                 {JSON.stringify(form, null, 2)}
//                             </pre>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         );
//     }

//     return (
//         <div style={s.app}>
//             {/* Header */}
//             <div style={s.header}>
//                 <div style={s.logo}>
//                     {/* <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
//             <rect width="28" height="28" rx="5" fill={colors.primary} />
//             <text x="14" y="20" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">A</text>
//           </svg> */}
//                     <img style={s.image} src="/logo-red-300x150.png" alt="logo" />
//                 </div>
//                 <div style={{ flex: 1 }}>
//                     <h1 style={s.headerTitle}>APETIT — Ficha de Inscrição Cadastral</h1>
//                     <p style={s.headerSub}>Grupo Dela Foods · Data: {new Date().toLocaleDateString("pt-BR")}</p>
//                 </div>
//                 <span style={s.badge("#fff")}>
//                     {tab + 1}/{TABS.length}
//                 </span>
//             </div>

//             {/* Nav */}
//             <nav style={s.nav}>
//                 {TABS.map((t, i) => (
//                     <button key={t} style={s.navBtn(tab === i)} onClick={() => setTab(i)}>
//                         {i + 1}. {t}
//                     </button>
//                 ))}
//             </nav>

//             <div style={s.body}>

//                 {/* ── TAB 0: Dados Cadastrais ── */}
//                 {tab === 0 && (
//                     <>
//                         <div style={s.section}>
//                             <div style={s.sectionHeader}><span style={s.sectionTitle}>🏢 Identificação da Empresa</span></div>
//                             <div style={s.sectionBody}>
//                                 <div style={s.row}>
//                                     <Field label="Razão Social" flex={2}><TextInput value={form.razaoSocial} onChange={set("razaoSocial")} /></Field>
//                                     <Field label="Nome Fantasia" flex={1}><TextInput value={form.nomeFantasia} onChange={set("nomeFantasia")} /></Field>
//                                 </div>
//                                 <div style={s.row}>
//                                     <Field label="Endereço" flex={2}><TextInput value={form.endereco} onChange={set("endereco")} /></Field>
//                                     <Field label="Bairro"><TextInput value={form.bairro} onChange={set("bairro")} /></Field>
//                                 </div>
//                                 <div style={s.row}>
//                                     <Field label="CEP"><TextInput value={form.cep} onChange={set("cep")} placeholder="00000-000" /></Field>
//                                     <Field label="Cidade" flex={2}><TextInput value={form.cidade} onChange={set("cidade")} /></Field>
//                                     <Field label="Estado"><TextInput value={form.estado} onChange={set("estado")} placeholder="UF" /></Field>
//                                 </div>
//                             </div>
//                         </div>

//                         <div style={s.section}>
//                             <div style={s.sectionHeader}><span style={s.sectionTitle}>📄 Dados Fiscais</span></div>
//                             <div style={s.sectionBody}>
//                                 {/* CNPJ com busca automática */}
//                                 <div style={{ ...s.row, alignItems: "flex-end" }}>
//                                     <Field label="CNPJ" flex={1}>
//                                         <div style={{ display: "flex", gap: 8 }}>
//                                             <input
//                                                 style={{ ...s.input, flex: 1 }}
//                                                 value={form.cnpj}
//                                                 onChange={e => handleCnpjChange(e.target.value)}
//                                                 placeholder="00.000.000/0000-00"
//                                                 maxLength={18}
//                                                 onKeyDown={e => e.key === "Enter" && buscarDadosCNPJ()}
//                                             />
//                                             <button
//                                                 onClick={buscarDadosCNPJ}
//                                                 disabled={cnpjStatus?.loading || form.cnpj.replace(/\D/g, "").length !== 14}
//                                                 style={{
//                                                     padding: "9px 16px", borderRadius: 6, border: "none", cursor: "pointer",
//                                                     background: colors.primary, color: "#fff", fontWeight: 700, fontSize: 13,
//                                                     opacity: (cnpjStatus?.loading || form.cnpj.replace(/\D/g, "").length !== 14) ? 0.5 : 1,
//                                                     whiteSpace: "nowrap", flexShrink: 0,
//                                                 }}
//                                             >
//                                                 {cnpjStatus?.loading ? "⏳ Buscando..." : "🔍 Buscar"}
//                                             </button>
//                                         </div>
//                                         {cnpjStatus && !cnpjStatus.loading && (
//                                             <div style={{
//                                                 marginTop: 6, padding: "6px 10px", borderRadius: 5, fontSize: 12, fontWeight: 600,
//                                                 background: (STATUS_COLORS[cnpjStatus.status] || "#666") + "18",
//                                                 color: STATUS_COLORS[cnpjStatus.status] || "#666",
//                                                 border: "1px solid " + (STATUS_COLORS[cnpjStatus.status] || "#666") + "44",
//                                             }}>
//                                                 {cnpjStatus.status === "Aprovado" ? "✅" : cnpjStatus.status === "Reprovado" ? "❌" : "⚠️"} {cnpjStatus.status} — {cnpjStatus.motivo}
//                                             </div>
//                                         )}
//                                     </Field>
//                                     <Field label="Inscrição Municipal"><TextInput value={form.inscMunicipal} onChange={set("inscMunicipal")} /></Field>
//                                     <Field label="Inscrição Estadual"><TextInput value={form.inscEstadual} onChange={set("inscEstadual")} /></Field>
//                                 </div>
//                             </div>
//                         </div>

//                         <div style={s.section}>
//                             <div style={s.sectionHeader}><span style={s.sectionTitle}>📞 Contatos</span></div>
//                             <div style={s.sectionBody}>
//                                 <div style={s.row}>
//                                     <Field label="Telefone Fixo"><TextInput value={form.telefoneFix} onChange={set("telefoneFix")} placeholder="(00) 0000-0000" /></Field>
//                                     <Field label="Telefone Celular"><TextInput value={form.telefoneCel} onChange={set("telefoneCel")} placeholder="(00) 00000-0000" required /></Field>
//                                 </div>
//                                 <div style={s.row}>
//                                     <Field label="Nome Contato Comercial" flex={2}><TextInput value={form.nomeComercial} onChange={set("nomeComercial")} /></Field>
//                                     <Field label="Cargo / E-mail" flex={2}><TextInput value={form.cargoEmailComercial} onChange={set("cargoEmailComercial")} /></Field>
//                                 </div>
//                                 <div style={s.row}>
//                                     <Field label="Nome Contato Financeiro" flex={2}><TextInput value={form.nomeFinanceiro} onChange={set("nomeFinanceiro")} /></Field>
//                                     <Field label="Cargo / E-mail" flex={2}><TextInput value={form.cargoEmailFinanceiro} onChange={set("cargoEmailFinanceiro")} /></Field>
//                                 </div>
//                                 <div style={{ marginTop: 4 }}>
//                                     <label style={s.label}>Mesmo Fornecedor com Mudança de CNPJ?</label>
//                                     <RadioGroup options={["Sim", "Não"]} value={form.mesmoCnpj} onChange={set("mesmoCnpj")} />
//                                 </div>
//                             </div>
//                         </div>
//                     </>
//                 )}

//                 {/* ── TAB 1: Insumos e Regiões ── */}
//                 {tab === 1 && (
//                     <>
//                         <div style={s.section}>
//                             <div style={s.sectionHeader}><span style={s.sectionTitle}>📦 Insumos Fornecidos</span></div>
//                             <div style={s.sectionBody}>
//                                 <CheckGroup options={INSUMOS} selected={form.insumos} onChange={set("insumos")} />
//                                 {form.insumos.includes("Outros") && (
//                                     <div style={{ marginTop: 12 }}>
//                                         <label style={s.label}>Especifique "Outros"</label>
//                                         <input style={s.input} value={form.outrosInsumos || ""} onChange={e => setForm(f => ({ ...f, outrosInsumos: e.target.value }))} />
//                                     </div>
//                                 )}
//                             </div>
//                         </div>

//                         <div style={s.section}>
//                             <div style={s.sectionHeader}><span style={s.sectionTitle}>🗺️ Região de Atuação</span></div>
//                             <div style={s.sectionBody}>
//                                 <CheckGroup options={REGIOES} selected={form.regioes} onChange={set("regioes")} cols={3} />
//                                 <div style={{ marginTop: 14 }}>
//                                     <label style={s.label}>Outra UF</label>
//                                     <input style={{ ...s.input, maxWidth: 360 }} value={form.outraUF} onChange={e => set("outraUF")(e.target.value)} placeholder="Especifique outra(s) UF(s)" />
//                                 </div>
//                             </div>
//                         </div>
//                     </>
//                 )}

//                 {/* ── TAB 2: Pagamento ── */}
//                 {tab === 2 && (
//                     <>
//                         <div style={s.section}>
//                             <div style={s.sectionHeader}><span style={s.sectionTitle}>💳 Forma de Pagamento</span></div>
//                             <div style={s.sectionBody}>
//                                 <CheckGroup options={FORMAS_PAGAMENTO} selected={form.formasPagamento} onChange={set("formasPagamento")} cols={2} />
//                                 <div style={{ marginTop: 16 }}>
//                                     <label style={s.label}>Prazo de Pagamento</label>
//                                     <input style={{ ...s.input, maxWidth: 280 }} value={form.prazo} onChange={e => set("prazo")(e.target.value)} placeholder="Ex: 30 dias" />
//                                 </div>
//                                 <div style={{ marginTop: 12, ...s.row }}>
//                                     <Field label="Banco"><TextInput value={form.banco} onChange={set("banco")} /></Field>
//                                     <Field label="Agência"><TextInput value={form.agencia} onChange={set("agencia")} /></Field>
//                                     <Field label="Conta Corrente" flex={2}><TextInput value={form.contaCorrente} onChange={set("contaCorrente")} /></Field>
//                                 </div>
//                             </div>
//                         </div>

//                         <div style={s.section}>
//                             <div style={s.sectionHeader}><span style={s.sectionTitle}>🏷️ Tipo de Fornecedor</span><h2>{form.opcaoSimples}</h2></div>
//                             <div style={s.sectionBody}>

//                                 <CheckGroup options={TIPOS_FORNECEDOR} selected={form.tipoFornecedor} onChange={set("tipoFornecedor")} cols={2} />
//                             </div>
//                         </div>

//                         <div style={s.section}>
//                             <div style={s.sectionHeader}><span style={s.sectionTitle}>🧾 Nota Fiscal</span></div>
//                             <div style={s.sectionBody}>
//                                 <CheckGroup options={TIPOS_NF} selected={form.tiposNF} onChange={set("tiposNF")} cols={3} />
//                             </div>
//                         </div>

//                         <div style={s.instrucoes}>
//                             <p style={s.instrTitle}>ℹ️ Informações de Pagamento</p>
//                             {[
//                                 "Os pagamentos são realizados apenas nos dias 01, 11 e 21 de cada mês (ou no dia útil subsequente).",
//                                 "O prazo de pagamento se inicia após a emissão da nota fiscal.",
//                                 "O Grupo Dela Foods não autoriza o desconto ou antecipação de seus títulos junto a quaisquer instituições financeiras.",
//                                 "O beneficiário do título deve ser OBRIGATORIAMENTE o emissor da NF.",
//                             ].map((t, i) => (
//                                 <p key={i} style={s.instrItem}>• {t}</p>
//                             ))}
//                         </div>
//                     </>
//                 )}

//                 {/* ── TAB 3: Categorias ──
//         {tab === 3 && (
//           <div style={s.section}>
//             <div style={s.sectionHeader}><span style={s.sectionTitle}>🗂️ Categoria de Produtos</span></div>
//             <div style={s.sectionBody}>
//               <p style={{ fontSize: 13, color: colors.muted, marginTop: 0 }}>
//                 Selecione Grupo → Subgrupo → Categorias. Você pode adicionar múltiplas categorias.
//               </p>
//               <div style={s.row}>
//                 <Field label="1. Grupo">
//                   <select style={s.select} value={form.grupoSel} onChange={e => setForm(f => ({ ...f, grupoSel: e.target.value, subgrupoSel: "" }))}>
//                     <option value="">Selecione...</option>
//                     {grupos.map(g => <option key={g}>{g}</option>)}
//                   </select>
//                 </Field>
//                 <Field label="2. Subgrupo">
//                   <select style={s.select} value={form.subgrupoSel} onChange={e => set("subgrupoSel")(e.target.value)} disabled={!form.grupoSel}>
//                     <option value="">Selecione...</option>
//                     {subgrupos.map(s => <option key={s}>{s}</option>)}
//                   </select>
//                 </Field>
//               </div>

//               {categorias.length > 0 && (
//                 <div style={{ marginTop: 12 }}>
//                   <label style={s.label}>3. Categorias disponíveis (marque as que deseja)</label>
//                   <div style={s.checkGrid}>
//                     {categorias.map(cat => {
//                       const key = `${form.grupoSel} > ${form.subgrupoSel} > ${cat}`;
//                       return (
//                         <label key={cat} style={s.checkLabel}>
//                           <input type="checkbox" checked={form.categoriasSel.includes(key)} onChange={() => toggleCategoria(cat)} style={s.checkbox} />
//                           {cat}
//                         </label>
//                       );
//                     })}
//                   </div>
//                 </div>
//               )}

//               {form.categoriasSel.length > 0 && (
//                 <div style={{ marginTop: 20 }}>
//                   <label style={s.label}>Categorias selecionadas ({form.categoriasSel.length})</label>
//                   <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 6 }}>
//                     {form.categoriasSel.map(c => {
//                       const parts = c.split(" > ");
//                       return (
//                         <span key={c} style={{ ...s.badge(colors.primary), display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 10px", fontSize: 12 }}>
//                           {parts[2]}
//                           <button onClick={() => set("categoriasSel")(form.categoriasSel.filter(x => x !== c))}
//                             style={{ background: "none", border: "none", color: colors.primary, cursor: "pointer", padding: 0, fontSize: 13, lineHeight: 1 }}>×</button>
//                         </span>
//                       );
//                     })}
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         )} */}

//                 {/* ── TAB 4: Resumo ── */}
//                 {tab === 3 && (
//                     <>
//                         <div style={s.instrucoes}>
//                             <p style={s.instrTitle}>📋 Instruções ao Fornecedor</p>
//                             {[
//                                 "Todas as informações aqui preenchidas são verdadeiras e poderão ser alteradas apenas mediante assinatura de uma nova ficha cadastral.",
//                                 "O fornecimento só está autorizado mediante envio de PEDIDO DE COMPRA, exceto para prestação de serviços.",
//                                 "Na nota fiscal deverá conter o número do pedido de compra e filial informado no XML e nos dados complementares.",
//                                 "Notas emitidas com informações divergentes (prazo, forma de pagamento, sem pedido) poderão ser recusadas.",
//                                 "Qualquer tratativa diferente deverá ser previamente autorizada pelo comprador da categoria negociada.",
//                             ].map((t, i) => <p key={i} style={s.instrItem}>• {t}</p>)}
//                         </div>

//                         {[
//                             {
//                                 title: "🏢 Identificação", rows: [
//                                     ["Razão Social", form.razaoSocial], ["Nome Fantasia", form.nomeFantasia],
//                                     ["CNPJ", form.cnpj], ["Cidade/UF", `${form.cidade} / ${form.estado}`],
//                                     ["Telefone", form.telefoneFix || form.telefoneCel],
//                                 ]
//                             },
//                             {
//                                 title: "📦 Insumos e Regiões", rows: [
//                                     ["Insumos", form.insumos.join(", ") || "—"],
//                                     ["Regiões", [...form.regioes, form.outraUF].filter(Boolean).join(", ") || "—"],
//                                 ]
//                             },
//                             {
//                                 title: "💳 Pagamento", rows: [
//                                     ["Formas", form.formasPagamento.join(", ") || "—"],
//                                     ["Prazo", form.prazo || "—"], ["Banco", form.banco || "—"],
//                                     ["Tipo Fornecedor", form.tipoFornecedor[0] === "N" ? form.tipoFornecedor[1] : form.tipoFornecedor[0] || "—"],
//                                     ["Nota Fiscal", form.tiposNF.join(", ") || "—"],
//                                 ]
//                             },
//                             // {
//                             //     title: "🗂️ Categorias", rows: [
//                             //         ["Qtd. selecionadas", form.categoriasSel.length],
//                             //     ]
//                             // },
//                         ].map(({ title, rows }) => (
//                             <div key={title} style={s.section}>
//                                 <div style={s.sectionHeader}><span style={s.sectionTitle}>{title}</span></div>
//                                 <div style={s.sectionBody}>
//                                     {rows.map(([k, v]) => (
//                                         <div key={k} style={{ display: "flex", gap: 12, marginBottom: 8, fontSize: 13 }}>
//                                             <span style={{ minWidth: 160, color: colors.muted, fontWeight: 600 }}>{k}</span>
//                                             <span style={{ color: colors.text }}>{v || <em style={{ color: "#bbb" }}>não preenchido</em>}</span>
//                                         </div>
//                                     ))}
//                                 </div>
//                             </div>
//                         ))}
//                     </>
//                 )}

//                 {/* Navigation Buttons */}
//                 <div style={s.btnRow}>
//                     {tab > 0 && (
//                         <button style={s.btnSecondary} onClick={() => setTab(t => t - 1)}>← Anterior</button>
//                     )}
//                     {tab < TABS.length - 1 ? (
//                         <button style={s.btnPrimary} onClick={() => setTab(t => t + 1)}>Próximo →</button>
//                     ) : (
//                         <>
//                             <button style={s.btnPrimary} onClick={() => setSubmitted(true)}>✔ Enviar Ficha</button>
//                             <input style={s.btnDownload} id="anexo" type="file" accept="image/*" onChange={(e) => setArquivo(e.target.files)} />
//                             <label
//                                 htmlFor="anexo"
//                                 style={arquivo.length > 0 ? {
//                                     background: "#fff",
//                                     color: "#C8102E",
//                                     border:" 1px solid #C8102E",
//                                     padding: "12px 20px",
//                                     borderRadius: "8px",
//                                     cursor: "pointer",
//                                     display: "inline-block",
//                                     justifyItemsItems: "center"
//                                 } :
//                                     {
//                                         background: "#C8102E",
//                                         color: "#ffff",
//                                         padding: "12px 20px",
//                                         borderRadius: "8px",
//                                         cursor: "pointer",
//                                         display: "inline-block",
//                                         justifyItemsItems: "center"
//                                     }


//                                 }
//                             >
//                                 <MdOutlineAttachFile /> Carregar Arquivo
//                             </label>
//                             {arquivo.length > 0  && (
//                                 <span style={{ marginLeft: 10 }}>
//                                   {arquivo[0].name}
//                                 </span>
//                             )}

//                             <PDFDownloadLink
//                                 document={
//                                     <FichaFornecedorPDF
//                                         dados={form}
//                                     />
//                                 }
//                                 fileName={`Ficha_${form.razaoSocial}.pdf`}
//                             >
//                                 {({ loading }) => (
//                                     <button
//                                         style={s.btnPrimary}
//                                     >
//                                         {loading
//                                             ? "Gerando PDF..."
//                                             : "📄 Baixar PDF"}
//                                     </button>
//                                 )}
//                             </PDFDownloadLink>

//                         </>
//                     )}

//                 </div>
//             </div>
//         </div>
//     );
// }
