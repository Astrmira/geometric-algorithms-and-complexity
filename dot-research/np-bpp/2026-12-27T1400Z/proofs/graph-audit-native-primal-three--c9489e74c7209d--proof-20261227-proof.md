# Connected logarithmic-girth native inventories with primal three-cover YES and dual fixed-gap NO

This is a true physical native counterfamily to the conjectural shortcut that primal exact feasibility (or even a primal partition into three covers) always permits a dual near-exact cover. No source-level surrogate, assumed rank-safe lift or finite raw benchmark. The proof uses elementary random balanced partitions, a short-cycle incidence switching repair preserving the three primal covers, and an actual packing-deficit-to-legal-parity bound. It is not an arbitrary solver lower bound or any NP inclusion statement.

## Theorem

For every sufficiently large integer m there exists a connected simple linear cubic native incidence inventory of N=3m rows and N materials, with Berge girth at least g=floor(log2(N)/100), whose material ground partitions into three disjoint true exact-one covers of size m, but whose **dual** legal parity residual is at least N/800 for every dual selected row set of weight at most m. In the dual, exact-one means one selected row incident to each material. The logarithmic girth constant is conservative. Existence holds for every sufficiently large m (no subsequence or empirical assumption). A random construction followed by polynomial switching repair has this property with probability tending to one; the proof does not claim efficient deterministic certification of the resulting dual NO.

## 1. Random balanced tripartite native incidence and dual packing count

Let R be N=3m named row vertices, and let materials be three disjoint colors S,A,B, each with m named vertices. For each color independently choose a uniform random bijection from the N rows to its N named material slots (three slots per material), then make the corresponding incidences, one color incidence per row. Every row has exactly three distinct materials, one of each color; every material appears in exactly three distinct rows of that color assignment. The bipartite incidence graph is simple cubic, though short cycles/linearity initially not guaranteed. Each whole color is immediately an exact-one primal cover (size m), all three disjoint.

A dual packing is a selected row subset with at most one selected incident row at each material. Thus it meets at most one row in each triple of each color partition. For k=m−t with t=floor(m/100), count expected dual packing subsets of size k. Conditional on the S partition, exactly C(m,k)·3^k row subsets meet at most one row per S material. For any fixed such size-k row subset, its images under independently random A and B slot bijections are uniform size-k slot subsets. There are C(m,k)·3^k acceptable size-k subsets in either color's slots, out of C(3m,k) total. Independence gives
    E_k = [C(m,k)·3^k]^3 / C(3m,k)^2.
If any dual packing has size at least k, a size-k subpacking exists. Hence its event probability at most E_k by first moment.

Explicit exponential bound: at k=m,
    E_m = 27^m / C(3m,m)^2.
The binomial distribution Bin(3m,1/3) has a mode at m (check consecutive-term ratio, or floor((3m+1)/3)=m), so its mass there at least 1/(3m+1). This gives C(3m,m)≥(27/4)^m/(3m+1), hence
    E_m≤(3m+1)^2·(16/27)^m.
For t≤m/4,
    C(3m,m)/C(3m,m−t)
      = prod_{j=0}^{t−1} (2m+j+1)/(m−j) ≤ 3^t.
Thus
    E_k/E_m = C(m,t)^3·3^(−3t)·[C(3m,m)/C(3m,m−t)]²
             ≤ C(m,t)^3.
The standard binomial entropy bound C(m,t)≤exp(m H(t/m)) uses natural logs. H is increasing up to 1/2; H(1/100)≤(ln100+1)/100<0.06, using −(1−p)ln(1−p)≤p and ln100<5. Also ln(27/16)≥11/27>0.4 by integrating 1/x between 1 and 27/16. Therefore E_k≤(3m+1)^2 exp(−0.22m) for sufficiently large m (even the displayed estimates give exponent <−0.227m). With probability 1−o(1), the initial dual packing optimum is at most k−1 < m−m/100. This is a strong packing deficit, not a statement about exact infeasibility alone.

## 2. Number of short incidence cycles

