# 326. Correlated digital-prefix suffix concentration forces linear critical nets

This is a conditional architecture obstruction for the fixed-radix precision-repair idea in C2. Its hypothesis is an explicit concentration condition on the actual allowed query subset, NOT a condition silently inferred from arbitrary physical sphere signs. It covers arbitrary correlated allowed queries, arbitrary retained data labels, and the exact prefix traces on those queries. At critical heavy size h comparable to digital depth k, the resulting strong net is linear O(N/h) for fixed radix. More quantitatively the full logarithmic lower in this strategy forces exponential radix. No unrestricted C2 claim follows.

## 1. Exact layered query path model

Fix integer depth k≥1. A query is a pair (s,t) of k-bit strings (not necessarily every pair is allowed); Q is any finite subset of these pairs. At level i=0,...,k its prefix state/label is

    v_i(s,t) = (i, top k−i bits of s, top i bits of t).

The bits of s are indexed j=0,...,k−1 from low to high. The retained stock A consists of any subset of all such labels, with N distinct labels total, each belonging to exactly one level. An allowed query's exact trace is precisely the retained labels v_i(s,t) it passes through (at most one per level). Labels never hit by any query may be omitted in constructing a net, or left counting toward N. No distribution, regularity, full Cartesian query set, or density assumption on Q is made. This is the standard digital table's incidence model with an arbitrary retained label stock. If used as a physical application we require that actual designated query traces on these retained labels ARE these intended traces; false-positive/false-negative patterns are not asserted to obey the result.

For each level i let L_i∈[0,i] be an integer. Assume the following condition for every used retained label v at level i:

    All queries of Q passing through v have the same L_i
    most significant bits of the low-i suffix of s.       (1)

These bits may depend arbitrarily on v (in particular on BOTH known prefixes), not merely on i or on the t prefix. Unused labels have no requirement. This condition is specifically suited to a proposed correlated-query precision repair: one can choose a distinct horizontal anchor based on the full current label, but its nearby matching horizontal values must cluster sufficiently.

If an earlier level j lies in [i−L_i,i], then its state is uniquely determined by v among all queries through v: the high k−i s bits are already part of v, the next i−j s bits are among its fixed suffix bits, and the earlier t prefix is a truncation of the current t prefix. Thus ALL states in this previous window are known, not just the immediately previous one. This logical property is what we will use.

## 2. Forest coloring for paths with bounded noncanonical jumps

