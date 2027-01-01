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

const texSymbols: Record<string, string> = {
    '\\': '\\textbackslash{}',
    '{': '\\{',
    '}': '\\}',
    '%': '\\%',
    '&': '\\&',
    '#': '\\#',
    _: '\\_',
    $: '\\$',
    '~': '\\textasciitilde{}',
    '^': '\\textasciicircum{}',
}

// Replace each plain-text character just once, including literal backslashes.
const escape = (s: string) => s.replace(/[\\{}%&#_$~^]/g, (c) => texSymbols[c])

export function bibtex(p: Publication) {
    const [type, venue] = formats[p.bibtex?.type ?? p.type] ?? [
        'misc',
        'howpublished',
    ]
    const authors =
        p.bibtex?.authors ??
        p.authors.replace(/ \(co-first author\)/g, '').split(/,\s*(?:and )?/)
    const fields = [
        'title = {{' + escape(p.title.trim()) + '}}',
        'author = {' + authors.map(escape).join(' and ') + '}',
        venue +
            ' = {' +
            escape(
                (p.venue_full || p.venue).replace('Ph.D. Dissertation, ', '')
            ) +
            '}',
        'year = {' + p.year + '}',
    ]
    if (p.bibtex?.translators)
        fields.push(
            'translator = {' +
                p.bibtex.translators.map(escape).join(' and ') +
                '}'
        )

    const info = p.identification_information ?? ''
    // Volume(issue), volume, issue (year), and volume (year) occur in the catalog.
    const volume = info.match(/^(\d+)(?:\((\d+)\)|,\s*(\d+)\b|\s+\(\d{4}\))/)
    if (volume) {
        fields.push('volume = {' + volume[1] + '}')
        const issue = volume[2] ?? volume[3]
        if (issue) fields.push('number = {' + issue + '}')
    }
    const pages = info.match(/(?:^|,\s*)(\d+)[–-](\d+)\.?$/)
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
