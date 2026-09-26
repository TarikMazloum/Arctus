const fs = require('fs');
const path = require('path');

// Arquivo que funciona como nosso "banco de dados" (sem depender de modulos nativos)
const DB_FILE = path.join(__dirname, 'arctus.json');

// Catalogo inicial de remedios (importado da planilha de produtos)
const REMEDIOS_INICIAIS = [
              {
                "id": 10000,
                "nome": "ALOIS 10MG CX C/7 CP",
                "dimensoes": "72x25x115mm",
                "peso_kg": 0.016
              },
              {
                "id": 10001,
                "nome": "ALOIS GOTAS 10MG/ML 15ML",
                "dimensoes": "47x36x75mm",
                "peso_kg": 0.061
              },
              {
                "id": 10002,
                "nome": "ARPADOL 400MG CX C/5 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.017
              },
              {
                "id": 10003,
                "nome": "AZULFIN 500MG CX C/15 CP",
                "dimensoes": "72x25x115mm",
                "peso_kg": 0.036
              },
              {
                "id": 10004,
                "nome": "COLCHIS 0,5MG CX C/15 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.013
              },
              {
                "id": 10005,
                "nome": "DESOL 200UI/GT CX C/1 FR 2ML",
                "dimensoes": "47x36x75mm",
                "peso_kg": 0.038
              },
              {
                "id": 10006,
                "nome": "DIGELIV 400 FCC GALU CX C/2 SACHES",
                "dimensoes": "79x25x104mm",
                "peso_kg": 0.016
              },
              {
                "id": 10007,
                "nome": "DONAREN 50MG CX C/5 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.013
              },
              {
                "id": 10008,
                "nome": "DONAREN RETARD 150MG CX C/5",
                "dimensoes": "46x21x97mm",
                "peso_kg": 0.015
              },
              {
                "id": 10009,
                "nome": "FITOSCAR 10G",
                "dimensoes": "47x28x135mm",
                "peso_kg": 0.022
              },
              {
                "id": 10010,
                "nome": "LABIRIN 24MG CX C/15 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.013
              },
              {
                "id": 10011,
                "nome": "LACTOSIL 10.000 FCC ALU CX C/2 SACHES",
                "dimensoes": "79x25x104mm",
                "peso_kg": 0.016
              },
              {
                "id": 10012,
                "nome": "LACTOSIL 10.000 FCC CX C/2 COMPRIMIDOS",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.115
              },
              {
                "id": 10013,
                "nome": "LACTOSIL 4.500 FCC ALU CX C/2 SACHES",
                "dimensoes": "79x25x104mm",
                "peso_kg": 0.02
              },
              {
                "id": 10014,
                "nome": "LACTOSIL 4.500 FCC CX C/2 COMPRIMIDOS",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.009
              },
              {
                "id": 10015,
                "nome": "LEVOXIN 500MG CX C/3 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.014
              },
              {
                "id": 10016,
                "nome": "LEVOXIN 750MG CX C/3 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.024
              },
              {
                "id": 10017,
                "nome": "LONIUM 40MG CX C/5 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.012
              },
              {
                "id": 10018,
                "nome": "MECLIN 25MG CX C/5 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.013
              },
              {
                "id": 10019,
                "nome": "MECLIN 50MG CX C/5 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.014
              },
              {
                "id": 10020,
                "nome": "MIOSAN 5MG C/ 2 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.01
              },
              {
                "id": 10021,
                "nome": "MIOSAN CAF 10/60 MG CX C/2 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.015
              },
              {
                "id": 10022,
                "nome": "MIOSAN CAF 5/30 MG CX C/2 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.005
              },
              {
                "id": 10023,
                "nome": "MOMENT 0,025% CREME 25G",
                "dimensoes": "47x30x155mm",
                "peso_kg": 0.043
              },
              {
                "id": 10024,
                "nome": "POSTEC POMADA 5G",
                "dimensoes": "47x28x135mm",
                "peso_kg": 0.024
              },
              {
                "id": 10025,
                "nome": "RETEMIC 5MG CX C/15 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.013
              },
              {
                "id": 10026,
                "nome": "RETEMIC UD 10MG CX C/8 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.012
              },
              {
                "id": 10027,
                "nome": "REUQUINOL 400MG CX C/6 CP",
                "dimensoes": "72x25x115mm",
                "peso_kg": 0.024
              },
              {
                "id": 10028,
                "nome": "TRATURIL 5,631G/8G CX C/1 ENV",
                "dimensoes": "95x25x104mm",
                "peso_kg": 0.026
              },
              {
                "id": 10029,
                "nome": "UNOPROST 2 MG CX C/15 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.013
              },
              {
                "id": 10030,
                "nome": "UNOPROST 4MG CX C/ 15 CPR",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.014
              },
              {
                "id": 10031,
                "nome": "URO VAXOM 6 MG CX C/5 CAP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.016
              },
              {
                "id": 10032,
                "nome": "VELUS CX C/2 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.02
              },
              {
                "id": 10033,
                "nome": "INSIT 50MG CX C/7 CAPS",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.013
              },
              {
                "id": 10034,
                "nome": "INSIT 75MG CX C/7 CAPS",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.013
              },
              {
                "id": 10035,
                "nome": "MOTILEX CX C/2 CAPS",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.008
              },
              {
                "id": 10036,
                "nome": "ALOIS 20MG C/10 CP",
                "dimensoes": "72x25x115mm",
                "peso_kg": 0.016
              },
              {
                "id": 10037,
                "nome": "MOTILEX HA C2 CAPS",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.009
              },
              {
                "id": 10038,
                "nome": "LACTOSIL FLORA CX C/4 CAPS",
                "dimensoes": "55x25x115mm",
                "peso_kg": 0.01
              },
              {
                "id": 10039,
                "nome": "INILOK 40MG CX C/ 3 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.013
              },
              {
                "id": 10040,
                "nome": "LITOCIT 15MEQ CX C/15CP",
                "dimensoes": "56x54x110mm",
                "peso_kg": 0.076
              },
              {
                "id": 10041,
                "nome": "PROBID CX C/2 CAPS",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.097
              },
              {
                "id": 10042,
                "nome": "PROBIANS CX C/2 CAPS",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.097
              },
              {
                "id": 10043,
                "nome": "ENIAGOR 50MG/ML SOLUCAO CAPILAR 25ML",
                "dimensoes": "85x50x115mm",
                "peso_kg": 0.081
              },
              {
                "id": 10044,
                "nome": "LOGNIS C/4 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.014
              },
              {
                "id": 10045,
                "nome": "MAG B C/2 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.011
              },
              {
                "id": 10046,
                "nome": "INSIT 25MG C/7 CAPS",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.013
              },
              {
                "id": 10047,
                "nome": "FLANCOX 500MG C/2 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.013
              },
              {
                "id": 10048,
                "nome": "SPASMEX 30MG CX C/10 CP",
                "dimensoes": "45x20x105mm",
                "peso_kg": 0.016
              },
              {
                "id": 10049,
                "nome": "INSIT 100MG CX C/7 CAPS",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.015
              },
              {
                "id": 10050,
                "nome": "INSERIS XR 300MG CX C/10 CP",
                "dimensoes": "53.5x25.5x110mm",
                "peso_kg": 0.02
              },
              {
                "id": 10051,
                "nome": "INSERIS XR 150MG CX C/10 CP",
                "dimensoes": "53.5x25.5x110mm",
                "peso_kg": 0.02
              },
              {
                "id": 10052,
                "nome": "XAFAC 2,5MG CX C7 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.012
              },
              {
                "id": 10053,
                "nome": "XAFAC 15MG CX C7 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.012
              },
              {
                "id": 10054,
                "nome": "XAFAC 20MG CX C7 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.013
              },
              {
                "id": 10055,
                "nome": "XAFAC 10MG CX C5 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.012
              },
              {
                "id": 10056,
                "nome": "RAHIME 8MG CX C5 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.012
              },
              {
                "id": 10057,
                "nome": "DIGELIV 400 GALU CX C/2 CP MAST",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.013
              },
              {
                "id": 10058,
                "nome": "FLANCOX 600MG CX C/2 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.015
              },
              {
                "id": 10059,
                "nome": "ZANIDIP 10MG C/5 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.012
              },
              {
                "id": 10060,
                "nome": "MECLIN JET 25MG CX C/2 CP MAST",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.012
              },
              {
                "id": 10061,
                "nome": "MECLIN JET 50MG CX C/2 CP MAST",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.013
              },
              {
                "id": 10062,
                "nome": "MOTILEX HA+MSM CX C/2 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.011
              },
              {
                "id": 10063,
                "nome": "ATENTAH 10MG CX C10 CAPS",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.012
              },
              {
                "id": 10064,
                "nome": "ATENTAH 18MG CX C10 CAPS",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.012
              },
              {
                "id": 10065,
                "nome": "ATENTAH 40MG CX C10 CAPS",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.012
              },
              {
                "id": 10066,
                "nome": "ATENTAH 25MG CX C/10 CAPS",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.012
              },
              {
                "id": 10067,
                "nome": "MICPURE 50MG CX C5 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.013
              },
              {
                "id": 10068,
                "nome": "TANDUO 0,4MG + 0,5MG CX C/4 CAPS",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.013
              },
              {
                "id": 10069,
                "nome": "MIOSAN ODT 5MG CX C/ 2 CP OROD",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.011
              },
              {
                "id": 10070,
                "nome": "MIOSAN ODT 10MG CX C/ 2 CP OROD",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.011
              },
              {
                "id": 10071,
                "nome": "DUEPOLI ER 250MG CX C6 CP",
                "dimensoes": "72x25x115mm",
                "peso_kg": 0.022
              },
              {
                "id": 10072,
                "nome": "DUEPOLI ER 500MG CX C6 CP",
                "dimensoes": "72x25x115mm",
                "peso_kg": 0.026
              },
              {
                "id": 10073,
                "nome": "LABIRIN XR 32MG CX C 5 CP",
                "dimensoes": "55x25x115mm",
                "peso_kg": 0.015
              },
              {
                "id": 10074,
                "nome": "LABIRIN XR 48MG CX C 5 CP",
                "dimensoes": "55x25x115mm",
                "peso_kg": 0.016
              },
              {
                "id": 10075,
                "nome": "DOBEVEN 500MG CX C/4 CAP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.014
              },
              {
                "id": 10076,
                "nome": "LECZA XR 500MG CX C/7 CPRV",
                "dimensoes": "55x25x115mm",
                "peso_kg": 0.019
              },
              {
                "id": 10077,
                "nome": "LECZA XR 750MG CX C/7 CPRV",
                "dimensoes": "55x25x115mm",
                "peso_kg": 0.021
              },
              {
                "id": 10078,
                "nome": "INPRUV DK 7.000UI+100MCG C/2 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.013
              },
              {
                "id": 10079,
                "nome": "INPRUV DK 50.000UI+100MCG C/2 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.014
              },
              {
                "id": 10080,
                "nome": "EXTIMA BAUNILHA CX C/1 SACHE",
                "dimensoes": "84x25x150mm",
                "peso_kg": 0.042
              },
              {
                "id": 10081,
                "nome": "EXTIMA BANANA CX C/1 SACHE",
                "dimensoes": "84x25x150mm",
                "peso_kg": 0.042
              },
              {
                "id": 10082,
                "nome": "EXTIMA CHOCOLATE CX C/1 SACHE",
                "dimensoes": "84x25x150mm",
                "peso_kg": 0.042
              },
              {
                "id": 10083,
                "nome": "MICROBIX CX C/2 CAPS",
                "dimensoes": "45x12x60mm",
                "peso_kg": 0.009
              },
              {
                "id": 10084,
                "nome": "MECLIN MOVE 25MG CX C/2 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.012
              },
              {
                "id": 10085,
                "nome": "PAXORAL 7MG CX C/5 CAP",
                "dimensoes": "50x21x105mm",
                "peso_kg": 0.014
              },
              {
                "id": 10086,
                "nome": "PAXORAL 3,5MG CX C/5 CAP",
                "dimensoes": "50x21x105mm",
                "peso_kg": 0.014
              },
              {
                "id": 10087,
                "nome": "COBI-12 1000MCG CX C/4 CP SUB",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.011
              },
              {
                "id": 10088,
                "nome": "FLORACOL CX C/2 SACHES",
                "dimensoes": "72x42x115mm",
                "peso_kg": 0.017
              },
              {
                "id": 10089,
                "nome": "SIL-HP 4MG CX C/4 CAPS",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.012
              },
              {
                "id": 10090,
                "nome": "SIL-HP 8MG CX C/4 CAPS",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.013
              },
              {
                "id": 10091,
                "nome": "ADEQUA 1000MG CX C/1 SACHE",
                "dimensoes": "79x25x104mm",
                "peso_kg": 0.021
              },
              {
                "id": 10092,
                "nome": "LENIX 50MG CX C/ 2 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.012
              },
              {
                "id": 10093,
                "nome": "LURATT 20MG CX C10 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.013
              },
              {
                "id": 10094,
                "nome": "LURATT 40MG CX C10 CP",
                "dimensoes": "49x20x104mm",
                "peso_kg": 0.014
              },
              {
                "id": 10095,
                "nome": "INSIT SOLUCAO ORAL 25MG/ML 18ML",
                "dimensoes": "72x42x115mm",
                "peso_kg": 0.057
              }
            ];

