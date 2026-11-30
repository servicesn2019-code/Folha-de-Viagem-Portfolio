const horarios = "Horários a confirmar com o clube";
const contacto = "Contacto a confirmar";
const municipio = "Câmara Municipal: 253 310 500";
const senior = "Sénior e formação";
const sede = "Vila Verde e Barbudo";
const prado = "Vila de Prado";
const pico = "Pico de Regalados, Gondiães e Mós";
const aboim = "Aboim da Nóbrega e Gondomar";
const varios = "Vários locais no concelho";
const pavilhao = "Pavilhão Gimnodesportivo de Cervães";
const praia = "Praia Fluvial do Faial, Vila de Prado";

function ficha(freguesia, nome, morada, escalões, hora = horarios, telefone = contacto) {
  return { freguesia, nome, morada, escalões, hora, telefone };
}
function futebol(freguesia, nome, local = freguesia) {
  return ficha(freguesia, nome, `Campo de jogos de ${local} (morada a confirmar)`, senior);
}
function ginastica(freguesia, morada, hora = "A confirmar com a Junta de Freguesia") {
  return ficha(freguesia, "Seniores Ativos", morada, "Reformados ou maiores de 60 anos", hora, municipio);
}

const catalogo = {
  Futebol: [
    futebol(aboim, "AD de Aboim", "Aboim da Nóbrega"),
    futebol("Freiriz", "Os Regadinhas de Freiriz"),
    futebol("Lage", "AD da Lage"),
    futebol("Lanhas", "GCDR de Lanhas"),
    futebol("Marrancos e Arcozelo", "GDR Marrancos", "Marrancos"),
    futebol("Oleiros", "ACDR de Oleiros"),
    futebol(pico, "ACRD Pico de Regalados", "Pico de Regalados"),
    futebol("Ribeira do Neiva", "GRD da Ribeira do Neiva"),
    futebol("Sande, Vilarinho, Barros e Gomide", "ACRD de Vilarinho", "Sande"),
    futebol("Turiz", "ADCR de Turiz"),
    futebol(prado, "Grupo Desportivo de Prado"),
    ficha(sede, "Vilaverdense Futebol Clube", "Campo da Cruz do Reguengo, Vila Verde", senior),
  ],
  Voleibol: [ficha(sede, "Vila Verde Atlético Clube", "Pavilhão da EB 2,3 de Vila Verde",
    "Seniores femininos (III Divisão Nacional)", "Jogos em casa ao domingo; treinos a confirmar")],
  "Hóquei em patins": [ficha("Cervães", "Cervães Ativo", pavilhao, "Primeira equipa de hóquei em patins do concelho")],
  "Patinagem artística": [ficha("Cervães", "Cervães Ativo", pavilhao,
    "Benjamins, infantis, juniores (Liga Minhota e Liga Esperança)")],
  Taekwondo: [ficha(prado, "Grupo Desportivo de Prado", "Vila de Prado (local de treino a confirmar)",
    "Formação e competição, masculino e feminino")],
  Karaté: [ficha(sede, "Centro de Karaté Shotokan de Vila Verde", "Local de treino a confirmar", "A confirmar")],
  Natação: [
    ficha("Ribeira do Neiva", "Piscina Municipal da Ribeira do Neiva", "Rio Mau, junto ao Parque de Jogos",
      "Piscina ao ar livre, de uso recreativo", "Aberta só no verão (datas a confirmar)"),
    ficha(prado, "Piscina Municipal da Vila de Prado", "Piscina Municipal da Vila de Prado",
      "Escola de natação e regime livre", "Consultar a Câmara Municipal"),
    ficha(sede, "Piscina Municipal de Vila Verde", "Piscinas Municipais de Vila Verde",
      "Escola de natação, regime livre, cursos de verão", "Consultar a Câmara Municipal"),
  ],
  Canoagem: [ficha(prado, "Clube Náutico de Prado", praia, "Formação e alta competição")],
  Triatlo: [ficha(prado, "Clube Náutico de Prado", praia, "Organiza o Triatlo Cross de Prado")],
  "Trail e atletismo": [
    ficha("Ribeira do Neiva", "Ribeitrail", "Ribeira do Neiva", "Equipa de trail"),
    ficha(sede, "Vila Verde a Correr", "Vila Verde (ponto de encontro a confirmar)", "Equipa federada de trail"),
  ],
  BTT: [
    ficha("Lanhas", "Associação Desportiva Trilhos de Força", "Partida junto à Junta de Freguesia de Lanhas",
      "Organiza o passeio BTT TransMixões (40 e 70 km)", "Passeios anuais (datas a anunciar)"),
    ficha(prado, "Grupo Desportivo de Prado", prado, "Passeios de BTT (percursos de 20 e 40 km)",
      "Passeios ao sábado, 9h00 (datas a anunciar)"),
  ],
  "Bicicleta em família": [ficha(varios, "KidicalMass Vila Verde", "Percursos anunciados em cada passeio",
    "Passeios de bicicleta para crianças e famílias", "Datas anunciadas nas redes sociais",
    "Página KidicalMass Vila Verde nas redes sociais")],
  Caminhada: [
    ficha(aboim, "Rede de trilhos de Aboim da Nóbrega e Gondomar",
      "Trilho de Aboim da Nóbrega (12 km) e Trilho do Fojo do Lobo e Nascente do Vade (13 km)",
      "Trilhos sinalizados, com miradouros e painéis", "Acesso livre todo o ano", municipio),
    ficha("Valdreu", "Trilho Mixões da Serra – Valdreu", "Mixões da Serra a Valdreu (13 km)",
      "Trilho sinalizado, dificuldade média", "Acesso livre todo o ano", municipio),
    ficha(varios, "Trilhos de Vila Verde", "Trilhos e caminhadas por todo o concelho",
      "Turismo de natureza", "Caminhadas anunciadas na página", "Página Trilhos de Vila Verde no Facebook"),
  ],
  Padel: [ficha("Sabariz", "Great Padel", "Complexo Great Sport, junto à zona desportiva da Cruz do Reguengo",
    "6 campos, 2 de competição", "Reservas a confirmar com o complexo")],
  Tiro: [ficha("Sabariz", "Clube de Caça e Pesca de Vila Verde", "Carreira de tiro junto à Cruz do Reguengo", "Fosso olímpico")],
  Motocrosse: [ficha(pico, "Pista de Motocrosse de Pico de Regalados", "Pista de Motocrosse de Pico de Regalados",
    "Provas de motocrosse e quadcrosse", "Provas anuais na primavera")],
  "Ginástica sénior": [
    ginastica("Esqueiros, Nevogilde e Travassós", "Esqueiros (local exato a confirmar)"),
    ginastica("Esqueiros, Nevogilde e Travassós", "Travassós (local exato a confirmar)"),
    ginastica("Outros centros no concelho", "Escolas e juntas de freguesia (lista a confirmar)", "A confirmar com a Câmara"),
    ginastica(sede, "Junta de Freguesia de Vila Verde e Barbudo", "A confirmar com a Câmara"),
    ginastica(sede, "Casa da Música"),
  ],
  "Walking football": [ficha(varios, "Walking football (Câmara Municipal)", "Locais a confirmar com a Câmara",
    "Futebol a andar, para seniores", "A confirmar com a Câmara", municipio)],
};
