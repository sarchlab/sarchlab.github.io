import { akitaSimulators, botCompany, slaim } from './akita'

export interface ResearchTopic {
    slug: string
    title: string
    shortTitle: string
    example: {
        paper: string
        title: string
        body: string
        image: string
        width: number
        height: number
        alt: string
        source: string
    }
    summary: string
    figure: { alt: string; caption: string; width: number; height: number }
    questions: string[]
    software: { name: string; href: string }[]
    publicationIds: string[]
    architecturePublicationIds?: string[]
}

const simulationTools = [
    { name: 'Akita', href: '/akita' },
    ...akitaSimulators.map(({ title, github, website }) => ({
        name: title,
        href: website || github,
    })),
    { name: 'Lab software', href: '/software' },
]

// Permanent publication IDs select records from the shared publication_list.json.
export const researchTopics: ResearchTopic[] = [
    {
        slug: 'human-centered-performance-analysis',
        shortTitle: 'Performance analysis',
        example: {
            paper: 'daisen',
            title: 'Where did the GPU spend its time?',
            body: 'Select a request in Daisen and compare its time span with the rows above and below it. Here, one subtask occupies almost the entire request. Following that subtask is a good place to start looking for the delay.',
            image: 'daisen',
            width: 540,
            height: 196,
            alt: 'The first of two subtasks lasts almost as long as its parent request. The bars illustrate the relative durations in a Daisen trace.',
            source: 'Daisen · Task hierarchy',
        },
        title: 'Human-Centered Performance Analysis',
        summary:
            'Modern chips are too complex for designers to reason about from aggregate statistics. We build visualization tools and AI assistants, such as Daisen and DaisenBot, that show architects where time goes, why a bottleneck occurs, and what to change. We also study how experts investigate performance problems.',
        figure: {
            width: 1870,
            height: 841,
            alt: 'A researcher magnifies two linked events on separate rows of a GPU execution trace.',
            caption:
                'Why did a GPU task stall? By tracing a memory request from issue to completion, we can see which tasks had to wait for the data and for how long.',
        },
        questions: [
            'How can a visualization connect execution details to the cause of a performance bottleneck?',
            'Which views help architects move from an aggregate statistic to the events behind it?',
            'How can an AI assistant help with performance analysis while keeping its conclusions verifiable?',
            'How do experts use visual tools to compare and revise architecture designs?',
        ],
        software: [
            {
                name: 'Daisen',
                href: 'https://github.com/sarchlab/akita/tree/main/daisen',
            },
            {
                name: 'Akita',
                href: '/akita',
            },
            {
                name: 'Lab software',
                href: '/software',
            },
        ],
        publicationIds: [
            'daisen',
            'noc-visualization',
            'akitartm',
            'daisenbot',
            'visualize-the-invisible',
            'luthier',
            'tritonparse',
        ],
    },
    {
        slug: 'ai-agents-for-systems-research',
        shortTitle: 'AI agents',
        example: {
            paper: 'thebotcompany',
            title: 'How do you check an agent’s work?',
            body: 'In TheBotCompany, a researcher sets the goal and success criteria. One agent plans a milestone, a team implements it, and a separate agent checks the result. Researchers can compare the plan with the code changes and the verification report.',
            image: 'thebotcompany',
            width: 540,
            height: 196,
            alt: 'A researcher defines success criteria. Agents plan, implement and verify a milestone. A failed check sends work back to implementation.',
            source: 'TheBotCompany · Workflow',
        },
        title: 'AI Agents for Computer Systems Research',
        summary:
            'AI agents can now write code, run experiments, and read results, but they still make mistakes that humans must catch. We design multi-agent systems, such as TheBotCompany, that develop and maintain research software, and we study how humans and agents can explore architecture designs together while humans stay able to verify the results.',
        figure: {
            width: 1881,
            height: 836,
            alt: 'Three origami cranes carry a plan, code, and a plot around a loop to a researcher reviewing the results.',
            caption:
                'One agent plans an experiment, another writes the code, and a third checks the results. A researcher can follow the evidence back to the code and revise the plan.',
        },
        questions: [
            'How should agent teams divide the work of developing and maintaining research software?',
            'When should an agent ask a human to check a result or make a decision?',
            'What evidence do humans need to verify an agent-run experiment?',
            'How can humans and agents explore architecture designs together without losing track of why a design was chosen?',
        ],
        software: [
            {
                name: 'TheBotCompany',
                href: botCompany.website,
            },
            {
                name: 'Slaim',
                href: slaim.website,
            },
            {
                name: 'Lab software',
                href: '/software',
            },
        ],
        publicationIds: ['thebotcompany', 'daisenbot'],
    },
    {
        slug: 'performance-modeling-ai-workloads',
        shortTitle: 'Performance modeling',
        example: {
            paper: 'triosim',
            title: 'What changes when a model runs on more GPUs?',
            body: 'TrioSim projects a training trace onto multiple GPUs. Here, GPU 0 sends microbatch A to GPU 1, then starts B while GPU 1 works on A. Modeling the transfers alongside the computation shows where one GPU might wait for the other.',
            image: 'triosim',
            width: 540,
            height: 196,
            alt: 'Two microbatches, A and B, move from layer 1 on GPU 0 to layer 2 on GPU 1. Work on A and B overlaps.',
            source: 'TrioSim · Two microbatches',
        },
        title: 'Performance Modeling for Large-Scale AI Workloads',
        summary:
            'Cycle-level simulation cannot keep up with LLM training and inference that span thousands of GPUs. We develop lightweight, validated performance models, such as TrioSim, on top of our open-source Akita and MGPUSim frameworks, and we evaluate which modeling methods are accurate enough for which design questions.',
        figure: {
            width: 1881,
            height: 836,
            alt: 'Above a growing cluster of servers, a curve through measured points branches into several possible predictions.',
            caption:
                'How long would a training run take on thousands of GPUs? We test predictions against measurements on smaller systems to see how much detail a model needs.',
        },
        questions: [
            'How much execution detail does a model need to answer a particular design question?',
            'How can we validate a lightweight model for large-scale AI workloads?',
            'How do parallelism and interconnect choices affect multi-GPU workload performance?',
            'When are sampled simulation or regression-based predictions sufficient for an architecture study?',
        ],
        software: simulationTools,
        publicationIds: [
            'navisim',
            'regression',
            'path-forward',
            'photon',
            'tracesim',
            'triosim',
            'gpu-cloud-lottery',
            'akita',
            'zeonica',
        ],
    },
    {
        slug: 'wafer-scale-multi-gpu',
        shortTitle: 'Wafer-scale systems',
        example: {
            paper: 'hdpat',
            title: 'Who can translate a remote address?',
            body: 'A GPU needs an address translation before it can access a remote page. HDPAT first checks a nearby cache. On a miss, a redirection table can point to a GPU that already has the translation, avoiding a page table walk.',
            image: 'hdpat',
            width: 540,
            height: 196,
            alt: 'A nearby cache misses. The redirection table identifies a peer that holds the translation, so the request can avoid a page table walk.',
            source: 'HDPAT · A redirected lookup',
        },
        title: 'Wafer-Scale and Multi-GPU Systems for AI',
        summary:
            'AI workloads are pushing GPUs beyond a single die, toward wafer-scale and multi-GPU systems where data movement dominates. We design address translation, memory, and interconnect techniques, including electro-photonic networks, that keep these systems efficient (e.g., HDPAT).',
        figure: {
            width: 1881,
            height: 836,
            alt: 'A golden path leads from a silicon wafer to a magnified grid of compute tiles and turns across the grid.',
            caption:
                'A single memory request can cross many compute tiles. We study how to locate the data, fetch it before it is needed, and route it over electrical or optical links.',
        },
        questions: [
            'How should address translation work across a wafer-scale GPU?',
            'How can page prefetching and memory techniques reduce the cost of data movement?',
            'How should network traffic use interconnects with non-uniform bandwidth?',
            'How do electrical and optical interconnect choices affect wafer-scale and multi-GPU systems?',
        ],
        software: simulationTools,
        publicationIds: [
            'wafer-gpu',
            'exploring-wafer',
            'netcrafter',
            'hdpat',
            'ripple',
            'zeonica',
        ],
        architecturePublicationIds: ['lazygpu', 'acta', 'quco'],
    },
]
