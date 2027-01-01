# A3 common helper pool: shared linear-rank frontier and linear residual repair

## 1. Exact shared palette theorem

Let C be a finite connected graph of minimum degree≥2 and cycle rank β, A a nonempty set of source vertices, H any candidate pool disjoint from A. Let K be the union of the components of C−H containing at least one source from A, and F_H=H∩N_C(K).

Then F_H is the unique inclusion-minimal subset of H meeting every S⊆V(C)\{s} such that s∈A, C[S∪{s}] connected and S∩H≠∅. As before, the first H member along any path inside S+s is in the frontier; conversely for every frontier h choose a source s in its adjacent K-component and a path there to h, whose only H member is h. This proves universal exactness and unique minimality.

Write k for the number of K components; k≤|A|. The total cut count is
|F_H|≤|δK|=Σ_{v∈K}(deg(v)−2)+2|K|−2|E(C[K])|
≤2β−2+2k≤2β−2+2|A|.
So for one common filtered candidate pool, we can compress **all sources simultaneously** to O(β+|A|) distinct helpers, not the union of 2β per-source representatives.

For an actual strict station-to-station navigating graph and any bridge-free block, strict sublevel plus source is connected whenever an internal helper improves (previous inward-gate/sublevel theorem). Therefore the shared frontier preserves exactly every target row improvable by the common pool, separately for EACH source s∈A, including all true exterior targets. This applies to arbitrary metrics; for arbitrary query support not consisting of sites it requires the same sublevel-plus-source connectivity premise. No all-query implication is asserted from station navigation alone.

## 2. Linear geometric tax under genuinely common visibility/length eligibility

Take planar GP stock, arbitrary distance ties, reference strict navigating G, P0 all original bridges and internal strong-Gabriel-good original edges, as in prior A3 proofs. In a nontrivial bridge block C_i of rank β_i and bad internal count q_i≤2β_i, let A_i be all sources with any ordered row unpaid by P0. Thus |A_i|≤2q_i≤4β_i. Suppose there exists a common H_i⊆C_i\A_i and finite length cap L_i such that:

1. Every distinct A_i–A_i edge and every A_i–H_i edge is P0-visible and has length≤L_i.
2. Each P0-unpaid row from any source s∈A_i has some strictly improving site in (A_i\{s}) ∪ H_i.

This is an actual common eligible-pool hypothesis, for example all relevant sources/helper pool lie in one convex P0-visible patch, subject to the length cap and row condition. It is not automatic for arbitrary geometry or from isolated existence of a short source-specific helper; the shortest visible helper set can differ per source.

Compress H_i by §1 to F_i of cardinality≤2β_i−2+2|A_i|, which preserves all its target improvements, so every unpaid row still has a helper in the core A_i∪F_i. Take an ordinary Delaunay triangulation on precisely these core sites (if two simply their pair; one cannot serve an unpaid row). By standard local Delaunay strict progress relative to any core helper (target may be actual site outside core, use initial triangle wedge or Voronoi facet argument), each required source has a DT neighbor strictly improving every unpaid row. Keep only DT edges incident to A_i; all lie within block convex hull and are P0-visible by condition 1, and every new edge length≤L_i. They are already plane, require no further repair. Core size≤3|A_i|+2β_i−2≤14β_i−2. Its planar edge count ≤3 core size−6 if ≥3, otherwise one. Thus bought length≤42β_i L_i.

If all affected reference blocks satisfy these common-pool assumptions, combining the disjoint block repairs with retained P0 gives actual plane strict navigation preserving exact original bridge cuts, and
C−W0 ≤ B + 42 Σ_i β_i L_i
where B=W(G)−W0. Only actual residual lengths charged; all original compulsory F remains paid. In particular a common L_i≤L implies a true **linear β** extra length tax. This is a nontrivial subfamily of the global single-row visibility theorem's cubic-in-rank setting, and explains why different visibility of helpers from different affected sources is a genuine remaining obstacle to a general linear bound.

## 3. Independent exact controls

check.js on 294 real GP strict navigating graphs, 288 nontrivial blocks, 398 bridges: 2,880 arbitrary multi-source seed/pool pairs, 54,390 exact row preservation checks, 6,709 original candidate memberships compressed to 5,959 shared frontier memberships; all rank cut identities and connected-component counts exact. In the actual P0 repair regime, 249 blocks have unpaid rows: 89 fail common A–A visibility, 8 more lack shared pool row coverage, and the other 152 (103 with ≥2 sources) satisfy the hypothesis using all helpers visible from every source. Their 345 affected sources, 516 shared pool members compressed to 384 frontier members, all 1,014 unpaid rows repaired by 503 newly purchased real edges; 10,776 exact plane-pair and 871 length/price checks, 152 exact core Delaunay triangulations, 129 strict flips, 438 tiny exhaustive controls. Failures of the common-pool hypothesis are recorded, not claimed impossible or evidence against unrestricted linear tax.
