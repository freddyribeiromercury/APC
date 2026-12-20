// Dados das páginas de detalhe do Conselho Consultivo.
// Depois de alterar, correr: node scripts/gerar-membros.mjs
const cv = id => ({ t: 'Currículo no Ciência Vitae', u: `https://www.cienciavitae.pt/portal/${id}` });

export default [
  {
    slug: 'jose-luis-alba-robles', nome: 'José Luis Alba Robles', titulo: 'Professor Doutor', foto: 'jose_luis_alba_robles.jpg',
    resumo: 'Psicólogo e criminólogo · Universitat de València',
    bio: [
      'Doutor em Psicologia pela Universitat de València, com uma tese sobre o tratamento de jovens delinquentes no quadro da lei espanhola de menores. É também licenciado em Psicologia e em Criminologia pela mesma universidade.',
      'Docente do Departamento de Psicologia Básica da Universitat de València e coordenador científico do Instituto Português de Criminologia, lecionou ainda em várias universidades de Espanha e na Universidad del Aconcagua, na Argentina.',
    ],
    percurso: [
      ['A partir de 2004', 'Professor associado na Universidade de Salamanca (Psicologia Jurídica e Psicologia da Delinquência)'],
      ['A partir de 2004', 'Professor no mestrado em Criminologia da Universidad del Aconcagua, Mendoza (Argentina)'],
      ['2005 – 2010', 'Professor associado no Departamento de Psicologia Básica da Universitat de València'],
      ['A partir de 2008', 'Professor associado na Universidad Europea de Madrid, centro de Valência'],
      ['2011', 'Professor ayudante doctor na Universidade de Saragoça'],
    ],
    formacao: [
      ['2008', 'Doutoramento em Psicologia, Universitat de València'],
      ['2006', 'Licenciatura em Criminologia, Universitat de València'],
      ['1995', 'Licenciatura em Psicologia, Universitat de València'],
      ['1993 – 1994', 'Máster em Psicologia Clínica, Centro de Terapia de Conducta de Valencia'],
    ],
    obras: [
      'Psicología criminal y forense (Tirant lo Blanch, 2024)',
      'Fundamentos de psicología jurídica e investigación criminal, com M. J. López Latorre (2006)',
      'Psicología jurídica (2004)',
    ],
    areas: ['Psicologia jurídica', 'Justiça juvenil', 'Investigação criminal'],
    links: [{ t: 'Instituto Português de Criminologia', u: 'https://www.ipcriminologia.pt/' }],
  },
  {
    slug: 'marillanos-reolid-rodenas', nome: 'Marillanos Reolid Rodenas', titulo: 'Doutora', foto: 'marillanos_rodenas.png',
    resumo: 'Criminologia e vitimologia',
    bio: ['Autora de trabalho publicado sobre criminalidade juvenil e vitimologia animal, em que aborda os maus-tratos a animais por crianças e jovens, a sua relação com a violência interpessoal e a prevenção da vitimação.'],
    obras: ['«Criminalidad juvenil y victimología animal: prevención de la victimización», Archivos de Criminología, Seguridad Privada y Criminalística, n.º 18 (2017), pp. 48–58'],
    areas: ['Criminalidade juvenil', 'Vitimologia'],
    links: [{ t: 'Artigo no Dialnet', u: 'https://dialnet.unirioja.es/servlet/articulo?codigo=5813527' }],
  },
  {
    slug: 'shaila-villar-garcia', nome: 'Shaila Villar García', titulo: 'Doutora', foto: 'Shaila_Villar_Garcia.png',
    resumo: 'Criminóloga · Sociedad Española de Criminología',
    bio: [
      'Licenciada em Criminologia, técnica superior em Integração Social e mestre em Desenvolvimento Local e Inovação Territorial. Foi professora do Grado en Criminología y Ciencias de la Seguridad da Universidad Internacional de Valencia (VIU).',
      'Como presidente da Sociedad Española de Criminología (SECrim), participou em jornadas académicas e profissionais dedicadas à criminologia aplicada, à prevenção e à gestão local da segurança e da convivência.',
    ],
    percurso: [
      ['2019', 'Vereadora (concejala) do Ayuntamiento de Alicante e presidente da SECrim, oradora na I Jornada de Criminologia da UNED Cartagena'],
      ['2015', 'Oradora nas Jornadas de Criminología Aplicada, em Múrcia, sobre a criminologia na gestão das políticas locais'],
    ],
    areas: ['Segurança local', 'Prevenção', 'Intervenção social'],
    links: [{ t: 'Programa da jornada na UNED', u: 'https://extension.uned.es/actividad/idactividad/18955' }],
  },
  {
    slug: 'maria-francisca-rebocho', nome: 'Maria Francisca Rebocho', titulo: 'Professora Doutora', foto: 'maria_francisca_rebocho.jpg',
    resumo: 'Psicologia da Justiça e criminologia ambiental',
    bio: [
      'Doutorada em Psicologia da Justiça pela Universidade do Minho, com orientação de Rui Abrunhosa Gonçalves, e mestre em Ciências Forenses pela Universidade do Porto. Foi professora auxiliar na Faculdade de Ciências Humanas e Sociais da Universidade Fernando Pessoa.',
      'A sua investigação centra-se nos crimes sexuais e nas abordagens ambientais ao crime, em particular na seleção de alvos e no comportamento de procura das vítimas.',
    ],
    formacao: [
      ['2009', 'Doutoramento em Psicologia da Justiça, Universidade do Minho'],
      ['2006', 'Mestrado em Ciências Forenses, Universidade do Porto'],
    ],
    obras: [
      'The Hunter and the Hunted: A Comparative Study of the Hunting Behavior of Rapists and Child Molesters',
      '«Sexual Predators and Prey», com Rui Abrunhosa Gonçalves, Journal of Interpersonal Violence (2012)',
      'Caracterização do Violador Português: um estudo exploratório (Almedina, 2007)',
    ],
    areas: ['Crimes sexuais', 'Criminologia ambiental', 'Psicologia da Justiça'],
    links: [{ t: 'Registo na Biblioteca Nacional', u: 'http://id.bnportugal.gov.pt/bib/bibnacional/1706912' }],
  },
  {
    slug: 'ana-isabel-sani', nome: 'Ana Isabel Sani', titulo: 'Professora Doutora', foto: 'ana_isabel_martins_sani.jpg',
    resumo: 'Professora Associada com Agregação · Universidade Fernando Pessoa',
    bio: [
      'Doutorada em Psicologia da Justiça pela Universidade do Minho, com Agregação em Estudos da Criança. É professora associada na Universidade Fernando Pessoa, onde coordena o mestrado em Psicologia da Justiça: Vítimas de Violência e de Crime.',
      'Membro integrado do Centro de Investigação em Estudos da Criança (CIEC) da Universidade do Minho, investiga a vitimação e a proteção de crianças, com destaque para a violência doméstica e a sua articulação com o apoio psicossocial, as forças de segurança e a justiça. Foi corresponsável pelo projeto LookCrim, financiado pela FCT (2018 – 2021).',
    ],
    percurso: [
      ['Desde 2010', 'Professora associada, Universidade Fernando Pessoa'],
      ['Desde 2015', 'Investigadora do CIEC, Universidade do Minho'],
      ['2004 – 2010', 'Professora auxiliar, Universidade Fernando Pessoa'],
      ['2001 – 2004', 'Assistente, Universidade Fernando Pessoa'],
    ],
    formacao: [
      ['2020', 'Agregação em Estudos da Criança, Universidade do Minho'],
      ['2004', 'Doutoramento em Psicologia da Justiça, Universidade do Minho'],
      ['2000', 'Mestrado em Psicologia da Justiça e da Reinserção Social, Universidade do Minho'],
      ['1996', 'Licenciatura em Psicologia, Universidade do Minho'],
    ],
    areas: ['Vitimologia', 'Violência doméstica', 'Proteção de crianças', 'Psicologia forense'],
    links: [cv('1C1A-918D-0E61')],
  },
  {
    slug: 'ana-sacau', nome: 'Ana Sacau', titulo: 'Professora Doutora', foto: 'Ana_Sacau.jpg',
    resumo: 'Professora Associada · Universidade Fernando Pessoa',
    bio: [
      'Doutorada em Psicologia pela Universidade de Santiago de Compostela, com uma tese sobre as decisões dos juízes de vigilância penitenciária, e com formação superior em Criminologia pela mesma universidade.',
      'É professora associada na Universidade Fernando Pessoa, onde coordenou cientificamente a licenciatura e o mestrado em Criminologia e dirigiu o centro de investigação em ciências sociais e do comportamento (FP-B2S). Integra o JusGov, Centro de Investigação em Justiça e Governação da Universidade do Minho.',
    ],
    percurso: [
      ['Desde 2020', 'Investigadora e membro do Conselho Científico do JusGov, Universidade do Minho'],
      ['Desde 2006', 'Professora associada, Universidade Fernando Pessoa'],
      ['2013 – 2021', 'Direção do centro de investigação FP-B2S, Universidade Fernando Pessoa'],
      ['1998 – 2006', 'Professora auxiliar, Universidade Fernando Pessoa'],
    ],
    formacao: [
      ['2002 – 2005', 'Pós-doutoramento em Psicologia, Universidade Fernando Pessoa'],
      ['1996 – 2002', 'Bacharelato em Criminologia, Universidade de Santiago de Compostela'],
      ['1998', 'Doutoramento em Psicologia, Universidade de Santiago de Compostela'],
      ['1993', 'Licenciatura em Psicologia, Universidade de Santiago de Compostela'],
    ],
    areas: ['Psicologia jurídica', 'Criminologia'],
    links: [cv('B41F-A12E-302E')],
  },
  {
    slug: 'ana-sofia-neves', nome: 'Ana Sofia Neves', titulo: 'Professora Doutora', foto: 'Ana_Sofia_Neves.jpg',
    resumo: 'Professora Associada · Universidade da Maia',
    bio: [
      'Doutorada em Psicologia Social pela Universidade do Minho. É professora associada na Universidade da Maia, onde fundou e coordena o Centro Interdisciplinar de Estudos de Género e coordena o doutoramento em Estudos sobre Crime e Vitimação.',
      'Investiga a violência doméstica e de género, incluindo a violência no namoro, a violência sexual contra as mulheres e a violência contra pessoas LGBTQIA+. Presidiu à Associação Plano i e foi perita nacional em estudos do Instituto Europeu para a Igualdade de Género.',
    ],
    percurso: [
      ['Desde 2024', 'Membro do grupo técnico-científico da Comissão para a Cidadania e a Igualdade de Género'],
      ['Desde 2020', 'Professora associada, Universidade da Maia'],
      ['Desde 2013', 'Investigadora do CIEG, ISCSP – Universidade de Lisboa'],
      ['2015 – 2024', 'Presidente da Associação Plano i'],
      ['2006 – 2020', 'Professora auxiliar, Instituto Universitário da Maia'],
    ],
    formacao: [
      ['2005', 'Doutoramento em Psicologia Social, Universidade do Minho'],
      ['1999', 'Licenciatura em Psicologia, Universidade do Minho'],
    ],
    areas: ['Violência de género', 'Violência no namoro', 'Estudos de género'],
    links: [cv('F316-59A3-F991')],
  },
  {
    slug: 'sonia-caridade', nome: 'Sónia Caridade', titulo: 'Professora Doutora', foto: 'sonia_caridade.jpg',
    resumo: 'Professora Auxiliar · Escola de Psicologia da Universidade do Minho',
    bio: [
      'Doutorada em Psicologia da Justiça pela Universidade do Minho. É professora auxiliar na Escola de Psicologia da mesma universidade, onde dirige a licenciatura em Psicologia, e membro integrado do Centro de Investigação em Psicologia. Exerce também como perita forense.',
      'Entre 2009 e 2021 foi docente na Universidade Fernando Pessoa, onde coordenou pedagogicamente a licenciatura em Criminologia. A sua investigação incide sobre a violência nas relações de intimidade, a vitimação, a violência doméstica e a delinquência juvenil.',
    ],
    percurso: [
      ['Desde 2021', 'Professora auxiliar, Universidade do Minho'],
      ['2019 – 2021', 'Coordenadora pedagógica da licenciatura em Criminologia, Universidade Fernando Pessoa'],
      ['2012 – 2021', 'Investigadora do Observatório Permanente de Violência e Crime'],
      ['2009 – 2021', 'Professora auxiliar, Universidade Fernando Pessoa'],
      ['2003 – 2010', 'Técnica superior, Universidade do Minho'],
    ],
    formacao: [
      ['2009', 'Doutoramento em Psicologia da Justiça, Universidade do Minho'],
      ['2003', 'Licenciatura em Psicologia, especialização em Psicologia da Justiça, Universidade do Minho'],
    ],
    areas: ['Violência no namoro', 'Vitimação', 'Delinquência juvenil', 'Avaliação forense'],
    links: [cv('8A10-D0FA-8CB9'), { t: 'Perfil no CIPsi', u: 'https://cipsi.uminho.pt/en/user/1025' }],
  },
  {
    slug: 'gonzalo-escobar-marulanda', nome: 'Gonzalo Escobar Marulanda', titulo: 'Professor Doutor', foto: 'gonzalo_marulanda.jpg',
    resumo: 'Direito Penal e Criminologia · Universitat de Girona',
    bio: [
      'Docente e investigador da Universitat de Girona, onde coordenou os estudos de Criminologia e foi titular, durante vários anos, da Cátedra UNESCO de Desenvolvimento Humano Sustentável.',
      'Tem larga experiência no ensino do Direito Penal, do Direito Penitenciário, da Política Criminal e da Criminologia. Investiga as drogas, as migrações e o sistema penal, a determinação da pena, as penas de prisão e as sanções alternativas, com trabalho recente sobre as penas de prisão na Colômbia.',
    ],
    percurso: [
      ['2012', 'Integra o Conselho Consultivo da APC'],
      ['Desde 2000', 'Juiz suplente na Audiencia Provincial de Girona'],
    ],
    areas: ['Sistema penitenciário', 'Migrações e sistema penal', 'Política de drogas'],
    links: [{ t: 'Perfil na Universitat de Girona', u: 'https://www.udg.edu/en/grupsrecerca/scpic/membres' }],
  },
  {
    slug: 'laura-nunes', nome: 'Laura Nunes', titulo: 'Professora Doutora', foto: 'laura_nunes.jpg',
    resumo: 'Professora Associada · Universidade Fernando Pessoa',
    bio: [
      'Doutorada em Ciências Humanas e Sociais, especialidade de Psicologia, pela Universidade Fernando Pessoa, com uma tese sobre percursos de abuso de substâncias e condutas delinquentes. É professora associada na mesma universidade, onde coordena o mestrado em Criminologia e o Observatório Permanente de Violência e Crime (OPVC).',
      'É investigadora integrada do JusGov, da Universidade do Minho. Trabalha sobre segurança urbana, prevenção do crime através do desenho do espaço (CPTED), relação entre droga e crime e vitimação de populações desviantes.',
    ],
    percurso: [
      ['Desde 2021', 'Professora associada, Universidade Fernando Pessoa'],
      ['Desde 2019', 'Coordenadora do mestrado em Criminologia, Universidade Fernando Pessoa'],
      ['Desde 2012', 'Membro do Conselho Consultivo da APC'],
      ['2010 – 2021', 'Professora auxiliar, Universidade Fernando Pessoa'],
    ],
    formacao: [
      ['2010', 'Doutoramento em Ciências Humanas e Sociais – Psicologia, Universidade Fernando Pessoa'],
      ['2005', 'Licenciatura em Psicologia, Universidade Fernando Pessoa'],
    ],
    areas: ['Segurança urbana', 'Prevenção do crime', 'Droga e crime'],
    links: [cv('8C18-6207-45A8')],
  },
  {
    slug: 'augusto-meireis', nome: 'Augusto Meireis', titulo: 'Mestre', foto: 'Augusto_Meireis.jpg',
    resumo: 'Docente de Direito · Universidade Lusíada do Porto',
    bio: [
      'Mestre em Direito, na especialidade de Ciências Jurídico-Criminais, pela Universidade de Coimbra, e licenciado em Direito pela Universidade Lusíada do Porto, onde leciona na Faculdade de Direito desde 1991.',
      'Foi assistente convidado na Escola de Direito da Universidade do Minho. Desenvolve na Universidade Lusíada do Porto um projeto de doutoramento intitulado «Da prevenção penal à dissuasão social».',
    ],
    percurso: [
      ['Desde 2025', 'Investigador do Centro de Estudos Jurídicos, Económicos, Internacionais e Ambientais, Universidade Lusíada'],
      ['Desde 1991', 'Assistente na Faculdade de Direito, Universidade Lusíada do Porto'],
      ['1998 – 2000', 'Assistente convidado, Universidade do Minho'],
    ],
    formacao: [
      ['1997', 'Mestrado em Direito – Ciências Jurídico-Criminais, Universidade de Coimbra'],
      ['1991', 'Licenciatura em Direito, Universidade Lusíada do Porto'],
    ],
    areas: ['Direito Penal', 'Prevenção penal'],
    links: [cv('E115-56F3-960B')],
  },
  {
    slug: 'ana-raquel-conceicao', nome: 'Ana Raquel Conceição', titulo: 'Professora Doutora', foto: 'Ana_Raquel_Conceicao.jpg',
    resumo: 'Professora Auxiliar · Escola de Direito da Universidade do Minho · Advogada',
    bio: [
      'Doutorada em Direito, especialidade de Ciências Jurídico-Criminais, pela Universidade Lusíada do Porto, com uma tese sobre o branqueamento de capitais e o estatuto do arrependido colaborador. É mestre pela Universidade de Coimbra, com uma dissertação sobre o regime processual penal das escutas telefónicas.',
      'É professora auxiliar na Escola de Direito da Universidade do Minho, investigadora do JusGov e advogada. Colabora com a comunicação social como comentadora e é consultora da APC desde 2012.',
    ],
    percurso: [
      ['Desde 2025', 'Professora auxiliar, Escola de Direito da Universidade do Minho'],
      ['Desde 2023', 'Of counsel, Antas da Cunha ECIJA & Associados'],
      ['Desde 2003', 'Advogada'],
      ['2022 – 2025', 'Membro do Conselho de Disciplina da Federação Portuguesa de Futebol'],
      ['2019 – 2025', 'Professora auxiliar convidada, Universidade do Minho'],
      ['2002 – 2019', 'Docente, Universidade Lusíada do Porto'],
    ],
    formacao: [
      ['2018', 'Doutoramento em Direito – Ciências Jurídico-Criminais, Universidade Lusíada do Porto'],
      ['2006', 'Mestrado em Ciências Jurídico-Criminais, Universidade de Coimbra'],
      ['2001', 'Licenciatura em Direito, Universidade Lusíada do Porto'],
    ],
    areas: ['Direito Penal', 'Processo Penal', 'Prova', 'Criminalidade organizada'],
    links: [cv('A41C-CC2D-40F8')],
  },
  {
    slug: 'ligia-ferros', nome: 'Lígia Ferros', titulo: 'Professora Doutora', foto: 'Ligia_Ferros.jpg',
    resumo: 'Psicóloga clínica · Professora Auxiliar na Universidade Lusíada do Porto',
    bio: [
      'Licenciada e doutorada em Psicologia pela Faculdade de Psicologia e de Ciências da Educação da Universidade do Porto. É especialista em Psicologia Clínica e da Saúde, Psicologia da Educação e Sexologia pela Ordem dos Psicólogos Portugueses.',
      'Professora auxiliar na Universidade Lusíada do Porto, leciona nas áreas da psicopatologia, da toxicodependência e criminalidade e da ética. Exerce psicologia clínica no Serviço Nacional de Saúde, onde coordena a consulta de jogo patológico, e é diretora científica do INSPSIC. É consultora da APC.',
    ],
    percurso: [
      ['Desde 2016', 'Investigadora do Centro de Investigação em Psicologia para o Desenvolvimento'],
      ['Desde 2011', 'Diretora científica do INSPSIC – Instituto Português de Psicologia e Outras Ciências'],
      ['Desde 2000', 'Docente, Universidade Lusíada do Porto'],
      ['Desde 1999', 'Psicóloga clínica, Administração Regional de Saúde do Norte'],
    ],
    formacao: [
      ['2006', 'Doutoramento em Psicologia, Universidade do Porto'],
      ['2006', 'Especialista em Psicologia Clínica, Ministério da Saúde'],
    ],
    obras: ['Toxicodependência: Afectos e Psicopatologia (LIVPSIC, 2011)'],
    areas: ['Psicologia clínica', 'Toxicodependência', 'Psicopatologia', 'Sexologia'],
    links: [cv('5C11-F6B2-A363')],
  },
  {
    slug: 'andre-piton', nome: 'André Piton', titulo: 'Professor Doutor', foto: 'andre_piton.png',
    resumo: 'Docente · Universidade da Maia',
    bio: [
      'Doutorado pela Universidade do Minho, com a tese «A anatomia de um processo penal europeu», orientada por Anabela Miranda Rodrigues e Mário Ferreira Monte. É mestre em Ciências Jurídico-Criminais pela Universidade de Coimbra e licenciado em Direito pela Universidade Ibirapuera, no Brasil.',
      'Docente da Universidade da Maia na área das ciências criminais e investigador do JusGov, da Universidade do Minho, dedica-se ao Direito Penal e Processual Penal europeu e à cooperação judiciária. Foi investigador convidado no Instituto Max Planck de Direito Penal Estrangeiro e Internacional e dirigiu o Laboratório de Ciências Forenses do Instituto Universitário da Maia.',
    ],
    percurso: [['2012', 'Investigador convidado no Instituto Max Planck de Direito Penal Estrangeiro e Internacional']],
    formacao: [
      ['2018', 'Doutoramento, Universidade do Minho'],
    ],
    obras: [
      '«O policiamento preditivo – uma crítica dogmática à antecipação da suspeita penal», Scientia Ivridica (2026)',
      '«O Direito Penal Europeu de hoje – uma breve análise crítica», Católica Law Review (2019)',
      'A Integração Penal Europeia – Entre o Reconhecimento Mútuo e a Harmonização (Juruá, 2012)',
    ],
    areas: ['Direito Penal europeu', 'Processo Penal', 'Cooperação judiciária'],
    links: [cv('F31A-4768-C592'), { t: 'Perfil na Universidade da Maia', u: 'https://www.umaia.pt/pt/universidade/corpo-docente/andre-paulino-piton' }],
  },
  {
    slug: 'mario-ferreira-monte', nome: 'Mário João Ferreira Monte', titulo: 'Professor Doutor', foto: 'Mario_Monte.jpg',
    resumo: 'Professor Catedrático · Escola de Direito da Universidade do Minho',
    bio: [
      'Licenciado, mestre e doutor em Direito, com agregação. É professor catedrático de Direito Penal, Direito Processual Penal e Criminologia na Universidade do Minho, onde coordena o grupo de investigação em Justiça Penal e Criminologia do JusGov e dirige o mestrado em Direito Judiciário e o doutoramento em Direito.',
      'Autor de sete livros e de dezenas de capítulos e artigos publicados em várias línguas, tem participado como orador em congressos na Europa, em África, na Ásia e nas Américas. Foi distinguido em 2022 pela Justiça Militar, pelo Ministério Público Militar e pelo Tribunal de Justiça do Estado do Amazonas, no Brasil.',
    ],
    percurso: [
      ['Desde 2025', 'Membro do Conselho Geral da Universidade do Minho'],
      ['Desde 2018', 'Professor catedrático, Universidade do Minho'],
      ['2011 – 2014', 'Presidente da Escola de Direito e do seu Conselho Científico, Universidade do Minho'],
      ['2007 – 2018', 'Investigador do Centro Interdisciplinar de Direitos Humanos'],
    ],
    areas: ['Direito Penal', 'Processo Penal', 'Criminologia'],
    links: [cv('0D19-DDE0-AC71')],
  },
  {
    slug: 'pedro-silva-carvalho', nome: 'Pedro Silva Carvalho', titulo: 'Doutor', foto: 'pedro_carvalho.png',
    resumo: 'Médico psiquiatra',
    bio: [
      'Licenciado em Medicina pelo Instituto de Ciências Biomédicas Abel Salazar, da Universidade do Porto, e especialista em Psiquiatria. Diferenciou-se em gerontopsiquiatria e demências, psiquiatria de ligação e comportamentos aditivos, e colaborou com vários tribunais como perito em psiquiatria.',
      'É diretor clínico da Clínica Século XXI – Médicos Especialistas e fundador do Instituto da Memória e Saúde Mental. Foi docente na licenciatura em Criminologia e integra o Conselho Consultivo da APC desde 2013.',
    ],
    percurso: [
      ['2012', 'Fundador e coordenador do Instituto da Memória e Saúde Mental'],
      ['Desde 2002', 'Diretor clínico da Clínica Século XXI – Médicos Especialistas'],
      ['1998 – 2012', 'Diretor clínico de duas comunidades terapêuticas, em Valongo e Vila Nova de Gaia'],
      ['2002 – 2008', 'Psiquiatria de ligação do Hospital de Magalhães Lemos na Unidade Local de Saúde de Matosinhos'],
      ['1995 – 2011', 'Consultor dos serviços de saúde da Santa Casa da Misericórdia do Porto e do Hospital da Prelada'],
    ],
    formacao: [
      ['2005', 'Grau de Consultor em Psiquiatria'],
      ['1995', 'Especialidade de Psiquiatria'],
      ['1988', 'Licenciatura em Medicina, ICBAS – Universidade do Porto'],
    ],
    areas: ['Psiquiatria', 'Gerontopsiquiatria', 'Comportamentos aditivos', 'Perícia psiquiátrica'],
    links: [{ t: 'Perfil na Casa de Saúde da Boavista', u: 'https://www.csaudeboavista.com/dr-pedro-silva-carvalho/' }],
  },
  {
    slug: 'jose-manuel-anes', nome: 'José Manuel Morais Anes', titulo: 'Professor Doutor', foto: 'jose_m_anes.jpg',
    resumo: 'Criminalista e professor universitário',
    bio: [
      'Licenciado em Química pela Faculdade de Ciências de Lisboa e doutorado em Antropologia Social e Cultural pela Faculdade de Ciências Sociais e Humanas da Universidade Nova de Lisboa. Foi, durante cerca de vinte anos, criminalista do Laboratório de Polícia Científica da Polícia Judiciária.',
      'Fundador e antigo presidente do OSCOT – Observatório de Segurança, Criminalidade Organizada e Terrorismo, dirigiu a revista «Segurança e Defesa» desde o primeiro número. Lecionou na Universidade Nova de Lisboa e na Universidade Lusíada, em matérias de criminalística, criminalidade organizada e terrorismo.',
    ],
    percurso: [
      ['2010 – 2012', 'Presidente da Direção do OSCOT'],
      ['A partir de 2009', 'Professor auxiliar, Universidade Lusíada'],
      ['1986 – 2005', 'Assistente, Faculdade de Ciências Sociais e Humanas da Universidade Nova de Lisboa'],
      ['1978 – 1997', 'Perito de criminalística, Laboratório de Polícia Científica da Polícia Judiciária'],
    ],
    formacao: [
      ['2009', 'Doutoramento em Antropologia Social e Cultural, Universidade Nova de Lisboa'],
      ['1975', 'Licenciatura em Química, Faculdade de Ciências de Lisboa'],
    ],
    areas: ['Criminalística', 'Terrorismo', 'Criminalidade organizada', 'Segurança'],
    links: [{ t: 'Nota de autor na Almedina', u: 'https://www.almedina.net/autor/jos-manuel-anes-1563998236' }],
  },
  {
    slug: 'ana-teresa-de-andrade', nome: 'Ana Teresa de Andrade', titulo: 'Mestre', foto: 'AnaTeresaAndrade.jpg',
    resumo: 'Docente de Direito Penal e Criminologia · Universidade da Maia e Universidade Católica Portuguesa',
    bio: [
      'Licenciada em Direito pela Universidade Católica Portuguesa (Porto) e mestre em Direito Judiciário pela Universidade do Minho, com uma dissertação sobre os fundamentos do recurso extraordinário de revisão. Prepara o doutoramento na Universidade de Santiago de Compostela e foi bolseira da FCT entre 2022 e 2024.',
      'Leciona Direito Penal, Processo Penal, Direitos Fundamentais e Criminologia. É investigadora do JusGov, da Universidade do Minho, onde trabalha sobre violência doméstica, políticas de prevenção, sistema judicial e erro judiciário. Assina os seus trabalhos como Ana Teresa Carneiro.',
    ],
    percurso: [
      ['Desde 2022', 'Assistente convidada, Faculdade de Direito da Universidade Católica Portuguesa (Porto)'],
      ['Desde 2013', 'Membro do Conselho Consultivo da APC'],
      ['Desde 2008', 'Docente, Universidade da Maia'],
      ['2012 – 2021', 'Consultora em Direito Penal e Processual Penal, Jorge Carneiro & Associados'],
      ['2012 – 2016', 'Assistente convidada, Universidade do Minho'],
    ],
    formacao: [
      ['2012', 'Mestrado em Direito Judiciário, Universidade do Minho'],
      ['2008', 'Licenciatura em Direito, Universidade Católica Portuguesa'],
    ],
    areas: ['Direito Penal', 'Erro judiciário', 'Violência doméstica'],
    links: [cv('4D17-8725-DB58')],
  },
  {
    slug: 'tania-konvalina-simas', nome: 'Tânia Konvalina-Simas', titulo: 'Professora Doutora', foto: 'Tania_Konvalina_Simas.png',
    resumo: 'Psicóloga · Profiling criminal e criminologia forense',
    bio: [
      'Licenciada em Psicologia Clínica pela Universidade do Porto, onde fez também mestrado, pós-graduada em Ciências Forenses pelo Instituto de Medicina Legal do Porto e mestre em Psicoterapia Integrativa pelo Regent’s College, em Londres. Trabalhou oito anos no Reino Unido como psicoterapeuta e psicóloga clínica.',
      'De regresso a Portugal, foi professora convidada da licenciatura em Criminologia do ISMAI. Em 2013 fundou o gabinete Profiling Criminal e passou a exercer como perita em criminologia forense. É professora convidada do IPEBJ, no Brasil, e membro da International Association of Forensic Criminologists.',
    ],
    percurso: [
      ['Desde 2014', 'Professora convidada do Instituto Paulista de Estudos Bioéticos e Jurídicos (Brasil)'],
      ['2014 – 2017', 'Coordenadora de pós-graduações em Investigação Criminal e em Criminologia Forense, INSPSIC'],
      ['2013', 'Fundadora do gabinete Profiling Criminal'],
      ['2008 – 2015', 'Professora convidada na licenciatura em Criminologia, ISMAI'],
    ],
    obras: [
      'Criminologia Forense (Rei dos Livros)',
      'Profiling Criminal: introdução à análise comportamental no contexto investigativo (Rei dos Livros)',
      'Introdução à Biopsicossociologia do Comportamento Desviante (Rei dos Livros, 2012)',
    ],
    areas: ['Profiling criminal', 'Criminologia forense', 'Psicoterapia'],
    links: [{ t: 'Nota biográfica em Profiling Criminal', u: 'https://profilingcriminal.com/profilingwebsite/about/' }],
  },
  {
    slug: 'vera-monica-duarte', nome: 'Vera Mónica Duarte', titulo: 'Professora Doutora', foto: 'vera_duarte.jpg',
    resumo: 'Socióloga · Professora Auxiliar na Universidade da Maia',
    bio: [
      'Doutorada em Sociologia pela Universidade do Minho, com uma tese sobre discursos e percursos na delinquência juvenil feminina. É professora auxiliar na Universidade da Maia, onde coordena o mestrado em Criminologia.',
      'Investigadora do CIEG (ISCSP – Universidade de Lisboa) e da Unidade de Investigação em Criminologia e Ciências do Comportamento, trabalha sobre delinquência juvenil, criminalidade feminina, justiça juvenil e metodologias qualitativas. Coordena projetos de intervenção sensível ao género na justiça juvenil, em parceria com a Direção-Geral de Reinserção e Serviços Prisionais.',
    ],
    percurso: [
      ['Desde 2023', 'Coordenadora do mestrado em Criminologia, Universidade da Maia'],
      ['Desde 2011', 'Professora auxiliar, Universidade da Maia'],
      ['2012 – 2020', 'Membro da direção da Unidade de Investigação em Criminologia e Ciências do Comportamento'],
      ['2001 – 2010', 'Assistente, Universidade Católica Portuguesa (Braga)'],
    ],
    formacao: [
      ['2011', 'Doutoramento em Sociologia, Universidade do Minho'],
      ['2005', 'Mestrado em Sociologia, Universidade do Minho'],
      ['2000', 'Licenciatura em Sociologia, Universidade do Minho'],
    ],
    obras: ['Os caminhos de Alice do outro lado do espelho: Discursos e percursos na delinquência juvenil feminina (2012)'],
    areas: ['Delinquência juvenil', 'Criminalidade feminina', 'Justiça juvenil'],
    links: [cv('D315-CF73-8B12')],
  },
  {
    slug: 'bacelar-gouveia', nome: 'Bacelar Gouveia', titulo: 'Professor Doutor', foto: 'Bacelar_Gouveia.jpg',
    resumo: 'Professor Catedrático · NOVA School of Law e Universidade Autónoma de Lisboa',
    bio: [
      'Jorge Bacelar Gouveia é licenciado e mestre em Direito pela Universidade de Lisboa e doutor e agregado em Direito Público pela Universidade Nova de Lisboa. É professor catedrático na NOVA School of Law, a cujo Conselho Científico presidiu, e na Universidade Autónoma de Lisboa.',
      'Advogado, jurisconsulto e árbitro, é autor de mais de 150 títulos, sobretudo nas áreas do Direito Constitucional, do Direito Internacional Público e do Direito da Segurança. Presidiu ao OSCOT – Observatório de Segurança, Criminalidade Organizada e Terrorismo.',
    ],
    percurso: [
      ['Desde 2009', 'Professor catedrático, Faculdade de Direito da Universidade Nova de Lisboa'],
      ['Desde 2008', 'Professor catedrático, Universidade Autónoma de Lisboa'],
      ['2014 – 2020', 'Presidente do Conselho Científico da Faculdade de Direito da Universidade Nova de Lisboa'],
    ],
    formacao: [
      ['2007', 'Agregação em Direito Público, Universidade Nova de Lisboa'],
      ['1999', 'Doutoramento em Direito Público, Universidade Nova de Lisboa'],
      ['1993', 'Mestrado em Direito, Universidade de Lisboa'],
      ['1989', 'Licenciatura em Direito, Universidade de Lisboa'],
    ],
    areas: ['Direito Constitucional', 'Direito Internacional', 'Direito da Segurança'],
    links: [cv('801F-90C2-EFD9'), { t: 'Perfil na NOVA School of Law', u: 'https://novalaw.unl.pt/en/?p=7665' }],
  },
  {
    slug: 'joao-barrigas', nome: 'João Barrigas', titulo: 'Professor Doutor', foto: 'DrJoaoBarrigas.jpg',
    resumo: 'Diretor Adjunto · Instituto Português de Criminologia',
    bio: [
      'Doutorado pela Universidade de Vigo, iniciou a atividade docente em outubro de 1990 e lecionou, entre outras instituições, no Instituto Piaget. É professor auxiliar convidado da Universidade de Trás-os-Montes e Alto Douro.',
      'Diretor adjunto do Instituto Português de Criminologia, esteve ligado ao lançamento da pós-graduação em Psicologia Forense e Investigação Criminal, em parceria com o Piaget.',
    ],
    areas: ['Criminologia', 'Ensino e formação'],
    links: [{ t: 'Instituto Português de Criminologia', u: 'https://www.ipcriminologia.pt/' }],
  },
  {
    slug: 'hernani-carvalho', nome: 'Hernâni M. Marques de Carvalho', titulo: 'Professor Doutor', foto: 'Hernani.jpg',
    resumo: 'Jornalista e investigador em Psicologia Forense',
    bio: [
      'Doutorado em Psicologia pela Universidade da Extremadura, em Espanha, com uma tese sobre a mente dos terroristas, e pós-graduado em Neuropsicologia e em Psicologia Forense. É também auditor de Defesa Nacional.',
      'Como jornalista da RTP, fez reportagem em cenários de conflito como a Bósnia, o Afeganistão, o Paquistão e Timor-Leste, onde acompanhou o processo de independência. Dedica-se hoje à análise de temas criminais e de justiça na SIC, onde apresentou o programa «Linha Aberta».',
    ],
    obras: [
      'Matadores: Como Matam os Portugueses no Século XXI (2019)',
      'O Índice da Maldade (Guerra & Paz, 2017)',
      'Terroristas (Matéria Prima, 2016)',
      'Morrer em Times Square (Guerra & Paz, 2011)',
      'Timor – O Insuportável Ruído das Lágrimas, em coautoria (Campo das Letras, 2000)',
    ],
    areas: ['Psicologia forense', 'Jornalismo', 'Terrorismo', 'Investigação criminal'],
    links: [
      { t: 'Nota de autor na Guerra e Paz', u: 'https://www.guerraepaz.pt/autor/hernani-carvalho/' },
      { t: 'Entrevista na UALMedia', u: 'https://ualmedia.pt/hernani-carvalho-tenho-que-conseguir-desligar-para-manter-a-sanidade-mental/' },
    ],
  },
  {
    slug: 'ricardo-serrano-vieira', nome: 'Ricardo Serrano Vieira', titulo: 'Doutor', foto: 'RicardoSerranoVieira.jpg',
    resumo: 'Advogado · Direito Penal',
    bio: [
      'Advogado há mais de vinte anos, com prática centrada no Direito Penal. Licenciado em Direito pela Universidade Autónoma de Lisboa, onde é mestrando em Ciências Criminais, fez também uma pós-graduação na Faculdade de Direito de Lisboa.',
      'É conhecido pela defesa de agentes das forças de segurança e pela intervenção em processos de grande exposição pública. Orador em conferências e comentador de temas de criminalidade, foi membro da Comissão dos Direitos Humanos da Ordem dos Advogados e candidato a bastonário em 2025.',
    ],
    obras: ['E se eu fosse inocente?'],
    areas: ['Direito Penal', 'Processo Penal'],
    links: [{ t: 'Site profissional', u: 'https://ricardoserranovieira.pt/' }],
  },
  {
    slug: 'odete-costa', nome: 'Odete Costa', titulo: 'Doutora', foto: 'Odete_Costa.jpg',
    resumo: 'Fundadora e presidente do Movimento Lírio Azul',
    bio: [
      'Fundou na Póvoa de Varzim o Movimento Lírio Azul, um movimento solidário de mulheres, com representação em mais de quarenta concelhos portugueses e além-fronteiras.',
      'Na APC, é coordenadora-geral do projeto JR – Justiça Restaurativa. Está ligada a outras instituições da área social e cultural, entre elas a PATRIPOVE, associação de defesa do património poveiro, a que presidia em 2022.',
    ],
    areas: ['Justiça restaurativa', 'Solidariedade social', 'Associativismo'],
    links: [{ t: 'Movimento Lírio Azul em A Voz da Póvoa', u: 'https://www.vozdapovoa.com/noticias/geral/o-lirio-oito-anos-depois-esta-mais-azul' }],
  },
  {
    slug: 'rita-rola', nome: 'Rita Rola', titulo: 'Professora Doutora', foto: 'Rita_Rola.jpeg',
    resumo: 'Jurista · Membro do Conselho Regulador da ERC',
    bio: [
      'Doutorada em Direito pela Universidade de Vigo, com uma tese sobre a justiça de menores na União Europeia, e licenciada em Direito pela Universidade Católica Portuguesa. É especialista em menores em situação de desproteção e conflito social.',
      'Foi advogada entre 2005 e 2023, juíza social no Tribunal de Família e Menores do Porto e jurista no gabinete de apoio a vítimas de violência doméstica da Cruz Vermelha na Póvoa de Varzim. É docente na Universidade Fernando Pessoa e no ISCET e, desde novembro de 2023, membro do Conselho Regulador da Entidade Reguladora para a Comunicação Social.',
    ],
    percurso: [
      ['Desde 2023', 'Membro do Conselho Regulador da ERC'],
      ['Desde 2022', 'Professora auxiliar, Instituto Superior de Ciências Empresariais e do Turismo'],
      ['Desde 2009', 'Docente, Universidade Fernando Pessoa'],
      ['2005 – 2023', 'Advogada'],
    ],
    formacao: [
      ['2016', 'Doutoramento em Direito, Universidade de Vigo'],
      ['2006', 'Pós-graduação em Direito Penal Económico Europeu, Universidade de Coimbra'],
      ['2002', 'Licenciatura em Direito, Universidade Católica Portuguesa'],
    ],
    areas: ['Justiça juvenil', 'Direitos das crianças', 'Violência doméstica'],
    links: [cv('8813-CF10-2C3A'), { t: 'Biografia na ERC', u: 'https://www.erc.pt/en/about-erc-/biographies/rita-figueiredo-reis-rola' }],
  },
  {
    slug: 'vitor-pinto-teixeira', nome: 'Vítor Manuel Pinto Teixeira', titulo: 'Inspetor da Polícia Judiciária', foto: 'Vitor_Pinto_Teixeira.jpg',
    resumo: 'Especialista em armamento, tiro e balística',
    bio: [
      'Inspetor da Polícia Judiciária desde 1996, atualmente na situação de disponibilidade, e instrutor de armamento e tiro desde 1998. Presta assessoria aos tribunais e às autoridades judiciárias, como perito ou consultor técnico, em matérias de armas, balística terminal e Regime Jurídico das Armas e suas Munições (RJAM).',
      'É docente do Instituto de Polícia Judiciária e Ciências Criminais desde 2008. Formou mais de 600 magistrados sobre o RJAM e criou, em 2002, uma formação teórico-prática sobre balística terminal de armas de fogo ligeiras, com 40 edições até 2023. Lecionou ainda, como docente ou convidado, em várias universidades e institutos.',
      'Colecionador e estudioso de munições, é sócio fundador da Associação Portuguesa de Coleccionadores de Munições. Pratica tiro desportivo desde 1984, com títulos de campeão regional e nacional.',
    ],
    percurso: [
      ['Desde 2008', 'Docente do Instituto de Polícia Judiciária e Ciências Criminais'],
      ['Desde 2007', 'Assessoria a tribunais e autoridades judiciárias; formação de magistrados e polícias sobre o RJAM'],
      ['Desde 1998', 'Instrutor de armamento e tiro da Polícia Judiciária'],
      ['Desde 1996', 'Inspetor da Polícia Judiciária'],
      ['1986 – 1996', 'Oficial do Exército (RC), Arma de Infantaria'],
    ],
    distincoes: [
      ['2024', 'Associado Honorário da Associação Portuguesa de Medicina Dentária Forense'],
      ['2012', 'Louvor individual da Ministra da Justiça (Louvor n.º 634/2012)'],
      ['2009', 'Menção elogiosa individual do Ministro da Justiça (Despacho n.º 22765/2009)'],
      ['2007', 'Menção elogiosa individual da Diretoria do Porto da Polícia Judiciária'],
      ['1987 – 1996', 'Quatro louvores individuais no Exército'],
    ],
    obras: [
      '«Intoxicação por metais pesados em Carreiras de Tiro fechadas», BioHazMag, n.º 3 (2024)',
      '«Armas de Fogo e Balística Terminal», in Ciências Forenses ao Serviço da Justiça (PACTOR, 2013)',
      '«Polícias das nove às cinco e meia, uma análise sobre o actual regime jurídico das armas e suas munições», Modus Operandi, n.º 4 (2011)',
      '«Análise das marcas de impactos e de perfurações em vidros», Revista de Investigação Criminal, n.º 1 (2011)',
    ],
    areas: ['Balística terminal', 'Armamento e tiro', 'Regime Jurídico das Armas'],
  },
];
