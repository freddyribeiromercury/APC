import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'APC — Gestão de Sócios',
  projectId: 'v8cpwm2k',
  dataset: 'production',
  document: {
    // O dataset é público e só os IDs com ponto ficam escondidos. O formulário do
    // site cria os sócios com "socio.<id>"; o Studio não consegue fazê-lo, por isso
    // aqui não se criam nem duplicam sócios.
    newDocumentOptions: (prev) => prev.filter((t) => t.templateId !== 'membro'),
    actions: (prev, { schemaType }) =>
      schemaType === 'membro' ? prev.filter((a) => a.action !== 'duplicate') : prev,
  },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('APC')
          .items([
            S.listItem()
              .title('Sócios Pendentes')
              .child(
                S.documentList()
                  .title('Pendentes de Aprovação')
                  .filter('_type == "membro" && ativo == false')
              ),
            S.listItem()
              .title('Sócios Ativos')
              .child(
                S.documentList()
                  .title('Sócios Ativos')
                  .filter('_type == "membro" && ativo == true')
              ),
            S.divider(),
            S.documentTypeListItem('membro').title('Todos os Sócios'),
            S.divider(),
            S.documentTypeListItem('noticia').title('Notícias'),
            S.documentTypeListItem('protocolo').title('Protocolos'),
            S.listItem()
              .title('Conselho Consultivo')
              .schemaType('conselheiro')
              .child(
                S.documentTypeList('conselheiro')
                  .title('Conselho Consultivo')
                  .defaultOrdering([{ field: 'ordem', direction: 'asc' }])
              ),
          ]),
    }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
  },
})
