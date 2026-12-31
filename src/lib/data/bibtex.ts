import type { Publication } from './publications'

const formats: Record<string, [string, string]> = {
    conference: ['inproceedings', 'booktitle'],
    workshop: ['inproceedings', 'booktitle'],
    journal: ['article', 'journal'],
    magazine: ['article', 'journal'],
    dissertation: ['phdthesis', 'school'],
    book: ['book', 'publisher'],
    foreignEdition: ['book', 'publisher'],
    translation: ['book', 'publisher'],
    bookChapter: ['incollection', 'booktitle'],
}
const escape = (s: string) => s.replace(/[%&#_$]/g, '\\$&')
export function bibtex(p: Publication) {
    const [type, venue] = formats[p.type] ?? ['misc', 'howpublished']
    const authors = p.authors
        .replace(/ \(co-first author\)/g, '')
        .split(/,\s*(?:and )?/)
        .join(' and ')
    const fields = [
        'title = {{' + escape(p.title.trim()) + '}}',
        'author = {' + escape(authors) + '}',
        venue +
            ' = {' +
            escape(
                (p.venue_full || p.venue).replace('Ph.D. Dissertation, ', '')
            ) +
            '}',
        'year = {' + p.year + '}',
    ]
    const pages = p.identification_information?.match(/^(\d+)[–-](\d+)\.?$/)
    if (pages) fields.push('pages = {' + pages[1] + '--' + pages[2] + '}')
    const doi =
        p.doi?.replace('https://doi.org/', '') ??
        p.links
            .find((l) => l.text === 'DOI')
            ?.link.split(/doi\.org\/|\/doi\//)[1]
    const arxiv = p.links
        .find((l) => l.link.startsWith('https://arxiv.org/pdf/'))
        ?.link.split('/')
        .pop()
    if (doi) fields.push('doi = {' + doi + '}')
    if (arxiv)
        fields.push('archivePrefix = {arXiv}', 'eprint = {' + arxiv + '}')
    return (
        '@' +
        type +
        '{' +
        p.id +
        '-' +
        p.year +
        ',\n  ' +
        fields.join(',\n  ') +
        '\n}'
    )
}