// Catalogo de AUDITORES (pessoas para quem os pedidos sao feitos).
// Importante: auditores NAO fazem login no sistema - eles so aparecem
// numa lista para o solicitante escolher "para qual auditor e esse pedido".
const AUDITORES_INICIAIS = [
              {
                "id": 1,
                "matricula": "REP001",
                "nome": "Ana Beatriz Carvalho",
                "especialidade": "Neurologia"
              },
              {
                "id": 2,
                "matricula": "REP002",
                "nome": "Rafael Oliveira Nunes",
                "especialidade": "Neurologia"
              },
              {
                "id": 3,
                "matricula": "REP003",
                "nome": "Mariana Costa Almeida",
                "especialidade": "Neurologia"
              },
              {
                "id": 4,
                "matricula": "REP004",
                "nome": "Felipe Andrade Rocha",
                "especialidade": "Neurologia"
              },
              {
                "id": 5,
                "matricula": "REP005",
                "nome": "Juliana Ferreira Lima",
                "especialidade": "Psiquiatria"
              },
              {
                "id": 6,
                "matricula": "REP006",
                "nome": "Bruno Henrique Souza",
                "especialidade": "Psiquiatria"
              },
              {
                "id": 7,
                "matricula": "REP007",
                "nome": "Camila Ribeiro Tavares",
                "especialidade": "Psiquiatria"
              },
              {
                "id": 8,
                "matricula": "REP008",
                "nome": "Lucas Martins Pereira",
                "especialidade": "Gastroenterologia"
              },
              {
                "id": 9,
                "matricula": "REP009",
                "nome": "Patrícia Gomes Barros",
                "especialidade": "Gastroenterologia"
              },
              {
                "id": 10,
                "matricula": "REP010",
                "nome": "Thiago Azevedo Pinto",
                "especialidade": "Gastroenterologia"
              },
              {
                "id": 11,
                "matricula": "REP011",
                "nome": "Fernanda Lopes Cardoso",
                "especialidade": "Gastroenterologia"
              },
              {
                "id": 12,
                "matricula": "REP012",
                "nome": "Rodrigo Mendes Farias",
                "especialidade": "Urologia"
              },
              {
                "id": 13,
                "matricula": "REP013",
                "nome": "Aline Santos Moreira",
                "especialidade": "Urologia"
              },
              {
                "id": 14,
                "matricula": "REP014",
                "nome": "Gustavo Teixeira Ramos",
                "especialidade": "Urologia"
              },
              {
                "id": 15,
                "matricula": "REP015",
                "nome": "Larissa Duarte Campos",
                "especialidade": "Ortopedia"
              },
              {
                "id": 16,
                "matricula": "REP016",
                "nome": "Vinícius Correia Braga",
                "especialidade": "Ortopedia"
              },
              {
                "id": 17,
                "matricula": "REP017",
                "nome": "Natália Freitas Xavier",
                "especialidade": "Ortopedia"
              },
              {
                "id": 18,
                "matricula": "REP018",
                "nome": "Eduardo Nogueira Pires",
                "especialidade": "Otorrinolaringologia"
              },
              {
                "id": 19,
                "matricula": "REP019",
                "nome": "Renata Vasconcelos Dias",
                "especialidade": "Otorrinolaringologia"
              },
              {
                "id": 20,
                "matricula": "REP020",
                "nome": "Marcelo Antunes Feitosa",
                "especialidade": "Reumatologia"
              },
              {
                "id": 21,
                "matricula": "REP021",
                "nome": "Beatriz Cunha Macedo",
                "especialidade": "Reumatologia"
              },
              {
                "id": 22,
                "matricula": "REP022",
                "nome": "Isabela Monteiro Fonseca",
                "especialidade": "Dermatologia"
              },
              {
                "id": 23,
                "matricula": "REP023",
                "nome": "Gabriel Siqueira Prado",
                "especialidade": "Endocrinologia"
              },
              {
                "id": 24,
                "matricula": "REP024",
                "nome": "Carolina Batista Nunes",
                "especialidade": "Nutrição e Suplementos"
              },
              {
                "id": 25,
                "matricula": "REP025",
                "nome": "Diego Ramos Cavalcanti",
                "especialidade": "Nutrição e Suplementos"
              },
              {
                "id": 26,
                "matricula": "REP026",
                "nome": "Priscila Araújo Bittencourt",
                "especialidade": "Infectologia"
              },
              {
                "id": 27,
                "matricula": "REP027",
                "nome": "André Luiz Pacheco",
                "especialidade": "Cardiologia"
              },
              {
                "id": 28,
                "matricula": "REP028",
                "nome": "Vanessa Melo Guimarães",
                "especialidade": "Angiologia"
              }
            ];

