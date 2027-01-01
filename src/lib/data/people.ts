// A linked paper credits each student for a specific contribution.
export const students: Record<string, { label: string; paper: string }> = {
    'Ying Li': { label: 'TrioSim', paper: 'triosim' },
    'Chris Thames': { label: 'Wafer-scale GPUs', paper: 'wafer-gpu' },
    'Sabila Al Jannat': { label: 'Akita', paper: 'akita' },
    'Daoxuan Xu': { label: 'HDPAT', paper: 'hdpat' },
    'Enze Xu': { label: 'DaisenBot', paper: 'daisenbot' },
    'Yijia Shi': { label: 'Zeonica', paper: 'zeonica' },
}

export const memberId = (name: string) =>
    name.toLowerCase().replaceAll(' ', '-')
export function memberLink(name: string) {
    if (name === 'Yifan Sun') return '/syifan'
    return Object.hasOwn(students, name) ? '/people#' + memberId(name) : ''
}
