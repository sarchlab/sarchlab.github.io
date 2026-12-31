interface PastMember {
    name: string
    start: string
    end: string
    link?: string
    affiliation?: string
    description?: string
    email?: string
    profile_img?: string
    role?: string
}

export const pastGroups: { title: string; members: PastMember[] }[] = [
    {
        title: 'Undergraduate Researchers',
        members: [
            {
                name: 'Zhuoyan Zheng',
                start: '2022-09',
                end: '2024-08',
                profile_img: '/zhuoyan_profile.jpg',
                link: 'https://www.linkedin.com/in/%E5%8D%93%E5%A6%8D-%E9%83%91-339495224/',
                role: 'Undergraduate Researcher',
                email: 'zzheng11@wm.edu',
            },
            {
                name: 'Mengyang He',
                start: '2023-09',
                end: '2025-06',
                profile_img: '/mengyang.jpeg',
                role: 'Undergraduate Researcher',
                email: 'mhe03@wm.edu',
            },
            {
                name: 'Pablo Ibarz',
                start: '2023-09',
                end: '2025-09',
                role: 'Undergraduate Researcher',
                email: 'pjibarz@wm.edu',
            },
            {
                name: 'Aibo Li',
                start: '2023-11',
                end: '2025-08',
                profile_img: '/aibo.jpg',
                role: 'Undergraduate Researcher',
                email: 'ali14@wm.edu',
            },
            {
                name: 'Yexi Zheng',
                start: '2023-11',
                end: '2024-10',
                profile_img: '/yexi_zheng.jpg',
                link: 'https://www.linkedin.com/in/yexi-zheng-201894225/',
                role: 'Undergraduate Researcher',
                email: 'yzheng10@wm.edu',
            },
            {
                name: 'Xuzhong Wang',
                start: '2024-05',
                end: '2025-11',
                profile_img: '/xuzhong.jpeg',
                role: 'Undergraduate Researcher',
                email: 'xwang58@wm.edu',
            },
            {
                name: 'Huizhi Zhao',
                start: '2024-06',
                end: '2025-11',
                role: 'Undergraduate Researcher',
                email: 'hzhao10@wm.edu',
            },
            {
                name: 'Jeremy Coonley',
                start: '2025-04',
                end: '2026-03',
                role: 'Undergraduate Researcher',
                email: 'jmcoonley@wm.edu',
            },
        ],
    },
    {
        title: 'External Research Interns',
        members: [
            {
                name: 'Yan Hang',
                start: '2021-05',
                end: '2023-08',
                affiliation: 'Huazhong U. of Sci. and Tech.',
                description:
                    'Yan led the development Vis4Mesh and published the\n            paper <i\n                >Visual Exploratory Analysis for Designing Large-Scale\n                Network-on-Chip Architectures: A Domain Expert-Led Design Study</i\n            > as a co-first-author.',
            },
            {
                name: 'Ali Mosallaei',
                start: '2021-05',
                end: '2023-12',
                affiliation: 'University of Michigan',
                description:
                    "Ali worked on the developement and evaluation of AkitaRTM, leading to a first-author publication at MICRO '24. Ali also initiated project Yuzawa, laying out the technical foundations.",
            },
            {
                name: 'Shaoyu Wang',
                start: '2022-03',
                end: '2024-08',
                affiliation: 'Huazhong U. of Sci. and Tech.',
                description:
                    'Shaoyu joined the development Vis4Mesh with Hang and led the user evaluation of Vis4Mesh. He published the paper <i>Visual Exploratory Analysis for Designing Large-Scale Network-on-Chip Architectures: A Domain Expert-Led Design Study</i> as a co-first-author.',
            },
            {
                name: 'Yuchao Su',
                start: '2023-08',
                end: '2024-08',
                affiliation: 'North Carolina State University',
            },
            {
                name: 'Bei Pei',
                start: '2023-08',
                end: '2024-08',
                affiliation: 'University of California, San Diego',
            },
            {
                name: 'Jijie Zhou',
                start: '2023-11',
                end: '2024-11',
                affiliation: 'University of California, San Diego',
            },
            {
                name: 'Chen Gong',
                start: '2023-04',
                end: '2025-03',
                affiliation: 'Huazhong U. of Sci. and Tech.',
            },
            {
                name: 'Yuwei Sun',
                start: '2024-07',
                end: '2025-03',
                affiliation: 'New York University',
            },
            {
                name: 'Yuanhuan Deng',
                start: '2024-04',
                end: '2025-03',
                affiliation: 'Brandeis University',
            },
            {
                name: 'Shiyuan Li',
                start: '2024-07',
                end: '2025-12',
                affiliation: 'Oregon State University',
            },
            {
                name: 'Kaiyan Ma',
                start: '2024-07',
                end: '2025-12',
            },
            {
                name: 'Yang Yu',
                start: '2025-02',
                end: '2025-12',
                affiliation: 'Eindhoven University of Technology',
            },
            {
                name: 'Bohan Cui',
                start: '2023-07',
                end: '2026-04',
                affiliation: 'Nanjing University',
            },
        ],
    },
]
