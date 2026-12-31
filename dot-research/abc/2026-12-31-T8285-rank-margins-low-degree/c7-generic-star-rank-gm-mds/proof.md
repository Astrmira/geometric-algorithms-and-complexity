# C7: exact generic rank of arbitrary time-star comparisons

## Main theorem (all polynomial degrees)

Let there be n labelled real polynomials of degree at most d, put k=d+1, and let M observation times be strictly increasing. At each time i choose one winner label a_i and any set of compared rival labels; S_i consists of the winner together with those rivals. A time with no rivals has S_i a singleton and contributes no comparison row. Zero selected observations are allowed. Define the comparison matrix A with row
`
(e_{a_i}-e_b) ⊗ (1,t_i,...,t_i^(k-1))
`
for each selected rival b. We may retain all n*k columns, since a common score polynomial is always in the kernel.

For a nonempty label partition P, let r_i(P) count its blocks that meet S_i. The **generic rank** of A is exactly

    rank_g A = min_P [ k(n-|P|) + Σ_i(r_i(P)-1) ].      (1)

Here generic means rank over Q(t_1,...,t_M), or equivalently its maximal real rank, attained away from a proper algebraic set of clocks. The increasing clock chamber contains such generic clocks since a nonzero real polynomial cannot vanish on that chamber. In particular every actual clock has rank no larger than (1). There is a common open dense set of clocks on which (1) holds simultaneously for every subfamily of a given finite comparison bank.

Equivalent generic row-independence criterion: for every nonempty subset B of labels,

    h(B) := Σ_i max(|S_i∩B|-1,0) ≤ k(|B|-1).             (2)

Thus generic full relative rank k(n−1) occurs exactly when every partition satisfies Σ_i(r_i(P)−1)≥k(|P|−1). This is a partition-connectivity law for time-star hyperedges, not a claim that arbitrary same-time constraint graphs can be treated as independent edges.

The theorem is a new bridge within the C7 campaign from the solved GM-MDS polynomial zero-pattern theorem to generic geometric envelope comparisons. We do not claim that every abstract equivalent generic Reed–Solomon intersection statement is new in the coding-theory literature.

## Proof

Write I_a={i:a∈S_i}. The formula concerns the equality matrix; strict winner inequalities and the positivity of Farkas weights are separate.

1. If M≤k, the M moment vectors at different times are linearly independent. Thus the comparison subspaces at distinct times are a direct sum, so rank A = Σ_i(|S_i|−1). The singleton partition attains this. Every partition expression is at least that value: the total loss when contracting within blocks is Σ_B Σ_i max(|S_i∩B|−1,0)≤M Σ_B (|B|−1)≤k(n−|P|). This also covers M=0.

2. Assume M>k and use a field of rational functions in distinct indeterminates t_i. Let V be the k by M Vandermonde matrix and K=ker V. For I⊆[M], K_I=K∩coordinate-subspace(I), extended by zero off I. A solution of all equality comparisons has a well-defined common value y_i at each time S_i. Conversely y is allowable precisely if it is orthogonal to K_{I_a} for every label a: it must belong on I_a to the image of degree<k polynomial evaluation. Given an allowable y, the fiber of score polynomials has dimension Σ_a (k−|I_a|)_+. Therefore
`
rank A = Σ_a min(k,|I_a|)−M + dim Σ_a K_{I_a}.          (3)
`
This argument includes labels never compared and singleton stars.

3. Put q=M−k. The nonzero weights D_i=1/∏_{j≠i}(t_i−t_j) give an isomorphism from polynomials of degree<q to K by p↦(D_i p(t_i))_i. Indeed for 0≤h<k the corresponding weighted sum of t_i^h p(t_i) vanishes: by Lagrange interpolation, it is the leading degree-(M−1) coefficient of a polynomial of degree≤M−2. Injection follows from distinct evaluation points, and both spaces have dimension q. Under this map K_I corresponds to polynomials of degree<q that vanish on all indices of Z=[M]\I.

