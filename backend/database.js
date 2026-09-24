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

// Usuarios (auditores) iniciais (importados da planilha de auditores).
// Todos comecam com a senha "1234" - troque depois em um sistema real.
const USUARIOS_INICIAIS = [
              {
                "usuario": "ana.beatriz",
                "senha": "1234",
                "nome": "Ana Beatriz Carvalho",
                "especialidade": "Neurologia",
                "matricula": "REP001"
              },
              {
                "usuario": "rafael.oliveira",
                "senha": "1234",
                "nome": "Rafael Oliveira Nunes",
                "especialidade": "Neurologia",
                "matricula": "REP002"
              },
              {
                "usuario": "mariana.costa",
                "senha": "1234",
                "nome": "Mariana Costa Almeida",
                "especialidade": "Neurologia",
                "matricula": "REP003"
              },
              {
                "usuario": "felipe.andrade",
                "senha": "1234",
                "nome": "Felipe Andrade Rocha",
                "especialidade": "Neurologia",
                "matricula": "REP004"
              },
              {
                "usuario": "juliana.ferreira",
                "senha": "1234",
                "nome": "Juliana Ferreira Lima",
                "especialidade": "Psiquiatria",
                "matricula": "REP005"
              },
              {
                "usuario": "bruno.henrique",
                "senha": "1234",
                "nome": "Bruno Henrique Souza",
                "especialidade": "Psiquiatria",
                "matricula": "REP006"
              },
              {
                "usuario": "camila.ribeiro",
                "senha": "1234",
                "nome": "Camila Ribeiro Tavares",
                "especialidade": "Psiquiatria",
                "matricula": "REP007"
              },
              {
                "usuario": "lucas.martins",
                "senha": "1234",
                "nome": "Lucas Martins Pereira",
                "especialidade": "Gastroenterologia",
                "matricula": "REP008"
              },
              {
                "usuario": "patricia.gomes",
                "senha": "1234",
                "nome": "Patrícia Gomes Barros",
                "especialidade": "Gastroenterologia",
                "matricula": "REP009"
              },
              {
                "usuario": "thiago.azevedo",
                "senha": "1234",
                "nome": "Thiago Azevedo Pinto",
                "especialidade": "Gastroenterologia",
                "matricula": "REP010"
              },
              {
                "usuario": "fernanda.lopes",
                "senha": "1234",
                "nome": "Fernanda Lopes Cardoso",
                "especialidade": "Gastroenterologia",
                "matricula": "REP011"
              },
              {
                "usuario": "rodrigo.mendes",
                "senha": "1234",
                "nome": "Rodrigo Mendes Farias",
                "especialidade": "Urologia",
                "matricula": "REP012"
              },
              {
                "usuario": "aline.santos",
                "senha": "1234",
                "nome": "Aline Santos Moreira",
                "especialidade": "Urologia",
                "matricula": "REP013"
              },
              {
                "usuario": "gustavo.teixeira",
                "senha": "1234",
                "nome": "Gustavo Teixeira Ramos",
                "especialidade": "Urologia",
                "matricula": "REP014"
              },
              {
                "usuario": "larissa.duarte",
                "senha": "1234",
                "nome": "Larissa Duarte Campos",
                "especialidade": "Ortopedia",
                "matricula": "REP015"
              },
              {
                "usuario": "vinicius.correia",
                "senha": "1234",
                "nome": "Vinícius Correia Braga",
                "especialidade": "Ortopedia",
                "matricula": "REP016"
              },
              {
                "usuario": "natalia.freitas",
                "senha": "1234",
                "nome": "Natália Freitas Xavier",
                "especialidade": "Ortopedia",
                "matricula": "REP017"
              },
              {
                "usuario": "eduardo.nogueira",
                "senha": "1234",
                "nome": "Eduardo Nogueira Pires",
                "especialidade": "Otorrinolaringologia",
                "matricula": "REP018"
              },
              {
                "usuario": "renata.vasconcelos",
                "senha": "1234",
                "nome": "Renata Vasconcelos Dias",
                "especialidade": "Otorrinolaringologia",
                "matricula": "REP019"
              },
              {
                "usuario": "marcelo.antunes",
                "senha": "1234",
                "nome": "Marcelo Antunes Feitosa",
                "especialidade": "Reumatologia",
                "matricula": "REP020"
              },
              {
                "usuario": "beatriz.cunha",
                "senha": "1234",
                "nome": "Beatriz Cunha Macedo",
                "especialidade": "Reumatologia",
                "matricula": "REP021"
              },
              {
                "usuario": "isabela.monteiro",
                "senha": "1234",
                "nome": "Isabela Monteiro Fonseca",
                "especialidade": "Dermatologia",
                "matricula": "REP022"
              },
              {
                "usuario": "gabriel.siqueira",
                "senha": "1234",
                "nome": "Gabriel Siqueira Prado",
                "especialidade": "Endocrinologia",
                "matricula": "REP023"
              },
              {
                "usuario": "carolina.batista",
                "senha": "1234",
                "nome": "Carolina Batista Nunes",
                "especialidade": "Nutrição e Suplementos",
                "matricula": "REP024"
              },
              {
                "usuario": "diego.ramos",
                "senha": "1234",
                "nome": "Diego Ramos Cavalcanti",
                "especialidade": "Nutrição e Suplementos",
                "matricula": "REP025"
              },
              {
                "usuario": "priscila.araujo",
                "senha": "1234",
                "nome": "Priscila Araújo Bittencourt",
                "especialidade": "Infectologia",
                "matricula": "REP026"
              },
              {
                "usuario": "andre.luiz",
                "senha": "1234",
                "nome": "André Luiz Pacheco",
                "especialidade": "Cardiologia",
                "matricula": "REP027"
              },
              {
                "usuario": "vanessa.melo",
                "senha": "1234",
                "nome": "Vanessa Melo Guimarães",
                "especialidade": "Angiologia",
                "matricula": "REP028"
              }
            ];

