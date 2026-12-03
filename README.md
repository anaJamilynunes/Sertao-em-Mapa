# SERTÃO EM MAPA

## 1. O PROBLEMA E O PÚBLICO-ALVO:

A população do município de Quixadá enfrenta severos transtornos decorrentes do
declínio da infraestrutura urbana, evidenciados por alagamentos recorrentes, vias
danificadas, descarte irregular de resíduos e deficiência na iluminação pública. Essa
situação é agravada pela ausência de um canal oficial e acessível de comunicação, o que
impossibilita o direcionamento eficaz das demandas comunitárias aos órgãos competentes.

## 2. O PROJETO E SEU OBJETIVO:

Diante dessa lacuna, o projeto Sertão em Mapa propõe o desenvolvimento de uma
plataforma web geolocalizada destinada ao registro e centralização de denúncias cidadãs.
O sistema visa organizar e conferir celeridade ao envio desses dados às autoridades
responsáveis, evidenciando a insatisfação popular e mobilizando a gestão pública contra a
inércia perante os problemas.

## 3. CONTATO COM A COMUNIDADE:

Foram realizadas entrevistas com variáveis públicos residentes em Quixadá, entre
as perguntas haviam:
    ● Quais os problemas urbanos mais persistentes na cidade?
    ● Como esse problema te afeta?
    ● Com qual frequência esses problemas ocorrem na sua região?

Link do documento com todas as perguntas referentes a entrevista: 
https://docs.google.com/document/d/15oGZKJA9MlpxA9MPQ4JsZuuiTT83p2VcuOTBqtZAYqc/edit?usp=sharing

Link do formulário criado com algumas perguntas: 
https://docs.google.com/forms/d/e/1FAIpQLSerCcTgarWp8YWpYhplpcjB3TeU4A98qId76UzrIl_oeK4WIA/viewform?usp=dialog

Link da planilha com as respostas do formulario:
https://docs.google.com/spreadsheets/d/1iBCQ1ZcrZE5D4e2nIXr358YYKL4Y4mEgmnuhNV06xms/edit?usp=sharing

Também foram realizadas perguntas acerca da plataforma, elas consistiam em:
    ● Se existisse um aplicativo/plataforma nacional ou regional onde você pudesse
apontar no mapa o problema da sua rua, anexar foto e ver se outros vizinhos
relataram o mesmo problema, você usaria?
    ● Que funcionalidades fariam você usar a plataforma?

Diante dessas perguntas, concluiu-se que o projeto teria ênfase na comunicação da população em denunciar esses problemas.

## 4. REQUISITOS FUNCIONAIS (RF):

- 1. RF01 - Cadastro e Autenticação de Usuários: O sistema deve permitir que novos
usuários (moradores) se cadastrem informando e-mail e senha, além de realizar o
login/logout na plataforma.
- 2. RF02 - Registro de Ocorrências: Permite que o usuário ajude a mapear problemas urbanos
por meio de ocorrências na plataforma de forma anônima, informando categoria, descrição textual, anexando foto e capturando a
geolocalização. Ex. de ocorrências: área de lixo acumulado, área perigosa, etc.
- 3. RF03 - Visualização Territorial e Mapas Interativos: O sistema deve exibir um mapa
interativo com os limites dos bairros de Quixadá e as ocorrências geolocalizadas.
- 4. RF04 - Camadas de Mapas Sobrepostas: O sistema deve permitir que o usuário
sobreponha diferentes camadas no mapa (ex: densidade demográfica, áreas de
risco de alagamento) para cruzamento de dados. 
- 5. RF05 - Monitorar ocorrência: O usuário pode monitorar as denúncias registradas e acompanhar em tempo real o andamento de cada queixa, verificando se o problema continua pendente, se já está em análise pelos órgãos responsáveis ou se foi definitivamente resolvido pela comunidade e pela gestão pública.


## 5. BENEFÍCIOS DA APLICAÇÃO:

- 1. Transparência e acesso à informação: Centraliza dados dispersos sobre
problemas urbanos (como alagamentos, acúmulo de lixo e obras paralisadas) em
um único canal geolocalizado, permitindo que a população acesse essas
informações de forma simples e direta.
- 2. Fiscalização cidadã e canal direto: Atua como um canal complementar que dá
visibilidade pública às ocorrências reportadas pelos cidadãos — com detalhes como
fotos e localização —, ampliando a pressão social sobre os órgãos responsáveis.
- 3. Prevenção de riscos e segurança comunitária: Ajuda os moradores a evitar rotas
de risco (especialmente em períodos chuvosos) e auxilia a gestão a priorizar
investimentos e monitorar pontos críticos que geram ameaças à saúde e à
segurança.
- 4. Unificação do fluxo de dados: Organiza denúncias que antes chegavam de forma
fragmentada em um formato consistente, permitindo acompanhar cada ocorrência
desde o registro até que a comunidade confirme sua persistência ou resolução.
- 5. Otimização da gestão pública: Fornece dados agregados e mapeados (como
mapas de calor e sobreposição de dados) para apoiar os órgãos de gestão na
priorização de recursos para situações urgentes.

## 6. SOLUÇÃO DO PROBLEMA IDENTIFICADO:

