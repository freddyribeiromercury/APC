import { defineField, defineType, defineArrayMember } from 'sanity'
import { UsersIcon } from '@sanity/icons'

const entradaComData = (titulo: string) =>
  defineArrayMember({
    type: 'object',
    name: 'entrada',
    title: titulo,
    fields: [
      defineField({
        name: 'data',
        title: 'Data ou período',
        type: 'string',
        description: 'Ex: "2019", "2005 – 2010", "Desde 2008"',
        validation: (r) => r.required(),
      }),
      defineField({
        name: 'descricao',
        title: 'Descrição',
        type: 'string',
        validation: (r) => r.required(),
      }),
    ],
    preview: { select: { title: 'descricao', subtitle: 'data' } },
  })

// O tipo "membro" já é usado para os sócios; este é só para o Conselho Consultivo.
export const conselheiro = defineType({
  name: 'conselheiro',
  title: 'Membro do Conselho Consultivo',
  type: 'document',
  icon: UsersIcon,
  groups: [
    { name: 'cartao', title: 'Cartão', default: true },
    { name: 'pagina', title: 'Página de detalhe' },
  ],
  fields: [
    defineField({
      name: 'nome',
      title: 'Nome',
      type: 'string',
      group: 'cartao',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'titulo',
      title: 'Título ou função',
      type: 'string',
      group: 'cartao',
      description: 'Ex: "Professora Doutora", "Inspetor da Polícia Judiciária"',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'foto',
      title: 'Fotografia',
      type: 'image',
      group: 'cartao',
      options: { hotspot: true },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'ordem',
      title: 'Ordem',
      type: 'number',
      group: 'cartao',
      description: 'O número mais baixo aparece primeiro',
    }),
    defineField({
      name: 'ativo',
      title: 'Ativo',
      type: 'boolean',
      group: 'cartao',
      description: 'Desligar para retirar a pessoa do site sem apagar os dados',
      initialValue: true,
    }),
    defineField({
      name: 'slug',
      title: 'Endereço da página',
      type: 'slug',
      group: 'pagina',
      description: 'Parte final do endereço: apcriminologia.com/membros/<endereço>.html',
      options: { source: 'nome', maxLength: 80 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'resumo',
      title: 'Resumo',
      type: 'string',
      group: 'pagina',
      description: 'Uma linha, por baixo do nome',
    }),
    defineField({
      name: 'biografia',
      title: 'Biografia',
      type: 'text',
      rows: 12,
      group: 'pagina',
      description: 'Separar os parágrafos com uma linha em branco. Sem biografia, o cartão não abre página de detalhe.',
    }),
    defineField({ name: 'percurso', title: 'Percurso', type: 'array', group: 'pagina', of: [entradaComData('Cargo ou atividade')] }),
    defineField({ name: 'formacao', title: 'Formação', type: 'array', group: 'pagina', of: [entradaComData('Formação')] }),
    defineField({ name: 'distincoes', title: 'Distinções', type: 'array', group: 'pagina', of: [entradaComData('Distinção')] }),
    defineField({
      name: 'publicacoes',
      title: 'Publicações',
      type: 'array',
      group: 'pagina',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'areas',
      title: 'Áreas de trabalho',
      type: 'array',
      group: 'pagina',
      of: [defineArrayMember({ type: 'string' })],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'ligacoes',
      title: 'Saber mais (ligações)',
      type: 'array',
      group: 'pagina',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'ligacao',
          title: 'Ligação',
          fields: [
            defineField({ name: 'texto', title: 'Texto', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'url', title: 'Endereço', type: 'url', validation: (r) => r.required() }),
          ],
          preview: { select: { title: 'texto', subtitle: 'url' } },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: 'nome', subtitle: 'titulo', media: 'foto' },
  },
  orderings: [
    { title: 'Ordem no site', name: 'ordemAsc', by: [{ field: 'ordem', direction: 'asc' }] },
    { title: 'Nome', name: 'nomeAsc', by: [{ field: 'nome', direction: 'asc' }] },
  ],
})
