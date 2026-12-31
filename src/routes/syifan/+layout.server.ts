import yaml from 'js-yaml'
import cvSource from '../../../static/cv/cv_data.yml?raw'
import { news } from '$lib/data/news'
import { paperById } from '$lib/data/publications'
import type { LayoutServerLoad } from './$types'

type Entry = { content: string[]; meta: string[] }
const cv = yaml.load(cvSource) as {
    sections: { id: string; entries: Entry[] }[]
}

const month = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
})

const awards = cv.sections.find((s) => s.id === 'awardsEntries')?.entries
function honor(title: string, venue: string) {
    const entry = awards?.find(
        ({ content }) => content[0] === title && content[1] === venue
    )
    if (!entry) throw new Error('Missing CV entry for ' + title)
    return { title, venue, date: entry.meta[0] }
}
const professorship = honor('Class of 1953 Professorship', 'William & Mary')
const career = honor('CAREER Award', 'NSF')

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
        text: `${professorship.venue} awarded me the ${professorship.title}.`,
    },
    {
        date: career.date,
        label: career.date,
        text: `I received an ${career.venue} ${career.title}.`,
    },
]

export const load: LayoutServerLoad = () => ({
    updates,
    year: new Date().getUTCFullYear(),
})