Para solucionar o problema identificado — que consiste na falta de um canal oficial para a população denunciar, no acúmulo de problemas estruturais nas ruas da cidade e no desconhecimento dessas ocorrências por parte dos órgãos responsáveis —, o projeto Sertão em Mapa consolida-se como uma plataforma web colaborativa e geolocalizada voltada ao monitoramento urbano em tempo real. Por meio de uma interface interativa dividida pelos bairros do município, qualquer morador devidamente cadastrado pode apontar diretamente no mapa o local exato de ocorrências como pontos de alagamento, vias danificadas, descarte irregular de lixo, obras paralisadas ou falhas na iluminação pública. Cada registro reúne evidências visuais (fotos), descrição detalhada, categorização e coordenadas geográficas precisas, garantindo rastreabilidade e credibilidade às informações.

## 7. FUNCIONALIDADES IMPLEMENTADAS.

O site conta com um mapa interativo de toda a cidade de Quixadá, no qual os usuários podem visualizar diferentes regiões, selecionar pontos específicos e demarcar áreas que apresentam problemas de infraestrutura. A plataforma disponibiliza as seguintes funcionalidades:

1. Registro de ocorrências: permite que os usuários registrem denúncias relacionadas aos problemas de infraestrutura encontrados na cidade, informando o local, o tipo de problema e uma descrição da situação.

2. Mapeamento de problemas: por meio do mapa interativo, o usuário pode selecionar e demarcar uma determinada localização ou área da cidade onde existe algum problema, facilitando a identificação geográfica das ocorrências.

3. Visualização de ocorrências: possibilita que os usuários visualizem os problemas já registrados por outras pessoas, identificando quais regiões apresentam maior quantidade de dificuldades relacionadas à infraestrutura.

4. Filtros de pesquisa: permite filtrar as ocorrências de acordo com suas categorias, como iluminação pública, acúmulo de lixo, alagamentos, buracos nas vias e outros problemas urbanos, tornando a busca mais organizada.

5. Cadastro e login de usuários: disponibiliza um sistema de criação de contas e autenticação, permitindo que os cidadãos tenham acesso às funcionalidades de registro e gerenciamento de suas ocorrências.

6. Acompanhamento de ocorrências: permite acompanhar a situação dos problemas registrados, identificando se uma ocorrência ainda está pendente, em análise ou se já foi resolvida.

## 8. INSTRUÇÕES DE USO:
1. Barra de pesquisa: localizada na parte superior da tela, permite pesquisar ruas, bairros e localidades de Quixadá. Basta digitar o nome do local desejado para facilitar sua localização no mapa.

2. Botão de filtros: localizado no canto superior esquerdo do mapa, permite acessar os filtros de ocorrências, facilitando a busca por problemas específicos de infraestrutura.

3. Botão de informações: representado pelo ícone de informação (ⓘ), permite acessar informações e orientações sobre a plataforma.

4. Ícone de usuário: localizado no canto superior direito, direciona o usuário às opções de login e cadastro de uma conta.

5. Mapa interativo: ocupa a maior parte da tela e apresenta a representação geográfica de Quixadá, permitindo explorar bairros, ruas e localidades, além de visualizar as ocorrências registradas.

6. Controles de aproximação: localizados no canto superior direito do mapa, os botões de (+) e (−) permitem aproximar ou afastar a visualização, facilitando a identificação de locais específicos.

7. Registro de ocorrência: No canto inferior há um ícone para registrar a ocorrência, que permite registrar e descrever o tipo de problema na infraestrutura do determinado local onde você pesquisou na aba dentro do próprio registro de ocorrência.

8. E por fim, o ícone de sair, localizado dentro da aba do filtro, que permite o usuário sair da plataforma e deixar seu login.

## 9. FEEDBACK DA COMUNIDADE:
O site foi apresentado a algumas pessoas, na maioria jovens, residentes de Quixadá, e algumas das criticas foram:
1. Padronizar melhor as telas e as fontes do site.
2. Houve elogios referentes a maneira como o site é direto e de fácil uso.
3. Elogios a interface sem exagero de informações.
4. Elogios ao mapa interativo.
5. Sugestão de haver mais tipo de ocorrências no filtro, como buraco nas ruas.

## PARTICIPANTES:

1. ANA BEATRIZ PEREIRA CAPISTRANO 
- CIÊNCIA DA COMPUTAÇÃO.
- 583037.
- Trizur.

2. ANA JAMILY NUNES DA SILVA 
- CIÊNCIA DA COMPUTAÇÃO.
- 579542.
- anaJamilynunes.

3. ANTONIA TAYNA VITORIA DE LIMA FRANCO 
- SISTEMAS DE INFORMAÇÃO.
- 605063.
- lftayna.
  
4. LUCAS ROBERTO OLIVEIRA DE SOUSA 
- ENGENHARIA DE SOFTWARE.
- 592672.
- llucasr9.

5. VINICIUS GARCIA DE LIMA FERREIRA 
- SISTEMAS DE INFORMAÇÃO.
- 609418.
- garciaferreira

6. CARLOS EDUARDO SILVA ANDRADE 
- REDES DE COMPUTADORES.
- 581735
- CaduAndradee