// SOLICITANTES sao os funcionarios da empresa que fazem login e registram
// os pedidos em nome de um auditor. Comecam com a senha "1234" - troque
// depois em um sistema real. Contas de exemplo, adicione outras pelo
// proprio site (tela "Cadastre-se aqui").
const SOLICITANTES_INICIAIS = [
              {
                "usuario": "jefferson.santos",
                "senha": "1234",
                "nome": "Jefferson Santos"
              },
              {
                "usuario": "camila.ferreira",
                "senha": "1234",
                "nome": "Camila Ferreira"
              },
              {
                "usuario": "admin",
                "senha": "1234",
                "nome": "Administrador"
              }
            ];

// Cria o arquivo do banco na primeira vez que o servidor rodar
function garantirArquivo() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(
      DB_FILE,
      JSON.stringify(
        {
          pedidos: [],
          proximoPedidoId: 1,
          proximoItemId: 1,
          remedios: REMEDIOS_INICIAIS,
          auditores: AUDITORES_INICIAIS,
          usuarios: SOLICITANTES_INICIAIS
        },
        null,
        2
      )
    );
  }
}

function carregarDados() {
  garantirArquivo();
  const conteudo = fs.readFileSync(DB_FILE, 'utf-8');
  return JSON.parse(conteudo);
}

