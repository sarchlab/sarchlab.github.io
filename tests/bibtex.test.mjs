// Run with Node 22.18+ using node --test tests/bibtex.test.mjs.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { bibtex } from '../src/lib/data/bibtex.ts'

const catalog = JSON.parse(
    readFileSync(
        new URL('../static/publication_list.json', import.meta.url),
        'utf8'
    )
)
const paper = (id) => catalog.find((item) => item.id === id)

test('escape plain text once, even beside a literal backslash', () => {
    const citation = bibtex({
        ...paper('triosim'),
        title: '\\%{A&B} #_$~^',
        authors: 'Anne & Pat, Lee_2',
        venue_full: 'Research & Development',
    })
    assert.ok(
        citation.includes(
            'title = {{\\textbackslash{}\\%\\{A\\&B\\} \\#\\_\\$\\textasciitilde{}\\textasciicircum{}}}'
        )
    )
    assert.ok(citation.includes('author = {Anne \\& Pat and Lee\\_2}'))
    assert.ok(citation.includes('booktitle = {Research \\& Development}'))
})

test('keep names in order and separate translation credit from authorship', () => {
    const book = bibtex(paper('amd-gpu-programming'))
    assert.ok(
        book.includes('author = {过敏意 and 孙世轩 and 陈鑫宇 and 孙轶凡}')
    )
    const translation = bibtex(paper('resilience'))
    assert.ok(
        translation.includes('author = {R. Kelly Crace and Robert L. Crace}')
    )
    assert.ok(translation.includes('translator = {孙轶凡 and 张轶轩}'))
    const conference = bibtex(paper('zeonica'))
    assert.match(
        conference,
        /author = \{Yijia Shi and Bohan Cui and Shangkun Li/
    )
    assert.doesNotMatch(conference, /co-first/)
})

test('export VIS journal citations without changing their CV categories', () => {
    for (const id of ['visualize-the-invisible', 'visualization-design']) {
        const p = paper(id)
        const citation = bibtex(p)
        assert.equal(p.type, 'conference')
        assert.match(citation, /^@article\{/)
        assert.ok(
            citation.includes(
                'journal = {IEEE Transactions on Visualization and Computer Graphics}'
            )
        )
    }
    assert.doesNotMatch(
        bibtex(paper('visualize-the-invisible')),
        /volume =|number =|pages =/
    )
    assert.match(
        bibtex(paper('visualization-design')),
        /volume = \{29\},\s+number = \{1\},\s+pages = \{1037--1047\}/
    )
    assert.match(
        bibtex(paper('emergency-radio')),
        /volume = \{52\},\s+number = \{10\},\s+pages = \{68--75\}/
    )
    assert.match(bibtex(paper('triosim')), /pages = \{1524--1538\}/)
})

test('a volume followed by a year and article ID has no issue or page range', () => {
    const citation = bibtex(paper('ai-practices'))
    assert.match(citation, /volume = \{8\}/)
    assert.doesNotMatch(citation, /number =|pages =/)
})
