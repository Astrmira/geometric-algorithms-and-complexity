
# Native cubic all-assignment private-row pruning to weighted disjoint 3/5/7-row cluster gas

**Scope and attribution.** A proper cubic native incidence inventory has N material labels, N indexed rows, three distinct labels per row and three incidences per label. For the fixed-gap transfer assume N divisible by three (as in the accepted promise). No new raw data. Related NAV row-selector mixed score and 2/3-row closure packing are adjacent; the distinct statement here is pruning an arbitrary selected-material subset by its physical private-row count, giving a unique row-disjoint selected-cluster decomposition and a hard-core partition exactly comparable at growing penalty. This is an exact structural reduction, not an algorithm approximating the high-activity partition.

## 1. Two joint mismatch energies

For a selected material subset S, let c_r be the number of its labels in row r, q_j the count of rows with c_r=j, and Γ(S) the occupied row set. The true absolute row energy is
\[
 E(S)=\sum_r |c_r-1|=q_0+q_2+2q_3=N-2|\Gamma(S)|+3|S|.
\]
The last identity follows by counting three incidences per selected material. For a row-selector tuple z choosing exactly one incidence in each original row, let k_v be the number of chosen incidences of material v and let
\[
 M(z)=\sum_v \min(k_v,3-k_v)
\]
be its mixed-material count. This is the joint incidence Hamming distance between the selector incidences and the closest consistent material word: minimize independently at each material, majority chosen if k_v≥2. Conversely, fixing S and minimizing over independent onehot selectors gives E(S), row by row: for c=0,1,2,3 the minimum mismatch is 1,0,1,2 respectively. Therefore minima of E and M agree, without assuming legality of S. Every selector decodes by majority to E≤M. Every selected word S has a canonical nearest selector (choose a selected incidence if present, otherwise arbitrary) attaining mismatch E.

For positive t≤1 write Z_E=Σ_S t^{E(S)}, Z_M=Σ_z t^{M(z)}. The joint weighted sum of every incidence mismatch over S,z is between Z_E and 3^N Z_E, and simultaneously between Z_M and 2^N Z_M, by the two minimizations and respective fiber cardinalities. Thus
\[
 Z_E\le2^N Z_M,\qquad Z_M\le3^N Z_E .
\]
This is an exact coarse log comparison, independent of t, not an independent-selector near-target sample guarantee.

## 2. Prune every selected word to physical row-disjoint clusters

A selected material v has u private rows if exactly one selected label lies in that row (v). Deleting v removes three selected incidences and loses precisely those u occupied rows, so
\[
 E(S\setminus\{v\})-E(S)=-3+2u .
\]
Repeatedly remove the least-index selected material with u≤1. Each step strictly decreases E, takes at most N steps, and gives a deterministic terminal subset contained in S with E no larger. Every selected material at termination has at least two private rows and hence at most one shared row. This is an all-assignment map, not just a property of exact solutions.

A terminal subset decomposes uniquely into the following **material clusters**:
- singleton material with its three incident rows all private;
- two materials sharing a single actual row, each having two other distinct private rows;
- three materials sharing a single actual row, each having two other distinct private rows.
Indeed any row containing ≥2 selected materials must be their unique shared row, and all other incidences of those labels are private. Distinct such rows cannot share a selected material, and no cluster shares an occupied row with another. The occupied row set sizes are 3, 5, 7, respectively. The benefits 2·(occupied rows)−3·(materials) are 3, 4, 5.

Construct candidates directly: one singleton per material; for each actual row its three two-subsets and its three-subset, retain only candidates whose other row incidences are pairwise distinct. If the inventory has no two materials sharing two rows (linear incidence) all 5N candidates survive. In general ≤5N survive; a valid pair/triple cannot be duplicated via another shared row because its remaining rows are distinct. Retain actual labels and row IDs. Any family of candidates with pairwise disjoint occupied row sets gives a terminal selected subset, by the same private-row condition; the decomposition is inverse to the previous one. Unselected labels/other incidences cause no extra compatibility constraint. This is an exact bijection including the empty family.