Choose g=floor(log2 N/100). In the original random simple bipartite incidence graph, for a simple cycle of length 2ℓ with ℓ≥2, there are at most N^ℓ ordered choices of its row vertices and N^ℓ ordered choices of material vertices (distinct within each shore). Its 2ℓ specified incidence edges use each row at most once per color; if two different same-color materials demanded at one row the probability is zero. For a color with q specified row-material incidences, at most 3^q assignments to distinct named slots realize those incidences, out of (N)_q ordered slot choices of the specified distinct rows. Thus probability at most 3^q/(N)_q, which is at most (6/N)^q when q≤N/2. Multiplying independent colors gives ≤(6/N)^{2ℓ} whenever 2ℓ≤N/2. (Overspecification of a material's three slots has probability zero, harmless.) Therefore expected number of simple cycles length 2ℓ is ≤36^ℓ; this overcounts ordered cycle representations, safe.

Expected number of all cycles with length<2g is at most g·36^g. With this g, 36^g≤N^{log2(36)/100}=N^{0.052...}, so Markov gives probability o(1) of more than N^{1/4} such cycles. Together with §1, with probability 1−o(1) an initial inventory has both the required linear dual packing deficit and at most N^{1/4} short incidence cycles. We work with any such realization. The proof neither assumes initial connectivity nor uses that for cycle count.

## 3. Same-color short-cycle repair, preserving all primal covers

While a simple cycle of length<2g exists, choose an incidence e=(r,a) on one such cycle, where r is a row and a is its material of some color. Find a second incidence e'=(r',a') of the SAME color with both endpoints at old graph distance ≥2g from each of r,a, and which lies on NO current short cycle. This is always possible for sufficiently large N: a degree-three graph ball of radius 2g has at most 1+3(2^{2g}−1)≤3·2^{2g} vertices. At most 18·2^{2g} incidences touch the union of two such balls. At most 2g N^{1/4} incidences occur on current short cycles, provided their count never increases as proved below. Thus forbidden edges total ≤18·2^{2g}+2g N^{1/4}=o(N), while every color has exactly N incidences. Distances in disconnected graph can be infinity. Swap e,e' for (r,a'),(r',a). Each affected row still has exactly one incidence of that color, other colors unchanged; each material degree remains three. No duplicate incidence because a' differs from a by distance and each row had just one incidence of that color. Hence all three primal color covers remain exact.

No new simple cycle of length<2g is created:
- A cycle using neither swapped new edge existed before.
- A cycle using exactly one new edge gives, after removing it, an old-remaining path of length<2g−1 between endpoints in the two far sets {r,a} and {r',a'}. This contradicts their old graph distance ≥2g.
- A cycle using both new edges splits into two old-remaining paths after removal of those two edges. Possible pairings are cross-set paths r→r' and a'→a (both far), or within-set paths r→a and r'→a'. In the latter case, the r'→a' path together with old e' would form a simple old cycle; e' was on no old short cycle, so that path has length≥2g−1, already too long after adding the two new edges and the other path. In either pairing no new short cycle.

The chosen bad cycle is destroyed (old e removed) and no new one arises, so the count strictly decreases. Iterate at most N^{1/4} times. At most 2N^{1/4} row vertices have changed incidences; graph now has incidence girth≥2g, hence Berge girth≥g. For sufficiently large N, g≥3, so absence of incidence4cycles ensures linearity (two rows cannot share two materials), and in particular no repeated triple rows. Graph remains proper cubic.

## 4. Connectivity repair without new short cycles

Every connected component of any cubic bipartite graph has no bridge. Elementary proof: Hall gives a perfect matching in cubic bipartite graph by degree counting; removing it leaves a 2regular bipartite graph, which splits into two alternating perfect matchings. Thus every edge lies in the union of two of the three disjoint perfect matchings, a disjoint union of cycles, and no edge is a bridge. This applies separately in each component. Every component has rows and materials, some cycle, and therefore at least 2g vertices in the repaired graph. There are at most 2N/(2g)=N/g components.

If disconnected, choose any two components and one incidence of the SAME color in each (each component has row vertices with every color). Neither edge is a bridge. Remove the pair, leaving each old component connected, and swap their row/material endpoints across components in the same-color way. This connects those two old components while preserving colors, degree and simplicity. Any new cycle must use both cross-component edges and alternative old paths in the two components; each alternative path length≥2g−1 because old girth≥2g and would close with its removed old edge. Thus new cycles have length≥4g (and none short). Repeat until connected, at most N/g further switches. At most 2N/g additional row vertices changed. Total number of row IDs whose incidences differ from the initial random graph is at most
    B_changed ≤ 2N^{1/4}+2N/g=o(N)=o(m).
All three primal exact covers still exist literally as the color classes.

## 5. Robust dual packing deficit and legal parity gap

Let Dpack be any dual packing in the final repaired graph. Delete from it all changed row IDs. Remaining selected rows have identical incidences to the initial graph, so are a dual packing there. Therefore final packing optimum ≤initial optimum+B_changed. For sufficiently large m, B_changed<m/200. Since initial optimum <m−m/100, final dual packing optimum≤m−m/200.

Now let X be an arbitrary selected actual dual row set of legal weight W=|X|≤m=N/3, with no packing assumption. At each actual material let j∈{0,1,2,3} be its selected-row incidence count; write n_j for the number of materials with count j. Dual complement parity loss is D=n_0+n_2 because each material has degree3 and unselected count3−j is odd exactly for j even. Summing counts gives
    3W=N−n_0+n_2+2n_3≤N,
so n_0≥n_2+2n_3 and W≥(N−D)/3=m−D/3. Greedily remove one selected row incident to any overfull material (count≥2) until none remains. Total excess potential sum (j−1)_+ starts at n_2+2n_3≤n_0≤D, and each removal decreases it by at least one without increasing any count. Thus at most D rows removed, leaving a true dual packing of size ≥W−D≥m−4D/3. Comparing to final packing optimum≤m−m/200 yields D≥3m/800=N/800. This uses the correct original legal dual weight bound, not just absence of exact dual cover.

Thus for all sufficiently large m some initial random realization passes §1–2, and deterministic repair yields the asserted connected simple linear logarithmic-girth actual physical inventory with three exact primal covers and fixed positive dual gap. The orientation 'primal YES, dual NO' is essential. It refutes any general target-independent dual near certificate based solely on primal feasibility or even primal three-cover and high girth. It does not prohibit conditional dual structure methods or imply a general complexity lower bound. No raw large-scale run, source labels, arbitrary configuration approximation, or cryptographic/system application used.

## 6. Corollary for every raw incidence PM and independent finite repair audit

Combining with the actual raw-PM low-cycle defect identity proof, fix any true primal exact cover S of this constructed inventory (the color covers supply at least three) and ANY actual incidence perfect matching F. The actual row set D' matched to S has legal dual weight N/3; by the theorem its dual parity loss ≥N/800. The exact identity D_dual(D')=2k for low-cycle nonmaximality defect k therefore forces k≥N/1600. Thus not just a poorly chosen F: no incidence PM, even one constructed with access to a true exact target, can make that target enter a sublinear low-cycle periodic-defect regime on this family. This is a direct limitation of that structural shortcut, not of arbitrary exact solvers.

Parent independently replayed finite actual same-color short-cycle switching controls: N600 with Berge threshold3 and initial3 short cycles, N1200 threshold4 initial15, N2400 threshold4 initial19; exactly3/15/19 accepted far swaps respectively. In every step the actual new short-cycle set was a strict subset of the previous set; all actual material/row degrees and the three primal color covers retained. These are finite algebra/graph repair controls, not measurements of dual fixed-gap deficit or asymptotic girth. The dual gap conclusion above rests on first-moment and robustness proof, not these finite runs. Parent also independently bounded first moment by a simple ratio variant avoiding numerical entropy: t≥m/200 for m≥200, C(m,t)≤(3m/t)^t≤600^t and binomial ratio≤4^t, giving E_k/E_m≤(128,000,000)^t and still exponential decay with t≤m/100. Main displayed stronger entropy bound already exact.