// Cria o arquivo do banco na primeira vez que o servidor rodar,
// ja com o catalogo de remedios e os usuarios (auditores) da planilha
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
          usuarios: USUARIOS_INICIAIS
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

// Cria um novo pedido com um auditor e uma lista de itens.
// Cada item chega como { remedio_id, quantidade }; aqui buscamos os dados
// completos do remedio no catalogo (nome, dimensoes, peso) para guardar junto do pedido.
function inserirPedido({ auditor, itens }) {
  const dados = carregarDados();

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
    auditor,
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

// Lista os itens (remedios) ainda nao processados pelo robo,
// ja achatados (um item por linha) e com dados do pedido/auditor junto
function listarItensPendentes() {
  const dados = carregarDados();
  const itensPendentes = [];

  dados.pedidos.forEach((pedido) => {
    pedido.itens.forEach((item) => {
      if (item.status === 'pendente') {
        itensPendentes.push({
          pedido_id: pedido.id,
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

// Atualiza o status de um item especifico dentro de um pedido (usado pelo braco robotico)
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

// Marca o pedido inteiro como finalizado (simula o braco robotico concluindo o processo):
// registra o horario de termino e marca todos os itens como "concluido".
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

// Confere usuario e senha; retorna os dados do auditor se for valido, ou null
function validarLogin(usuario, senha) {
  const dados = carregarDados();
  const usuarios = dados.usuarios || [];
  const encontrado = usuarios.find(
    (u) => u.usuario === usuario && u.senha === senha
  );
  if (!encontrado) return null;

  return {
    nome: encontrado.nome,
    especialidade: encontrado.especialidade || null,
    matricula: encontrado.matricula || null
  };
}

// Cria um novo usuario. Retorna o usuario criado, ou null se o "usuario" ja existir.
function criarUsuario({ nome, usuario, senha, especialidade }) {
  const dados = carregarDados();
  if (!dados.usuarios) {
    dados.usuarios = [];
  }

  const jaExiste = dados.usuarios.some((u) => u.usuario === usuario);
  if (jaExiste) {
    return null;
  }

  const novoUsuario = { usuario, senha, nome, especialidade, matricula: null };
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
  validarLogin,
  criarUsuario
};
