import { error } from '@sveltejs/kit'
import { researchTopics } from '$lib/data/research_topics'
import type { PageLoad } from './$types'
import { publications, paperById } from '$lib/data/publications'

export const load: PageLoad = ({ params }) => {
    const topicIndex = researchTopics.findIndex(
        (topic) => topic.slug === params.slug
    )
    const topic = researchTopics[topicIndex]
    if (!topic) error(404, 'Research topic not found')

    const previous =
        researchTopics[
            (topicIndex - 1 + researchTopics.length) % researchTopics.length
        ]
    const next = researchTopics[(topicIndex + 1) % researchTopics.length]

    return {
        topic,
        examplePaper: paperById(topic.example.paper),
        previousTopic: { slug: previous.slug, title: previous.title },
        nextTopic: { slug: next.slug, title: next.title },
        publications: publications.filter((publication) =>
            topic.publicationIds.includes(publication.id)
        ),
        architecturePublications: publications.filter((publication) =>
            topic.architecturePublicationIds?.includes(publication.id)
        ),
    }
}
