# Exact cubic material region-incidence identity and high-girth read-two pin burden

2026-12-28 C7. Elementary short limitation for the actual MATERIAL region formulation of the recently proved even-delta-matroid read-two edge-CSP solver with parity-preserving local witnesses. Region partition small relative to genuine native incidence girth cannot have all boundary materials read in at most two regions without many actual shared-material pins. This is not a lower on general algorithms, on effective signed-label region models, or on nonlinear compressed interfaces. No raw.

## 1. Exact counting identity for every row-owner partition

Let actual proper square cubic inventory have N original actual material vertices, N original actual row vertices, every row has three distinct material incidences and every material degree exactly3. Partition the ORIGINAL row IDs into nonempty disjoint regions R_i. Each original parity row remains assigned (even if its exact count-one demand later paid). Let k_i=|R_i|. Form actual region incidence graph with the k_i factor vertices and all ORIGINAL material vertices incident to at least one row in region i, including boundary materials; retain all original incidences of those rows. Write v_i for number of distinct such material vertices, c_i connected component count (no unused isolates), beta_i ordinary graph cycle rank, so
    beta_i=3k_i−(k_i+v_i)+c_i=2k_i−v_i+c_i.
Therefore its repeated material incidence count is
    3k_i−v_i=k_i−c_i+beta_i.

Let n_j denote number of original physical materials appearing in exactly j DIFFERENT regions, j=1,2,3. Then n1+n2+n3=N. A material of original incidence degree3 appearing in j regions contributes exactly 3−j to sum_i (incidences minus distinct materials), because it contributes 3 total incidences and j to the sum of v_i. Thus
    sum_i (3k_i−v_i)=2n1+n2=N+n1−n3.
On the other hand, summing region identity and sum k_i=N gives
    sum_i (3k_i−v_i)=N−sum_i c_i+sum_i beta_i.
Equate:
    n3 = n1 + sum_i c_i − sum_i beta_i.                       (1)

Exact for every row partition, no target values or algebraic normal equalities. It distinguishes physical material occurrence across regions from effective normal aliases or actual row count per phase. In particular read-three burden can be lowered by cycles INTERNAL to regions (or by changing representation), not inferred merely from total native physical cycle rank. If demanding n3=0, a necessary region condition is sum beta_i=n1+sum c_i.

## 2. Native high girth and small regions

Let actual bipartite material/row incidence girth be g. If a region has fewer than g/2 row vertices, its incidence graph has no cycle: any simple incidence cycle alternates rows/materials, length twice number of its distinct row vertices, at least g if it exists. Hence if all region sizes k_i<=r with r<g/2, all beta_i=0. Equation (1) gives

    n3 = n1+sum_i c_i >= #regions >= ceil(N/r).

Under actual-material boundary read-two mechanism, each material appearing across three regions must be dealt with: e.g. pin its one physical bit consistently across all its occurrences and branch/exploit necessary phase to remove it from the boundary variable CSP, or change the region representation. Without changing partition or using a different nonlinear/alias quotient, none of the unpinned n3 material labels meets the at-most-two-region premise. Any branch-based pin set achieving that literal premise must include at least n3 such labels (the pin count, not necessarily GF2 independent rank if separately constrained). This is an unavoidable number of boundary material values to remove from a literal read-two chart, **not** an exponential lower bound on algorithms: their values might be forced/algebraically coupled or solved by other means.

For genuine native logarithmic incidence girth and all regions subgirth (r=O(log N) chosen below g/2), this gives n3=Omega(N/log N). Thus an approach relying on small actual regions below the first true cycle and only polylogarithmically many shared-3 actual material labels is not guaranteed by high girth; in this scope it is combinatorially impossible. For regions with some cycles, exact (1) quantifies alternative: total regional beta can compensate component count. No bound here on their complete boundary table size or delta-matroid exchange property.

Paid EXACT rows do not evade this counting if all their original parity incidences remain in region relation tables, as required by the earlier even-delta robust actual-material parity/legality argument. Deleting parity incidences, merging regions, using a verified canonical heavy alias source, or nonlinear boundary compression changes premise and must be checked separately. In particular a logical read-two interface on an accepted occurrence-cloud source can coexist with large original material read-three burden on a physical row partition, so no contradiction to prior exact region or correspondence solver classes. No universal lower on B2, no raw study.
