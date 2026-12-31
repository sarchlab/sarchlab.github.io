import catalog from '../../../static/publication_list.json'
import { projectsWithPapers } from './akita'
import { researchTopics } from './research_topics'

export type Publication = (typeof catalog)[number]
export const publications = catalog
const byId = new Map(catalog.map((p) => [p.id, p]))
export function paperById(id: string) {
    const paper = byId.get(id)
    if (!paper) throw new Error('Unknown publication: ' + id)
    return paper
}
export const paperUrl = (p: Publication) =>
    (p.tags.includes('lab') ? '/publication#' : '/syifan/publication#') + p.id
export const topicsFor = (id: string) =>
    researchTopics.filter(
        (topic) =>
            topic.publicationIds.includes(id) ||
            topic.architecturePublicationIds?.includes(id)
    )

const code: Record<string, string> = {
    tritonparse: 'https://github.com/meta-pytorch/tritonparse',
    akitartm: 'https://github.com/sarchlab/akita/tree/main/monitoring',
}
export function resources(p: Publication) {
    const project = projectsWithPapers.find((s) => s.paper === p.id)
    const links: { text: string; link: string }[] = [...p.links]
    if (p.doi && !links.some((l) => l.text === 'DOI'))
        links.push({ text: 'DOI', link: p.doi })
    const github = project?.github || code[p.id]
    if (github) links.push({ text: 'Code', link: github })
    if (project?.website)
        links.push({ text: 'Website', link: project.website })
    return links
}

// Short, editorial summaries. Only show one when we have a source for it.
export const summaries: Record<string, string> = {
    zeonica:
        'Zeonica models spatial architectures at the cycle level, from coarse-grained reconfigurable arrays to wafer-scale accelerators. It lets developers check a kernel before running a full simulation.',
    tritonparse:
        'TritonParse connects Triton source code to the intermediate representations produced by the compiler. Developers can trace a transformation back to its source and replay compilation to investigate a problem.',
    akita: 'Akita provides an event-driven engine and reusable components for building computer architecture simulators. Its monitoring and visualization tools let researchers inspect a simulation while it runs.',
    'visualize-the-invisible':
        'Milestones mark key events during GPU execution. They help researchers follow a delay across layers of the system and inspect which events led to it.',
    mgpusim:
        'MGPUSim models individual AMD GPU components and the interactions between GPUs. Researchers can use it to study how architectural choices affect the execution of OpenCL workloads.',
    daisen: 'Daisen lets GPU architects inspect an execution trace at different levels of detail, from an overview of activity down to the subtasks of a single request.',
    thebotcompany:
        'TheBotCompany organizes development around milestones. Separate agents plan the work, implement changes and verify the result. Researchers can inspect the plan, code and verification report.',
    triosim:
        'TrioSim estimates how long distributed training takes by projecting a trace onto multiple GPUs and modeling both computation and network transfers.',
    hdpat: 'HDPAT shares address translations across a wafer-scale GPU. A redirection table helps locate a cached translation before a page table walk is needed.',
}
