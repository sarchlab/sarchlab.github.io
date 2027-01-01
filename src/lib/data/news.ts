type NewsItem = {
    date: string
    content: (string | { text: string; href: string } | { paper: string })[]
}

// Newest first. Dates use YYYY-MM or YYYY-MM-DD when the day is known.
export const news: NewsItem[] = [
    {
        date: '2026-11-02',
        content: [
            'Our paper "',
            {
                paper: 'zeonica',
            },
            '" has been accepted by HPCA 2027! Congrats Yijia and all collaborators!',
        ],
    },
    {
        date: '2026-09',
        content: [
            'Our paper "',
            {
                paper: 'tritonparse',
            },
            '" has been accepted by ASPLOS 2027! Congrats Ying! Thanks to our collaborators at Meta!',
        ],
    },
    {
        date: '2026-08',
        content: [
            'Our short paper "',
            {
                paper: 'mixing-models',
            },
            '" has been accepted by AIxSET 2026! Congrats Chris!',
        ],
    },
    {
        date: '2026-07',
        content: [
            'Our paper "',
            {
                paper: 'visualize-the-invisible',
            },
            '" has been accepted by IEEE VIS 2026 / TVCG!',
        ],
    },
    {
        date: '2026-06',
        content: [
            'Our paper "',
            {
                paper: 'thebotcompany',
            },
            '" has been accepted by ASE 2026! Congrats Wenhan!',
        ],
    },
    {
        date: '2026-03',
        content: [
            'Congratulations to Ying Li for winning the 2026 Stephen K. Park Graduate Research Award and the W&M ',
            {
                text: 'International Student Achievement Award',
                href: 'https://www.wm.edu/offices/revescenter/news/2026/reves-center-announces-2026-international-student-awards.php',
            },
            '!',
        ],
    },
    {
        date: '2026-01',
        content: [
            'Our paper "',
            {
                paper: 'designing-ai-peers',
            },
            '" has been accepted by CHI 2026! Congrats Wenhan!',
        ],
    },
    {
        date: '2025-09',
        content: [
            'Our paper "',
            {
                paper: 'hdpat',
            },
            '" has been accepted by HPCA 2026! Congrats Daoxuan and Ying!',
        ],
    },
    {
        date: '2025-09',
        content: [
            'Our paper "',
            {
                paper: 'quco',
            },
            '" has been accepted by HPCA 2026! Thanks to our collaborators from NVIDIA and the University of Murcia.',
        ],
    },
    {
        date: '2025-04',
        content: [
            'Our paper "',
            {
                paper: 'pair-programming',
            },
            '" has been accepted by the 12th 2025 ACM Learning @ Scale Conference (L@S 2025)! Congrats Wenhan!',
        ],
    },
    {
        date: '2025-03',
        content: [
            'Our paper "',
            {
                paper: 'triosim',
            },
            '" has been accepted by the 52nd International Symposium on Computer Architecture (ISCA 2025)! Congrats Ying!',
        ],
    },
    {
        date: '2025-03',
        content: [
            'Two other papers have been accepted by ISCA 2025: "',
            {
                paper: 'netcrafter',
            },
            '" and "',
            {
                paper: 'lazygpu',
            },
            '". Thanks to our collaborators at UVA and NUS!',
        ],
    },
    {
        date: '2025-03',
        content: [
            'Our paper "',
            {
                paper: 'luthier',
            },
            '" has been accepted by ISPASS 2025. Daoxuan and Yuwei have been involved in this project. Thanks to our collaborators at Northeastern University!',
        ],
    },
    {
        date: '2025-03',
        content: [
            'Our paper ',
            '"',
            {
                paper: 'exploring-wafer',
            },
            '"',
            ' has been accepted by the GPGPU 2025 workshop and Daoxuan gave a presentation at the workshop. Congrats Daoxuan!',
        ],
    },
    {
        date: '2025-01',
        content: [
            'Daoxuan Xu has achieved Ph.D. candidacy. Congrats Daoxuan!',
        ],
    },
    {
        date: '2024-07',
        content: [
            'Our paper ',
            '"',
            {
                paper: 'akitartm',
            },
            '"',
            " has been accepted by the 57th IEEE/ACM International Symposium on Microarchitecture (MICRO '24')! Congrats Ali!",
        ],
    },
    {
        date: '2024-04',
        content: [
            'Our paper ',
            '"',
            {
                paper: 'evaluating-llms',
            },
            '"',
            " has been accepted by the Tenth ACM Conference on Learning @ Scale (L@S '24') !",
        ],
    },
    {
        date: '2024-03',
        content: [
            'Our ',
            {
                text: 'First Lightweight Community Workshop on Akita and MGPUSim',
                href: '/akita/akita24',
            },
            ' has been successfully organized. Thank you all for participating in the event.',
        ],
    },
    {
        date: '2024-01',
        content: [
            'Our paper "',
            {
                paper: 'raindrops',
            },
            "\" has been accepted by the 2nd IEEE International Conference on Mobility: Operations, Services, and Technologies (MOST '24') !",
        ],
    },
    {
        date: '2024-01',
        content: ['Sabila Al Jannat has achieved Ph.D. candidacy. Congrats!'],
    },
    {
        date: '2023-11',
        content: [
            'Our paper "',
            {
                paper: 'noc-visualization',
            },
            '" has been accepted by TVCG!',
        ],
    },
    {
        date: '2023-09',
        content: [
            'Our paper "',
            {
                paper: 'path-forward',
            },
            '" has been accepted by MICRO 2023! Congrats Ying!',
        ],
    },
    {
        date: '2023-09',
        content: [
            'Our paper "',
            {
                paper: 'photon',
            },
            '" has been accepted by MICRO 2023!',
        ],
    },
    {
        date: '2023-09',
        content: [
            'Daoxuan Xu has joined our lab as a Ph.D. student. Welcome!',
        ],
    },
    {
        date: '2023-03',
        content: [
            'Our NSF CCRI Proposal Enabling Computer Architecture Simulation as a Service has been awarded! Thanks to NSF and my collaborator Kate Isaacs!',
        ],
    },
    {
        date: '2023-02',
        content: [
            'Our NSF CRII Proposal Building Explainable Architecture with Simulation and Visualization Techniques has been awarded! Thank you NSF!',
        ],
    },
    {
        date: '2022-12',
        content: [
            'Our book ',
            {
                paper: 'hip',
            },
            ' is published! It is available on ',
            {
                text: 'Amazon',
                href: 'https://www.amazon.com/Accelerated-Computing-HIP-Yifan-Sun-ebook/dp/B0BR8KSS7K/ref=sr_1_1?crid=2ZTHM9L2V0829&keywords=accelerated+computing+with+hip&qid=1672418109&sprefix=%2Caps%2C55&sr=8-1',
            },
            ' or ',
            {
                text: 'Barnes & Noble',
                href: 'https://www.barnesandnoble.com/w/accelerated-computing-with-hip-yifan-sun/1142866934?ean=9798218107444',
            },
            '.',
        ],
    },
    {
        date: '2022-08',
        content: [
            'Out ',
            {
                text: 'CHIP dataset',
                href: 'https://chip-dataset.vercel.app/',
            },
            ' has been highlighted by ',
            {
                text: 'the "Data Is Plural" column of FiveThirtyEight',
                href: 'https://fivethirtyeight.com/features/the-datasets-were-looking-at-this-week-13/',
            },
            '.',
        ],
    },
]