A useful general statement is the following. Given any finite labeled layered directed query paths and any subset of active nodes, orient a canonical parent relation by giving each active node at most one predecessor at a strictly smaller level. It is a rooted forest (acyclic, at most one parent per node; original path edges are not otherwise restricted). A query's active path is the ordered list of its active nodes. Call a successive active-path edge canonical if the earlier node is the assigned parent of the later one. If every considered path has at least h' active nodes and at most B_0 noncanonical edges, then a strong net for these paths, selecting only active nodes, has at most

    N / ceil(h'/(B_0+1))

labels (or its integer floor, by the average argument). Proof: color forest nodes by depth modulo L=ceil(h'/(B_0+1)), where depth counts forest nodes on the unique root-to-node path. Every sequence of consecutive canonical edges increments depth by one per active node. Split each active path at the noncanonical edges; at least one resulting canonical segment has length at least L by the pigeonhole principle. That segment meets every one of the L residue classes. Hence the smallest residue class of the entire forest hits every such path and costs at most N/L. Additional active nodes or disconnected forest components merely enlarge the average stock count. This works even when original paths omit arbitrarily many levels and the canonical parent edges skip them.

Now fix a truncation level J∈[0,k], keeping only retained labels at levels ≥J as active. For each used retained node v_i at i≥J, consider its deterministic previous-window states at levels

    max(J,i−L_i), ..., i−1.

Among these choose the latest one which is a retained active label as the canonical parent, if any exists. Whether a state is retained is independent of the query; by (1) this parent is well-defined and the same for every allowed query through v. If none exists, give v no parent. For any query path, its successive truncated active labels j<i form a canonical edge whenever i−j≤L_i, and in fact always if the later node has a parent (that parent must be precisely the latest earlier active state of this query). Thus a noncanonical edge can occur only when

    i−j > L_i.                                            (2)

No query-specific balance or count of how many labels have parents is needed. This construction is insensitive to the retained stock's arbitrary missing levels.

## 3. Bounds for linearly growing suffix windows

Assume constants 0<β≤1 and C≥0 with
    L_i ≥ max(0,floor(β i−C)).

For all integer h∈[1,k+1], the following two bounds hold for strong nets hitting every allowed exact trace with at least h retained labels:

    τ_h ≤ O_{β,C}( (N/h) (1+ln(k+1)) ),                    (3)
    τ_h ≤ O( (N/h) [1 + k/(β h)] )                        (4)

in (4) when h≥8(C+2)/β; for smaller h the trivial τ_h≤N is available. In particular for fixed β,C and h≥c k (fixed c>0), one always has τ_h=O_{β,C,c}(N/h). If no query is heavy, net size zero works. Consider h≤N otherwise empty.

For (3), take J=0. At i≥2(C+1)/β we have L_i≥β i/2. Hence every noncanonical edge ending at such an i has previous active index j<(1−β/2)i. If successive noncanonical edges end at i_1<i_2, the previous active index of the latter is at least i_1; so in the high-index regime i_2>i_1/(1−β/2). The number of noncanonical edges in this regime is at most O_β(1+ln(k+1)); the initial smaller indices account for at most ceil(2(C+1)/β) further edges. Applying §2 proves (3), including i=0 and floor roundings.

For (4), truncate at J=floor(h/2). Every h-heavy original trace loses at most J hits (levels 0,...,J−1), so retains ≥h−J=ceil(h/2) hits. For every surviving level i≥J, if h≥8(C+2)/β, then

    L_i ≥ β i−C−1 ≥ β h/2−β−C−1 ≥ β h/4.

Thus every noncanonical jump between two consecutive truncated active hits has level gap >βh/4. Sum of all level gaps along a query path is at most k. So the number B_0 of these jumps is ≤ceil(4k/(β h)), simultaneously for all heavy paths. Use the canonical forest on levels ≥J and h'=ceil(h/2) in §2. This yields (4) with absolute constant under its stated h condition. If h is smaller, N≤ (8(C+2)/β)(N/h), a linear bound with constant depending on β,C. The distinctive improvement over a naive all-level logarithmic break count is that h-heavy paths may ignore ALL early levels containing only a small possible fraction of their hits; the remaining precision windows have macroscopic length when h≈k.

Consequently combine (3)–(4) when desired. In particular for every fixed β>0 and h proportional to k, this strategy CANNOT support a full logarithmic hardness Ω((N/h)k) as k grows, even if the allowed Q is highly correlated and exponentially large. No probabilistic or entropy estimate is needed for this assertion.

## 4. Explicit fixed-base horizontal diameter condition implies (1)

Let B≥3 be a real or integer radix (possibly depending on k), and encode horizontal bit strings by

    A_s=Σ_{j=0}^{k−1} s_j B^j.

For two different horizontal strings, if j is their highest differing bit, then

    |A_s−A_{s'}| ≥ B^j−Σ_{r<j} B^r
                 ≥ (1−1/(B−1)) B^j ≥ B^j/2.             (5)

This follows from the inverse triangle inequality; signs/bit choices are arbitrary. Therefore if all matching queries of a particular level-i retained label have horizontal encoded diameter at most

    C_0 B^i a^(−i),                                      (6)

where constants a>1, C_0>0 are independent of i,k, then they agree on the L_i highest bits of the low-i suffix whenever that diameter is strictly smaller than B^(i−L_i)/2. Choose

    β=min(1/2, ln a/(2 ln B)),
    C_1≥1 sufficiently large depending only on C_0
       (e.g. C_1=max(1,ceil(log_3(4 C_0)))),
    L_i=max(0,floor(β i−C_1)).

If L_i=0 the condition is automatic. Otherwise B^{L_i} a^(−i)≤B^(−C_1) a^(−i/2), hence C_0 B^{L_i} a^(−i)<1/2. By (5) disagreement at any j≥i−L_i would contradict (6). This proves (1) with explicit constants uniform over B≥3.

This diameter hypothesis captures a natural attempted precision repair of the digital table: use a fixed/spatially small base instead of the prior exponential-base strict-margin construction; correlate horizontal and vertical queries and choose the horizontal representative separately for each current prefix label so the within-label residual is at most an exponentially decaying fraction of its nominal horizontal scale. We do NOT assert that every possible physical ball construction must satisfy (6), nor that matching points selected by arbitrary actual balls necessarily have this narrow diameter. In particular the unmodified raw ball formula can let large residuals into a ball; proving exclusion may exploit query arrangements other than this clustering. The result is an inverse for the precision strategy that deliberately enforces (6) to justify old sign estimates, while retaining exact prefix traces.

## 5. Quantitative radix consequence at the critical heavy threshold

Suppose h≥c k with fixed c>0, a,C_0 fixed as above, and every used retained label meets (6). If h<8(C_1+2)/β, the trivial τ_h≤N is bounded by O_{C_0}((N/h)(1/β)). Otherwise (4) gives τ_h≤O_c((N/h)(1/β)). Since 1/β≤O_a(1+ln B), in all cases

    τ_h ≤ O_{a,C_0,c}((N/h)(1+ln B)).                    (7)

Thus if such a strategy achieved a lower bound τ_h≥c' (N/h) k for a fixed c'>0, necessarily ln B=Ω(k). For fixed or polynomial-in-k B this strategy gives only a linear or at most logarithm-of-depth overhead, not the full logarithmic profile at h~k. If the actual physical parameterization also maintains nominal horizontal scales proportional to B^i across two levels separated by Theta(k), their ratio is exp(Theta(k ln B)), and resolving both genuinely realized scales would require order k² log dynamic range once (7) forces ln B=Ω(k). This last scale-to-precision implication is conditional on those actual scales being maintained; we do not derive a universal bit lower bound from abstract radix alone, because rescaling/translation/cancellation may change physical coordinate magnitudes.

This is a direct obstruction to fixing the previous large-base digital construction solely by correlating queries and tightening conditional horizontal anchors. It does not exclude abandoning that incidence architecture, allowing significant trace approximations, non-prefix geometries, or different nonlinear cancellation mechanisms.

## 6. Provenance and controls

Main notes/49_congruent_balls_tangent_to_a_line.md and its earlier digital table notes use horizontal base-B digit encoding with exponential base to dominate within-block displacement relative to the shrinking vertical angular gap; the full allowed grid and true strict congruent ball witnesses there are existing results. The present theorem is an abstract forest-depth coloring and conditional-prefix recovery argument for the correlated-query precision repair idea, including exponential-rate windows and the critical truncation refinement. It makes no novelty claim for standard rooted-path coloring and does not assert an external open-problem resolution.

Native replay constructs multiple correlated query supports, arbitrary retained label sets, exact common-suffix windows and fixed-base diameter controls, canonical forests, all heavy path thresholds and both truncation strategies. Every selected net is checked against every original heavy allowed query in these finite banks. These are small exact controls; the asymptotic bounds follow from the proof.
