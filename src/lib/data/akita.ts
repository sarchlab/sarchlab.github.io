export const akita = {
    title: 'Akita',
    paper: 'akita',
    img: '/akita_logo.png',
    github: 'https://github.com/sarchlab/akita',
    website: 'https://sarchlab.github.io/akita/',
}

export const akitaSimulators = [
    {
        title: 'MGPUSim',
        paper: 'mgpusim',
        img: '/mgpusim_logo.png',
        github: 'https://github.com/sarchlab/mgpusim',
        website: 'https://sarchlab.github.io/mgpusim/',
        description:
            'MGPUSim models AMD GPUs in detail, from individual compute units to multi-GPU systems running OpenCL workloads.',
    },
    {
        title: 'TrioSim',
        paper: 'triosim',
        img: '/triosim_logo.svg',
        github: 'https://github.com/sarchlab/triosim',
        description:
            'TrioSim simulates large-scale DNN workloads across GPUs. It models data, tensor, and pipeline parallelism over electrical and optical interconnects.',
    },
    {
        title: 'Zeonica',
        paper: 'zeonica',
        img: '/zeonica_logo.png',
        github: 'https://github.com/sarchlab/zeonica',
        description:
            'Zeonica simulates coarse-grained reconfigurable arrays (CGRAs) and wafer-scale accelerators cycle by cycle. Its verification tools check kernels before a full simulation.',
    },
]

export const slaim = {
    img: '/slaim_icon.svg',
    title: 'Slaim',
    website: 'https://sarchlab.github.io/slaim/',
    github: 'https://github.com/sarchlab/slaim',
}
export const botCompany = {
    img: '/thebotcompany_logo.svg',
    title: 'TheBotCompany',
    paper: 'thebotcompany',
    website: 'https://syifan.github.io/thebotcompany/',
    github: 'https://github.com/syifan/thebotcompany',
}
export const projectsWithPapers = [akita, ...akitaSimulators, botCompany]

export const enabledResearch = ['zeonica', 'hdpat', 'triosim', 'lazygpu']
