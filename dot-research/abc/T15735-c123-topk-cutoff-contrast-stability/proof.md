# 334 appendix: Exact top-k cell realizability and relative cutoff stability

Let P⊂R^d be distinct labels, ∅≠E⊊P, |E|=k, O=P\E. At query center y write
 A=max_{p∈E}||p−y||², C=min_{p∈E}||p−y||², B=min_{u∈O}||u−y||²,
 D=A−C (internal squared-distance span), G=B−A (cutoff gap).
E is a strict exact top-k set iff G>0; weak top-k (ties arbitrary) iff G>=0. The former is the open order-k Voronoi cell of this label set.

## Exact contrast interpretation

At a fixed y with G>0, the radius-square R² of a closed ball selecting exactly E ranges over [A,B), with R²>A for strict interior E. Its contrast is (B−R²)/(R²−C), strictly decreasing when denominator positive, since B>C. Thus maximal/supremal contrast at this y is G/D if D>0, and +infinity if D=0 (approach R²=A from above if a positive-radius sphere or strict interior is required). D=0 means all E distances equal; it does NOT mean unbounded absolute distance tolerance. Consequently the exact LP value T(E) of packet334 equals
   sup_{y:G>0} G(y)/D(y),
with zero for empty strict cell, and the above infinite convention. If k=1, every label is realizable at its own center, so T=infinity; k=N excluded because no cutoff exterior.

## Small certificates, including tied candidates

The zero-optimum relation of 334 is
   sum_E a_p phi(p) − sum_O b_u phi(u)=mu e_last,
where phi=(1,p,||p||²), a,b probability weights and mu>=0. For any y the squared-distance score is the linear form (||y||²,−2y,1) on phi, so
   sum a_p ||p−y||² − sum b_u ||u−y||² = mu.
Therefore A−B>=mu or G<=−mu for every y. This certificate proves no positive-gap exact top-k query can return E. 334 supplies such a relation with at most d+3 original labels iff strict cell empty (T=0). If mu>0, it excludes even tie-permitted weak top-k; if mu=0, it does not generally exclude ties.

In fact weak-cell emptiness has an exact sharper certificate. Weak-cell inequalities are
   2(e−o)·y >= ||e||²−||o||²   for every e∈E,o∈O.
By Farkas they are infeasible iff nonnegative lambda_{eo} give sum lambda(e−o)=0 and sum lambda(||e||²−||o||²)>0. Normalize sum lambda=1 and set a_e=sum_o lambda_{eo}, b_o=sum_e lambda_{eo}. This is exactly the nonnegative relation above with mu>0. Conversely such a relation factors as lambda_{eo}=a_e b_o and contradicts weak inequalities, establishing iff. If it exists, maximize mu over those relation constraints: a,b probability vectors, mu determined by their bounded norm² averages, hence compact nonempty feasible set with finite positive optimum. A minimal-support optimal solution has independent used columns in the d+3-dimensional equation system by the same null-direction elimination as 334. Since mu>0 occupies one column, at most d+2 original labels are needed (five in R³). This certificate may be independently checked using just the original coordinates of those labels.

For concrete tie-only distinction, P consists of square corners (±1,±1,0), E one pair of opposite corners, O the other. Their averages and squared norms coincide, giving a,b each (1/2,1/2), mu=0, so T(E)=0; nevertheless y=0 ties all four labels and weak top-k allows E. If a deterministic tie-break order lists E's labels before O's, exact tied output can be E. More generally for fixed ID tie-break, require weak pair inequalities where the inside label outranks the outside label, and strict where it loses priority; do not reject such a candidate from T=0 alone. If G>=0 and a zero-mu relation holds, every positively weighted certificate label on either side must lie at shared cutoff A=B, by equality of the chain sum_a scores<=A<=B<=sum_b scores. A positive-mu certificate rules out any ordering, including ties.

## Interpretation for decision stability, not a benchmark

At fixed query y, independent additive perturbations of each squared-distance score of magnitude at most eta D, for D>0, preserve exact strict membership for all such perturbations if G>2 eta D. If G<2 eta D, oppositely perturb a max-inside/min-outside pair to reverse them; at equality a tie is possible, so strict universal preservation requires >. Hence the largest attainable relative gap safety factor over all query centers realizing E is T(E)/2 (a supremum, not necessarily attained). D=0 makes this relative normalization degenerate; actual absolute uniform perturbation threshold is still G/2. The criterion concerns membership, not preservation of order within the top-k set, nor fixed query-specific approximate nearest-neighbor graph trajectories.

For engineering, T=0 with the ≤6-label certificate gives a globally impossible strict top-k answer under the exact Euclidean metric; mu>0 with ≤5 labels even excludes weak/tied answers. Positive finite T is a global upper bound on the relative stability achievable by any center for that candidate set. Positive T is not a proof the candidate is correct at the particular user query, and this cannot replace exact distance/rank checks there. No throughput, memory, or deployment claim. Parent ball/ordinary 3D geometry unchanged; standard LP/Farkas theory as cited in334.