function salvarDados(dados) {
  fs.writeFileSync(DB_FILE, JSON.stringify(dados, null, 2));
}

// Cria um novo pedido: quem fez a solicitacao (solicitante, funcionario logado),
// para qual auditor e (auditor_id, escolhido numa lista) e a lista de itens.
function inserirPedido({ solicitante, auditor_id, itens }) {
  const dados = carregarDados();

  const auditor = dados.auditores.find((a) => a.id === auditor_id);

  const itensCriados = itens.map((item) => {
    const remedioCatalogo = dados.remedios.find((r) => r.id === item.remedio_id);

    const itemCriado = {
      id: dados.proximoItemId,
      remedio_id: item.remedio_id,
      remedio: remedioCatalogo.nome,
      dimensoes: remedioCatalogo.dimensoes,
      peso_kg: remedioCatalogo.peso_kg,
      quantidade: item.quantidade,
      status: 'pendente'
    };
    dados.proximoItemId += 1;
    return itemCriado;
  });

  const novoPedido = {
    id: dados.proximoPedidoId,
    solicitante,
    auditor_id: auditor.id,
    auditor: auditor.nome,
    auditor_especialidade: auditor.especialidade,
    auditor_matricula: auditor.matricula,
    criado_em: new Date().toISOString(),
    finalizado_em: null,
    itens: itensCriados
  };

  dados.pedidos.push(novoPedido);
  dados.proximoPedidoId += 1;
  salvarDados(dados);

  return novoPedido;
}

