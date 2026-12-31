import yaml from 'js-yaml'
import cvSource from '../../../static/cv/cv_data.yml?raw'
import { news } from '$lib/data/news'
import { paperById } from '$lib/data/publications'
import type { LayoutServerLoad } from './$types'

type Entry = { content: string[]; meta: string[] }
const cv = yaml.load(cvSource) as {
    sections: { id: string; entries: Entry[] }[]
}

// Only project selected text into the page. The full CV stays on the server.
function entriesFor(section: string) {
    const entries = cv.sections.find((s) => s.id === section)?.entries ?? []
    return entries.map(({ content: [title, venue], meta: [date] }) => ({
        title,
        venue,
        date,
    }))
}

const month = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
})

const awards = entriesFor('awardsEntries')
function honor(title: string, venue: string) {
    const entry = awards.find(
        (item) => item.title === title && item.venue === venue
    )
    if (!entry) throw new Error('Missing CV entry for ' + title)
    return entry
}
const professorship = honor('Class of 1953 Professorship', 'William & Mary')
const career = honor('CAREER Award', 'NSF')
const honors = [professorship, career, honor('Best Paper Award', "CHI'23")]
const talks = entriesFor('talkEntries')
    .slice(0, 3)
    .map((talk) => {
        const [m, y] = talk.date.split('/')
        return {
            ...talk,
            date: month.format(Date.UTC(Number(y), Number(m) - 1)),
        }
    })

function paperUpdate(id: string, lead: string, tail: string) {
    const paper = paperById(id)
    const announcement = news.find((item) =>
        item.content.some(
            (part) =>
                typeof part !== 'string' &&
                'paper' in part &&
                part.paper === id
        )
    )
    if (!announcement) throw new Error('Missing announcement for ' + id)
    return {
        date: announcement.date,
        label: month.format(new Date(announcement.date)),
        lead: paper.venue + ' accepted ' + lead,
        text: paper.title.split(':')[0],
        href: '/syifan/publication#' + id,
        tail,
    }
}

const updates = [
    paperUpdate(
        'zeonica',
        'our paper on',
        ', a simulator for spatial architectures.'
    ),
    paperUpdate(
        'tritonparse',
        'our joint paper with colleagues at Meta on',
        '.'
    ),
    paperUpdate(
        'visualize-the-invisible',
        'our paper',
        ', which describes how we trace the causes of GPU slowdowns.'
    ),
    {
        date: professorship.date,
        label: professorship.date,
        lead: professorship.venue + ' awarded me the',
        text: professorship.title,
        href: '/syifan#honors',
        tail: '.',
    },
    {
        date: career.date,
        label: career.date,
        lead: 'I received an',
        text: career.venue + ' ' + career.title,
        href: '/syifan#honors',
        tail: '.',
    },
]

export const load: LayoutServerLoad = () => ({
    honors,
    talks,
    updates,
    year: new Date().getUTCFullYear(),
})