Writing b(C) for the benefit of a candidate cluster, the terminal partition is the ordinary hard-core independent-set partition of the explicit conflict graph on these candidates, conflicting iff occupied row sets intersect:
\[
 Z_{\rm cl}(t)=t^N\sum_{\mathcal I\ {\rm row\ disjoint}}\prod_{C\in\mathcal I}t^{-b(C)} .
\]
The energy is exactly N−Σ b(C). Grouping all selected words by their deterministic pruned terminal sets yields
\[
 Z_{\rm cl}(t)\le Z_E(t)\le2^N Z_{\rm cl}(t), \qquad
 \min_S E(S)=N-\max_{\mathcal I}\sum_{C\in\mathcal I} b(C).
\]
Each term maps to a no-smaller term and there are at most 2^N preimages. This is a different cluster packing from NAV's earlier row-assigned 2/3 closure packing, even though the same mismatch minimum appears.

The gas has bounded local degree: each material is in its singleton and at most three candidates for each of its three rows (two pairs and a triple), at most ten; each row is occupied by clusters including at least one of its three materials, at most thirty candidates; a cluster covers at most seven rows and conflicts with at most 7·29=203 distinct other candidates. However the fugacities t^{-3},t^{-4},t^{-5} grow at inverse-polylog t. The conflict graph includes the original singleton 3-set packing graph as an induced subgraph; bounded degree alone does not imply a low-activity counting theorem here. No generic approximation follows.

## 3. Exact legal-gap transfer

Define the original legal material word to have |S|≤N/3, and the native residual D(S) to count rows with c_r even (equivalently the nonzero parity rows of the complement word under the original cubic incidence). For legal words D=q_0+q_2≤E. For arbitrary S let r=max(0,|S|−N/3). N divisible by three gives integer r, and 3r≤E follows from Σ_r(c_r−1)=3|S|−N. While overweight, there is an overfull row; remove one selected material from such a row. Its absolute row defect decreases by one, while each of the other two rows can increase by at most one. After r removals the word T is legal and E(T)≤E(S)+r≤4E(S)/3, hence D(T)≤4E(S)/3. This is targeted trim (credit earlier owner-risk trim), not arbitrary removal. Verify original rows.

Thus YES gives min E=0 and Z_cl≥1, while a true promised fixedgap NO D≥δN for all legal words implies E(S)≥3δN/4 for every arbitrary S. At rational t=(ceil log_2(N+2))^{-A}, fixed A>0, all these partition logs are at most −Ω(N log log N) in NO since there are at most 2^N cluster families and at most 3^N row selectors; in YES each has a zero-energy term. Additive O(N) log approximation of this high-activity explicit cluster gas would therefore solve the accepted fixedgap promise in suitable time. We have not proved such an approximation or a favorable-state law.

## 4. Fixed replay

The companion builds five deterministic proper connected cubic controls: cyclic row triples (i,i+1,i+3) mod 6 and mod 9, (i,i+1,i+4) mod 12 and mod 15, and the nine-material Latin-square carrier whose three coordinate row classes are first coordinate, second coordinate, and their sum mod 3. Plus 56 fixed-seed union-of-three-permutations controls: 24 at N=6, 24 at N=9, 8 at N=12, rejecting only improper/duplicate-row/disconnected incidence. No new raw stock. Every row/material degree verified.

For each control enumerate all selected-material words, recompute actual c_r and E,D, verify each private-row removal by the exact energy change, and perform targeted legal trimming on every word. Independently generate actual cluster candidates, recurse on a first available row (skip or choose its unique covering cluster), require every terminal subset appears exactly once, verify its actual energy and unique cluster histogram. Compare the complete histograms and integer partition numerators at t=1/q for q=1,2,3,17 with common denominator q^{2N}. Full selector enumeration on the five fixed controls except N15, and on random N6/N9 controls, verifies min M=E, each majority decoded E≤M, and both exact coarse partition inequalities where enumerated.

Counts: 61 controls; 84,544 original selected words; 5,151 terminal subsets and exactly 5,151 independently enumerated cluster families; 266,991 strict energy-decreasing pruning steps; 185,081 targeted trim steps; 1,061,424 complete row-selector tuples. Thirty-nine exact YES and 22 exact NO controls (finite exact minima, not promised fixedgap NO campaign stocks). Four linear fixed controls have all 5N candidates; cyclic N6 non-linear has 6/12/0 candidates by sizes, so the filter is exercised. Measured maximum conflict degree 68. Fixed cyclic N6/9/12/15 exact E and legal D minima 2/2/2/3; Latin9 minima zero. N15 has 32,768 selected words but 881 terminal families, exact partition histogram preserved by independent family enumeration. No large asymptotic inference from those size reductions.

The exact positive hard-core gas formulation, coarse partition comparison, and legal-gap bridge are established. Efficient low-temperature approximation of the general gas remains open; we do not claim NP⊆BPTIME(quasipoly) or NP⊆BPP.