// Lista todos os pedidos, do mais recente para o mais antigo
function listarPedidos() {
  const dados = carregarDados();
  return [...dados.pedidos].reverse();
}

// Lista os itens (remedios) ainda nao processados pelo robo
function listarItensPendentes() {
  const dados = carregarDados();
  const itensPendentes = [];

  dados.pedidos.forEach((pedido) => {
    pedido.itens.forEach((item) => {
      if (item.status === 'pendente') {
        itensPendentes.push({
          pedido_id: pedido.id,
          solicitante: pedido.solicitante,
          auditor: pedido.auditor,
          item_id: item.id,
          remedio_id: item.remedio_id,
          remedio: item.remedio,
          dimensoes: item.dimensoes,
          peso_kg: item.peso_kg,
          quantidade: item.quantidade
        });
      }
    });
  });

  return itensPendentes;
}

// Busca um pedido especifico pelo id
function buscarPedidoPorId(id) {
  const dados = carregarDados();
  return dados.pedidos.find((p) => p.id === Number(id)) || null;
}

// Atualiza o status de um item especifico dentro de um pedido
function atualizarStatusItem(pedidoId, itemId, status) {
  const dados = carregarDados();
  const pedido = dados.pedidos.find((p) => p.id === Number(pedidoId));
  if (!pedido) return null;

  const item = pedido.itens.find((i) => i.id === Number(itemId));
  if (!item) return null;

  item.status = status;
  salvarDados(dados);
  return item;
}

