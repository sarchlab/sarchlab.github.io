<script lang="ts">
    import { enabledResearch } from '$lib/data/akita'
    import { paperById, paperUrl } from '$lib/data/publications'
</script>

<div class="research">
    <h2 id="research-title" class="section-heading">Enabled Research</h2>
    <h3>From HUSCARL and collaborators</h3>
    <ul class="recent">
        {#each enabledResearch as id}
            {@const paper = paperById(id)}
            <li>
                <span>{paper.venue}</span>
                <a href={paperUrl(paper)}>{paper.title}</a>
            </li>
        {/each}
    </ul>
    <h3>Beyond HUSCARL</h3>
    <p>
        The authors of <a
            href="https://www.sciencedirect.com/science/article/abs/pii/S1383762125000116"
            >REC (2025)</a
        > used MGPUSim to study cache coherence across four AMD GPUs.
    </p>
    <details>
        <summary>Earlier work with Akita and MGPUSim · 2019–2024</summary>
        <ul class="archive">
            <li>
                Yuan Feng, Seonjin Na, Hyesoon Kim, Hyeran Jeon. "<a
                    href="https://doi.org/10.1109/isca59077.2024.00065"
                    >Barre Chord: Efficient Virtual Memory Translation for
                    Multi-Chip-Module GPUs</a
                >" (2024)
            </li>
            <li>
                Yueqi Wang, Bingyao Li, Aamer Jaleel, Jun Yang, Xulong Tang. "<a
                    href="https://doi.org/10.1109/HPCA57654.2024.00085"
                    >GRIT: Enhancing Multi-GPU Performance with Fine-Grained
                    Dynamic Page Placement</a
                >" (2024)
            </li>
            <li>
                Bingyao Li, Yueqi Wang, Tianyu Wang, Lieven Eeckhout, Jun Yang,
                Aamer Jaleel, Xulong Tang. "<a
                    href="https://arxiv.org/abs/2404.18361"
                    >Improving Multi-Instance GPU Efficiency via Sub-Entry
                    Sharing TLB Design</a
                >" (2024)
            </li>
            <li>
                Seonjin Na, Jungwoo Kim, Sunho Lee, Jaehyuk Huh. "<a
                    href="https://doi.org/10.1109/hpca57654.2024.00025"
                    >Supporting Secure Multi-GPU Computing with Dynamic and
                    Batched Metadata Management</a
                >" (2024)
            </li>
            <li>
                Changxi Liu, Yifan Sun, and Trevor E. Carlson. "<a
                    href="https://doi.org/10.1145/3613424.3623773"
                    >Photon: A Fine-grained Sampled Simulation Methodology for
                    GPU Workloads</a
                >" (2023).
            </li>
            <li>
                Ying Li, Yifan Sun, and Adwait Jog. "<a
                    href="https://doi.org/10.1145/3613424.3614277"
                    >Path Forward Beyond Simulators: Fast and Accurate GPU
                    Execution Time Prediction for DNN Workloads</a
                >" (2023).
            </li>
            <li>
                Kaustubh Shivdikar, Yuhui Bao, Rashmi Agrawal, Michael Shen,
                Gilbert Jonatan, Evelio Mora, Alexander Ingare et al. "<a
                    href="https://doi.org/10.1145/3613424.3614279"
                    >GME: GPU-based Microarchitectural Extensions to Accelerate
                    Homomorphic Encryption</a
                >" arXiv preprint arXiv:2309.11001 (2023).
            </li>
            <li>
                Li, Bingyao, Yanan Guo, Yueqi Wang, Aamer Jaleel, Jun Yang, and
                Xulong Tang. "<a href="https://doi.org/10.1145/3613424.3614269"
                    >IDYLL: Enhancing Page Translation in Multi-GPUs via Light
                    Weight PTE Invalidations</a
                >" (2023).
            </li>
            <li>
                Bingyao Li, Jieming Yin, Anup Holey, Youtao Zhang, Jun Yang,
                and Xulong Tang. "<a
                    href="https://doi.org/10.1109/hpca56546.2023.10071054"
                    >Trans-FW: Short Circuiting Page Table Walk in Multi-GPU
                    Systems via Remote Forwarding</a
                >" In 2023 IEEE International Symposium on High-Performance
                Computer Architecture (HPCA), pp. 456-470. IEEE, 2023.
            </li>
            <li>
                Belayneh, Leul, Haojie Ye, Kuan-Yu Chen, David Blaauw, Trevor
                Mudge, Ronald Dreslinski, and Nishil Talati. "<a
                    href="https://doi.org/10.1145/3559009.3569649"
                    >Locality-Aware Optimizations for Improving Remote Memory
                    Latency in Multi-GPU Systems</a
                >" In Proceedings of the International Conference on Parallel
                Architectures and Compilation Techniques, pp. 304-316. 2022.
            </li>
            <li>
                Yuihui Bao, Yifan Sun, Zlatan Feric, Michael Tian Shen, Micah
                Weston, José L. Abellán, Trinayan Baruah, John Kim, Ajay Joshi,
                and David Kaeli. "<a
                    href="https://doi.org/10.1145/3559009.3569666"
                    >NaviSim: A Highly Accurate GPU Simulator for AMD RDNA GPUs</a
                >" In Proceedings of the International Conference on Parallel
                Architectures and Compilation Techniques, pp. 333-345. 2022.
            </li>
            <li>
                Michael Shen, Derek Rodriguez, and David Kaeli. "<a
                    href="https://michaeltshen.github.io/Files/Yori.pdf"
                    >Evaluating the Impact of Branch Predictor Design on
                    Spectre Attacks</a
                >" (2022).
            </li>
            <li>
                Shi Dong, Yifan Sun, Nicolas Bohm Agostini, Elmira Karimi,
                Daniel Lowell, Jing Zhou, José Cano, José L. Abellán, and David
                Kaeli. "<a href="https://doi.org/10.1109/TPDS.2021.3067825"
                    >Spartan: A sparsity-adaptive framework to accelerate deep
                    neural network training on GPUs</a
                >" IEEE Transactions on Parallel and Distributed Systems 32,
                no. 10 (2021): 2448-2463.
            </li>
            <li>
                Bingyao Li, Jieming Yin, Youtao Zhang, and Xulong Tang. "<a
                    href="https://doi.org/10.1145/3466752.3480083"
                    >Improving address translation in multi-gpus via sharing
                    and spilling aware tlb design</a
                >" In MICRO-54: 54th Annual IEEE/ACM International Symposium on
                Microarchitecture, pp. 1154-1168. 2021.
            </li>
            <li>
                Griffin Knipe, and Derek Rodriguez. "<a
                    href="https://carrv.github.io/2021/papers/CARRV2021_paper_44_Knipe.pdf"
                    >RISC-V Microarchitecture Simulation State Enumeration</a
                >" In Fifth Workshop on Computer Architecture Research with
                RISC-V (CARRV 2021). 2021.
            </li>
            <li>
                Pengyu Wang, Jing Wang, Chao Li, Jianzong Wang, Haojin Zhu, and
                Minyi Guo. "<a href="https://doi.org/10.1145/3444844"
                    >Grus: Toward unified-memory-efficient high-performance
                    graph processing on gpu</a
                >" ACM Transactions on Architecture and Code Optimization
                (TACO) 18, no. 2 (2021): 1-25.
            </li>
            <li>
                Trinayan Baruah, Yifan Sun, Ali Tolga Dinçer, Saiful A.
                Mojumder, José L. Abellán, Yash Ukidave, Ajay Joshi, Norman
                Rubin, John Kim, and David Kaeli. "<a
                    href="https://doi.org/10.1109/HPCA47549.2020.00055"
                    >Griffin: Hardware-software support for efficient page
                    migration in multi-gpu systems</a
                >" In 2020 IEEE International Symposium on High Performance
                Computer Architecture (HPCA), pp. 596-609. IEEE, 2020.
            </li>
            <li>
                Trinayan, Baruah, Yifan Sun, Saiful A. Mojumder, José L.
                Abellán, Yash Ukidave, Ajay Joshi, Norman Rubin, John Kim, and
                David Kaeli. "<a href="https://doi.org/10.1145/3410463.3414639"
                    >Valkyrie: Leveraging inter-tlb locality to enhance gpu
                    performance</a
                >" In Proceedings of the ACM International Conference on
                Parallel Architectures and Compilation Techniques, pp. 455-466.
                2020.
            </li>
            <li>
                Saiful A. Mojumder, Yifan Sun, Leila Delshadtehrani, Yenai Ma,
                Trinayan Baruah, José L. Abellán, John Kim, David Kaeli, and
                Ajay Joshi. "<a href="https://arxiv.org/abs/2008.02300"
                    >Mgpu-tsm: A multi-gpu system with truly shared memory</a
                >" arXiv preprint arXiv:2008.02300 (2020).
            </li>
            <li>
                Saiful A. Mojumder, Yifan Sun, Leila Delshadtehrani, Yenai Ma,
                Trinayan Baruah, José L. Abellán, John Kim, David Kaeli, and
                Ajay Joshi. "<a href="https://arxiv.org/abs/2007.04292"
                    >Halcone: A hardware-level timestamp-based cache coherence
                    scheme for multi-gpu systems</a
                >" arXiv preprint arXiv:2007.04292 (2020).
            </li>
            <li>
                Jinhui Wei, Jianzhuang Lu, Qi Yu, Chen Li, and Yunping Zhao. "<a
                    href="https://easychair.org/publications/preprint/Rvcl/download"
                    >Dynamic gmmu bypass for address translation in multi-gpu
                    systems</a
                >" In IFIP International Conference on Network and Parallel
                Computing, pp. 147-158. Cham: Springer International
                Publishing, 2020.
            </li>
            <li>
                Chen Li, Yifan Sun, Lingling Jin, Lingjie Xu, Zheng Cao,
                Pengfei Fan, David Kaeli, Sheng Ma, Yang Guo, and Jun Yang. "<a
                    href="https://doi.org/10.1109/LCA.2019.2955119"
                    >Priority-based PCIe scheduling for multi-tenant multi-GPU
                    systems</a
                >" IEEE Computer Architecture Letters 18, no. 2 (2019):
                157-160.
            </li>
        </ul>
    </details>
    <p>Used Akita in a paper? <a href="/syifan">Let us know</a>.</p>
</div>

<style>
    .research {
        font-size: 0.97rem;
    }
    .research h3 {
        font-size: 1rem;
        margin: 1.4rem 0 0.6rem;
    }
    .recent li {
        display: grid;
        grid-template-columns: 7rem minmax(0, 1fr);
        align-items: baseline;
        gap: 0.25rem 1rem;
        padding-block: 0.425rem;
    }
    .recent span {
        font-size: 0.86rem;
        color: var(--copy);
        font-weight: 600;
    }
    summary {
        font-weight: 600;
        color: var(--primary);
        cursor: pointer;
    }
    details {
        margin-block: 1.5rem;
        padding-block: 1rem;
        border-block: 1px solid var(--rule);
    }
    .archive {
        padding-left: 1.2rem;
        list-style: disc;
        font-size: 0.93rem;
        margin-top: 1.15rem;
    }
    .archive li + li {
        margin-top: 0.95rem;
    }
    @media (max-width: 650px) {
        .recent li {
            grid-template-columns: 1fr;
        }
    }
</style>