4. Call a label active for this step if |I_a|>k, so K_{I_a}≠0; inactive labels contribute nothing to the sum. For any nonempty active label set J put f(J)=|∪_{a∈J}I_a|−k, a positive integer intersecting-submodular set function. We claim
`
dim Σ_a K_{I_a} = min_{P_active} Σ_{B∈P_active} f(B).   (4)
`
For no active labels both sides are zero. The upper bound is immediate: a group's sum lies in K_{∪ I_a}, of dimension f(B).

For the lower bound, choose nonnegative integers r_a subject to r(J):=Σ_{a∈J}r_a≤f(J) for every nonempty active J. Start from zero and increment any admissible coordinate until none can be incremented. Each a then belongs to a tight set; otherwise that coordinate could still be incremented. Two intersecting tight sets have tight union and intersection by intersecting submodularity and the modularity of r. Therefore inclusion-maximal tight sets are disjoint and partition the active labels. Their f-sum equals r(total), showing that this integer packing attains the right side of (4).

Now invoke the proven algebraic GM-MDS theorem (Shachar Lovett, *MDS matrices over small fields: A proof of the GM-MDS conjecture*, 2018, https://arxiv.org/abs/1803.02523, Conjecture 1.3 proved in Theorem 1.7; see also the explicit enlargement by disjoint fresh zero coordinates in §1.1). In the formulation needed here, take q zero sets R_j of cardinality q−1 satisfying |∩_{j∈J}R_j|≤q−|J| for all nonempty J. Their q root-product polynomials of degree q−1 are linearly independent over the field of rational functions in the root variables. It suffices to use the theorem over any finite base field, as explained below.

Use r_a rows with prescribed zero set Z_a, and pad with empty zero sets to a total of q rows (r(total)≤q). For any subset of selected non-padding rows, let J be its represented labels. Its zero intersection has size M−|∪_{a∈J}I_a|≤q−r(J), hence at most q minus the actual row count. If a padding row occurs, the intersection is empty. Enlarge each row's zero set to size q−1 using fresh private formal roots disjoint from all original roots and from every other row's fresh roots. All intersection inequalities remain valid: a singleton has size q−1, and a multiple-row intersection cannot gain private roots. GM-MDS now gives q linearly independent root-product polynomials. The r(total) non-padding ones belong, over the expanded rational-function field, to the prescribed original zero spaces. Extension of the base field preserves matrix rank, so their original zero spaces have sum dimension≥r(total). This proves (4).

Lovett states the algebraic result over finite base fields. One can implement steps 2–4 over F_p(t_1,...,t_M) for any prime p; all Vandermonde arguments are formal in distinct indeterminates, including in characteristic p. Formula (3) then yields (1) over that field. A nonzero minor modulo p of the integer-polynomial comparison matrix cannot be identically zero over Q. The universal partition upper bound below holds in every characteristic and at every real clock. Thus the same exact rank formula over Q(t_1,...,t_M) follows, with no characteristic-zero assumption on the cited theorem.

5. For any label partition P, Σ_i r_i(P)=Σ_{B∈P}|∪_{a∈B}I_a|. Rewrite its objective in (1) as
`
kn−M + Σ_{B∈P} (|∪_{a∈B}I_a|−k).                    (5)
`
Every inactive label a with |I_a|≤k can be split off to a singleton without increasing (5): the unsplit block's summand minus the two split summands is k−|I_a∩∪_{b∈B\{a}}I_b|≥0. Hence minimizing P can isolate all inactive labels and minimize only the active partition. Substituting their singleton summands, (5) then equals (3) with (4).

The universal upper bound also has a direct row-space proof. Mod out the within-block coefficient-difference spaces of total dimension k(n−|P|). At observation i the remaining star spans at most r_i(P)−1 dimensions, giving (1) as an upper bound for every clock. This finishes the theorem.

6. The number of rows is R=Σ_i(|S_i|−1). Subtracting the partition objective from R gives Σ_{B∈P}[h(B)−k(|B|−1)]. If (2) holds, every such sum is nonpositive. If some B violates (2), the partition containing B and all other labels as singletons yields a positive sum. This proves the equivalent independence criterion.

## Corollary: full relative rank of generic minimal positive circuits

Suppose the actual increasing clock is generic simultaneously for all row subfamilies. Let a minimally supported nonzero nonnegative Farkas dependence select a set of comparison rows, so all its weights on this support are strictly positive. Restrict to the r labels genuinely used by these rows, with all rows winner-minus-rival. The selected rows form a linear circuit: if their row-nullspace had dimension greater than one, start with the strictly positive dependence and move in a nonproportional dependence direction until the first coordinate becomes zero, still nonnegative and not identically zero. This contradicts minimal support.

The selected rows are dependent, so by (2) there is a nonempty B with h(B)>k(|B|−1). At time i, the linear combinations of its selected rows supported wholly on B form a space of dimension max(|S_i∩B|−1,0): if the winner is in B, use only comparisons to rivals in B; if the winner is outside B, the coefficients for B-rivals must sum to zero. A singleton star gives zero dimension. The total space of such coefficient groups across all times has dimension h(B), but their image lives in the relative coefficient space on B of dimension k(|B|−1). There is therefore a nonzero dependence in this space.

Because the dependence space on the selected rows is one-dimensional, this last dependence must be proportional to the strictly positive one. At any selected time every positive winner-minus-rival combination has nonzero winner coefficient and nonzero coefficient of each compared rival. It cannot lie wholly in B unless all those labels are in B. Thus B contains every actually used label, and since we restricted to r labels, B is the whole active stock. Consequently R=h(B)>k(r−1). Circuit rank is R−1≤k(r−1), so
`
                 R=k(r−1)+1, rank=k(r−1).
`
A generic bad-clock Farkas certificate thus always contains a full relative rank circuit on its used labels. This is a generic-clock result, not a claim that exceptional rank-deficient bad clocks must have such a certificate. Conversely, a full relative-rank strictly positive circuit on more than one label remains positive for all clocks in a neighborhood, by continuity of its one-dimensional nullspace via cofactors.

## Special-clock exact rank loss at degree three

The generic theorem cannot be strengthened to all clocks, even with star size 2, n=8, d=3. Take each unordered label pair once (the complete graph K8). Its generic rank is 28: for a partition with p blocks, among all partitions of eight labels into p blocks the minimum number of crossing pairs occurs for block sizes 9−p,1,...,1, giving (p−1)(8−p/2)≥4(p−1).

Define actual affine scores g_a(t)=a t−420*16^a for a=0,...,7. Assign the pair {a,b}, a<b, the time t_ab=420(16^b−16^a)/(b−a). All 28 times are distinct (explicit sorted integer list in results.jsonl). Sorting them gives a valid strictly increasing real clock. These rows have exact rank 22, not 28: for j=1,2,3 and h=0,...,3−j, the six relative assignments f_a(t)=t^h g_a(t)^j satisfy all pair equalities. They are independent modulo a common polynomial: at all generic fixed t, the eight distinct g_a(t) take distinct values, and a degree≤3 nonconstant polynomial in g cannot take the same constant value at all eight, so every coefficient polynomial must vanish. Hence actual rank≤22. The exact integer matrix has modular rank 22 over F_1000003 (checker), giving actual rank≥22. No claim is made about the positivity of any dependence at this exceptional clock.

## Independent exact arithmetic audit

The accompanying standalone check.mjs enumerates all star multisets through n=3,M=5, all k=1..4, and 750 further deterministic random star banks at n=4..8. It enumerates every label partition, separately forms the original score comparison matrix, and independently constructs polynomial zero-space bases for (3) by multiplication of root factors. At a distinct integer-clock substitution modulo 1000003, direct score matrix rank and zero-space rank formula agree and attain the partition upper bound for every bank. There are 4,167 generic witnesses in all, 813,502 partition evaluations, 4,167 rank substitutions, 409 strict rank losses relative to naive min(row count,k(n−1)), and 12,533 arithmetic assertions; the largest row bank has 44 rows. A modular witness certifies a rational polynomial minor is nonzero, not probabilistic real rank. The complete K8 exceptional clock is separately built from exact affine intersections and certifies rank 22 as above.

Scope: all degrees and all chosen winner-star comparison subsets at generic distinct clocks; no conclusion that a clock is favorable/unfavorable for strict envelopes just from the support rank. In particular, this theorem does not close the C7 original whole-axis length bound or the conjectured classification of all repeat-universal observation words.