// Marca o pedido inteiro como finalizado (simula o braco robotico concluindo o processo)
function finalizarPedido(id) {
  const dados = carregarDados();
  const pedido = dados.pedidos.find((p) => p.id === Number(id));
  if (!pedido) return null;

  if (!pedido.finalizado_em) {
    pedido.finalizado_em = new Date().toISOString();
  }
  pedido.itens.forEach((item) => {
    item.status = 'concluido';
  });

  salvarDados(dados);
  return pedido;
}

// Lista os remedios disponiveis para pedido
function listarRemedios() {
  const dados = carregarDados();
  return dados.remedios || [];
}

// Busca um remedio do catalogo pelo id
function buscarRemedioPorId(id) {
  const dados = carregarDados();
  return (dados.remedios || []).find((r) => r.id === Number(id)) || null;
}

// Lista os auditores disponiveis (para escolher "para quem e o pedido")
function listarAuditores() {
  const dados = carregarDados();
  return dados.auditores || [];
}

// Busca um auditor do catalogo pelo id
function buscarAuditorPorId(id) {
  const dados = carregarDados();
  return (dados.auditores || []).find((a) => a.id === Number(id)) || null;
}

// Confere usuario e senha do SOLICITANTE (funcionario); retorna o nome se for valido
function validarLogin(usuario, senha) {
  const dados = carregarDados();
  const usuarios = dados.usuarios || [];
  const encontrado = usuarios.find(
    (u) => u.usuario === usuario && u.senha === senha
  );
  if (!encontrado) return null;

  return { nome: encontrado.nome };
}

// Cria um novo solicitante (funcionario que vai logar no sistema).
// Retorna o usuario criado, ou null se o "usuario" ja existir.
function criarUsuario({ nome, usuario, senha }) {
  const dados = carregarDados();
  if (!dados.usuarios) {
    dados.usuarios = [];
  }

  const jaExiste = dados.usuarios.some((u) => u.usuario === usuario);
  if (jaExiste) {
    return null;
  }

  const novoUsuario = { usuario, senha, nome };
  dados.usuarios.push(novoUsuario);
  salvarDados(dados);

  return novoUsuario;
}

module.exports = {
  inserirPedido,
  listarPedidos,
  listarItensPendentes,
  buscarPedidoPorId,
  atualizarStatusItem,
  finalizarPedido,
  listarRemedios,
  buscarRemedioPorId,
  listarAuditores,
  buscarAuditorPorId,
  validarLogin,
  criarUsuario
};
