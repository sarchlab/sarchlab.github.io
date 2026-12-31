import { existsSync } from 'node:fs'
import {
    publications,
    paperById,
    summaries,
} from '../src/lib/data/publications'
import { researchTopics } from '../src/lib/data/research_topics'
import { news } from '../src/lib/data/news'
import { students } from '../src/lib/data/people'
import { enabledResearch, projectsWithPapers } from '../src/lib/data/akita'

function unique(ids: string[], group: string) {
    const seen = new Set<string>()
    for (const id of ids) {
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) || seen.has(id))
            throw new Error(group + ': invalid or duplicate paper ID ' + id)
        paperById(id)
        seen.add(id)
    }
}

export function validatePublications() {
    unique(
        publications.map((p) => p.id),
        'Publication catalog'
    )
    for (const p of publications) {
        if (!p.tags.includes('lab') && !p.tags.includes('yifan'))
            throw new Error('Unreachable publication: ' + p.id)
        for (const { link } of p.links)
            if (
                link.startsWith('/') &&
                !existsSync('static' + decodeURIComponent(link))
            )
                throw new Error('Missing file: ' + link)
    }
    for (const topic of researchTopics) {
        const ids = [
            ...topic.publicationIds,
            ...(topic.architecturePublicationIds ?? []),
        ]
        unique(ids, topic.slug)
        if (!ids.includes(topic.example.paper))
            throw new Error('Example missing from topic: ' + topic.slug)
        if (
            !existsSync(
                'static/research/selected/' + topic.example.image + '.svg'
            )
        )
            throw new Error('Missing figure for ' + topic.slug)
    }
    unique(enabledResearch, 'Akita research')
    unique(
        projectsWithPapers.map((s) => s.paper),
        'Software'
    )
    for (const item of news) {
        for (const part of item.content)
            if (typeof part !== 'string' && 'paper' in part)
                paperById(part.paper)
    }
    for (const id of Object.keys(summaries)) paperById(id)
    for (const [name, work] of Object.entries(students)) {
        const p = paperById(work.paper)
        if (!p.tags.includes('lab') || !p.authors.includes(name))
            throw new Error('Check publication credit for ' + name)
    }
}
