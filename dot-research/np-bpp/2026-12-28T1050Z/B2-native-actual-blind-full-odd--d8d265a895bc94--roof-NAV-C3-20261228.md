# Full odd cyclic deck extraction: S-primary counting and 1/(3N) uniform sample probability

2026-12-28 NAV. Strong simplification/generalization of previous prime-power unsaturated deck acquisition. Any actual favorable cyclic deck of arbitrary ODD order m can be detected up to conjugacy with polynomial sampling, probability per uniform actual automorphism at least 1/(3N) for that desired full deck. No p-adic saturation, no prime-power restriction, no need recover only a subdeck. Classical Frobenius root-count theorem and actual cubic odd-prime edge freeness; same already verified physical quotient/rowwise coherence. No arbitrary noncyclic group recovery or generic favorable deck existence.

## 1. Odd-prime group order bound and exact S-part root count

Let G actual shore-preserving automorphism group of connected proper cubic incidence graph N materials/N rows. As prior proof, for EVERY odd prime p, no nonidentity order-p element fixes an incidence edge (shore-preserving fixes both endpoints; remaining <=2 neighbors fixed under odd order, propagate). By Cauchy each p-subgroup free on actual 3N edges; hence p^{v_p(|G|)} divides 3N. Therefore for ANY set S of odd primes, |G|_S (product of corresponding full prime powers) divides 3N by primewise divisibility, particularly <=3N. This is a bound on actual group odd part, not size of 2-part.

Hidden favorable cyclic subgroup H order m ODD >=3, acts freely and quotient proper with actual coherent-row/no-positive-triple certificate. S=prime divisors of m, |G|_S divisible by m. C=C_G(H), J=N_G(H); H central in C. Q=C/H. S-primary part size |Q|_S=|C|_S/m<=|G|_S/m.

Classical Frobenius theorem (1895 §2 II, verified primary translation arXiv:1608.08813 PDF p4; prior note full citation): count of elements of finite group with order dividing d is divisible by d when d divides group size. Take d=|Q|_{S'} largest divisor coprime to m. Exactly elements of order coprime m counted; identity included so at least d. Consequently fraction >=1/|Q|_S >=m/|G|_S of quotient cosets have order coprime to m. No use of separate Frobenius subgroup conjecture.

## 2. Central coset and normalizer phi cancellation

For a coset cH of Q order d' coprime m, each z=c h (h in H) has z^{d'}=c^{d'} h^{d'} in H since c centralizes H. As h varies, power d' bijection on cyclic H, so z^{d'} traverses H exactly once. Precisely phi(m) choices give generator of H. Because d' divides order(z) (coset order) and ord(z^{d'})=m, then ord(z)=d' m. Its UNIQUE cyclic S-primary subgroup has order m exactly H. Thus fraction of C elements whose S-primary cyclic subgroup precisely H at least

    (m/|G|_S) * (phi(m)/m) = phi(m)/|G|_S.

Conjugates of H number |G|/|J|; good element sets disjoint because for fixed S, any cyclic group has unique S-primary subgroup. Count for conjugate same. Uniform element of G has probability at least

    (|G|/|J|) |C| phi(m)/|G|_S / |G|
       = phi(m) / (|G|_S [J:C]) >= 1/|G|_S >= 1/(3N),

since J/C embeds Aut(H), cyclic order-m automorphism group size phi(m). This uses FULL phi cancellation; no extra p-adic normalizer bound needed. Also works in any subgroup of actual automorphism group (odd-prime edge-free and order bound inherited), e.g. measured color-preserving or normalizer subgroup.

## 3. Actual blind full cyclic extraction

Reuse exact uniform group sampling from polynomial colored bounded-degree GI stabilizer cosets (or BSGS); actual order computation by permutation cycle lcm. Enumerate all odd divisors m>=3 of actual material count N (at most N, polynomial trial enumeration). For each independently uniform sample g and each m dividing ord(g), form sigma=g^{ord(g)/m}, exactly order m. Compute row/material actual orbit partitions and verify all orbits size m, proper quotient distinct triples degree3, every incidence perfect matching and all physical incidences accounted, actual rowwise coherent groups from full real kernel (or prior verified sufficient no-positive-triple test). ONLY accept passing candidate. Odd-majority theorem yields exact target descent, repeated quotient assignment exact normalized legal D, so actual raw NO epsilon -> quotient NO epsilon. Failed candidates simply continue, not evidence of no favorable deck.

If favorable cyclic H of order m exists, every good sample in §2 has S-primary subgroup conjugate H (its order S-part exactly m), so sigma generates that conjugate. Automorphism transports actual incidence and coherent readout equality; favorable verifier passes. M=ceil(3N ln(2/delta)) independent uniform samples sufficient miss probability <=delta/2 for any fixed desired favorable H. Can test all divisors on same sample bank; if guarantee simultaneously for several fixed candidates union bound, or use ln(2N/delta) for all possible desired sizes. Capped exact uniform sampling from prior theorem adds <=delta/2. Polynomial runtime in explicit N, requested log(1/delta), no p-adic saturation. One can retain largest accepted favorable cyclic deck quotient (minimum quotient size); guarantees at least desired favorable size with high probability, no claim to find all subgroup embeddings.

For any favorable regular deck GROUP P (not necessarily cyclic) with an odd prime factor, every subgroup H<=P gives a verified finer uniform cover: for each parent row/material incidence, actual P-equivariant map between free transitive parent P-orbits is bijective, induces bijection on H-orbits and each local actual H-copy incidence. Three different parent material orbit IDs remain distinct in finer scopes; different finer row orbits of same parent have different finer material orbits by bijection, so proper distinct row triples; degree/connectedness actual cover. Any coherent parent orbit restricts to coherent subgroup orbit; every finer row has such an orbit. A certified no-positive-triple pin inconsistency also inherited because its subset-of-orbit choices already forbidden. Thus by Cauchy there exists cyclic odd prime subgroup favorable whenever chosen parent favorable deck group has odd divisor, and full cyclic extraction above detects at least one reduction. Does NOT recover arbitrary noncyclic group as a whole. If subgroup nonnormal, no residual parent deck quotient action claimed; even if normal, blind candidate may not lie under desired parent. No generic full decomposition or degree-size guarantee.

No new raw sampling, no general existence of cyclic or noncyclic favorable deck, no general NP/QP/BPP conclusion.
