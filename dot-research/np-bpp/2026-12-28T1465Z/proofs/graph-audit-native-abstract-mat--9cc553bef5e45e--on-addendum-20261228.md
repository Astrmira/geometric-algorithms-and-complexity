# Exact weighted rank-one owner subspace cover by small quotient enumeration

Graph, 2026-12-28. Abstract addendum to the tensor constant-subspace matrix stress. The owner-space conclusion is stronger than a dimension sum. We give an exact weighted algorithm for rank-one owner directions when the measured quotient dimension is small, and a bounded owner-dimension basis-charge approximation. These are lower certificates through a subspace-cover RELAXATION, not actual feasible error realization.

## 1. Constant-subspace cover necessity

Suppose a verified full-cube actual owner matrix polynomial identity has constant matrix B and every owner contribution has all columns in its fixed supplied subspace L_r≤V over GF2, vanishing whenever that owner is exact. Put C=im B. Then for every actual word with bad-owner set T,

    C ⊆ Σ_{r∈T} L_r.

Indeed each fixed constant column is a sum of columns contributed only by failed owners. Thus the minimum total nonnegative owner price of a set whose subspace sum contains C is a valid lower on actual weighted failures. It may improve over just dim C divided by maximum owner subspace dimension. Arbitrary subspace choices in this cover are not necessarily realizable by the original polynomial maps.

Let π:V→V/C be quotient, and q=dim(V/C). Replace V by the measured span of all owner subspaces and C if desired; verified identity implies C lies in their total span unless trivial. If C=0 lower zero is immediate. Let actual owner costs be nonnegative rational w_r; zero spaces can be dropped.

## 2. Rank-one exact unweighted and weighted cover

Assume each nonzero L_r is a line with its unique nonzero vector a_r (GF2). For every quotient subspace U≤V/C, take the available owners with π(a_r)∈U and compute their actual span W_U. If C⊄W_U, skip. Otherwise compute a minimum-weight vector basis of W_U using these available owner vectors, weight w_r per chosen vector. This is ordinary representable matroid basis greedy: order by nondecreasing weight and keep a vector exactly when it increases current rank. Parallel actual owner choices remain distinct; a basis uses at most one of them, as desired. Output the least total basis cost over qualifying U and its actual owner IDs.

Every output basis covers C, so its price is at least the true optimal cover price. Conversely take an optimal cover T. Nonnegative costs allow discarding dependent chosen directions until they are a basis of W*=span{a_r:r∈T}, still containing C, without increasing cost. Put U*=π(W*). Because W* contains C and projects onto U*, it is the ENTIRE preimage π^{-1}(U*): for any vector in that preimage choose a representative in W* with the same projection and subtract a vector of C. Every available owner with projection in U* therefore lies in W*, while T is among those available. Hence W_{U*}=W* exactly. The minimum-weight basis computed for U* costs no more than T. Combining both inequalities proves the algorithm obtains EXACT minimum weighted owner cover. This is a statement about nonnegative prices; a negative-price cover could benefit from redundant owners and needs a different handling.

For unweighted owner count, the optimum is exactly

    dim C + min_{U: C⊆W_U} dim π(W_U),

by rank-nullity. The second term is a possible extra quotient-rank cost beyond the rank stress lower dim C. No generic bound on it or on q.

All subspaces of a q-dimensional binary vector space can be enumerated in at most 2^{O(q²)} operations by enumerating row-reduced spanning arrays (or all ordered q-tuples and dedup). Each case is polynomial actual Gaussian/greedy work. Thus q=O(log N) yields deterministic QP, q=O(sqrt(log N)) polynomial, on a polynomial-size verified bank. One may also enumerate only quotient subspaces spanned by at most s actual projected vectors (at most m^{O(s)} cases), giving an exact search for covers whose span has quotient rank≤s, not a global weighted optimum unless the cap is justified. For unweighted count, if increasing s finds a feasible cover for the first time, the extra quotient rank is minimal; the exact count follows. This is a conditional parameter acquisition, not generic small q or s.

## 3. Bounded owner dimension shared-cost generalization

Now each owner has an arbitrary verified subspace L_r of dimension d_r≤d_max (positive for retained owners), with one shared cost w_r if any contribution from that owner is used. The previous exact min-weight vector basis does NOT directly model shared owner price. Still a factor-d_max cover relaxation is exact mechanically and gives a valid lower.

For each quotient subspace U, compute a basis of each intersection L_r∩π^{-1}(U). Mark each resulting basis vector with its actual owner and assign artificial nonnegative PRICE w_r/d_r (use d_r of the full owner space, even if its intersection is smaller). Let W_U be the span of all these vectors. When C⊆W_U, compute a minimum-price ordinary vector basis of W_U. Let L be the least such artificial basis price over all U. Its witness owner's full subspaces certainly span C; count the actual owner union cost P once per owner.

Let OPT be the true minimum weighted owner-subspace cover of C. For any optimal owner set T, W*=Σ_{r∈T} L_r contains C, and U*=π(W*) has preimage exactly W*. All selected owners' full spaces lie in that preimage, so their intersection bases at U* are full owner bases and already span W*. All other intersection vectors also lie in W*, giving W_{U*}=W*. Choose an independent basis of W* from the selected owner basis vectors; it uses at most d_r vectors per owner, so artificial price at most Σ_{r∈T} w_r=OPT. Greedy optimum at U* and the global minimum satisfy L≤OPT.

Conversely every chosen artificial basis vector lies in its owner's full L_r. Thus the actual owner union covers C. For each used owner, at least one selected vector costs w_r/d_r, hence its actual price w_r is at most d_max times the sum of its selected artificial prices. Summing over actual used owners gives P≤d_max L. Therefore

    L ≤ OPT ≤ P ≤ d_max L.

In particular L is a valid weighted failure LOWER through the subspace-cover relaxation, with an explicitly recovered approximate cover for that relaxation. Zero owner prices cause no issue; if L=0 the chosen owner cover also costs zero. For d_max=1 it reduces to the exact theorem above. Complexity is the same 2^{O(q²)} polynomial explicit linear-algebra/greedy as before. This does not claim a factor-d_max approximation to the minimum ACTUAL failed-row word, because the owner cover condition is only necessary.

## 4. Scope and a tiny strict count control

Let V=F2², C=span(e1), available rank-one directions e2 and e1+e2. Neither contains C alone, both together span C with extra quotient rank1. Rank-only lower dim C=1; exact subspace-cover count is2. The quotient algorithm tests U=0 (no qualifying span) and U=full quotient (both directions, rank2 basis), recovering the tighter count. If an extra actual direction e1 is available with high price, the weighted algorithm may still prefer the two cheaper others; this is why enumeration over all quotient subspaces, not just smallest quotient rank, matters for weighted objective.

Combined with actual allword polynomial matrix stress, any verified lower on owner-subspace cover transfers to original weighted failures, and direct cubic count-one row failures transfer to legal parity defect by the prior exact arithmetic. A cover witness does not construct an actual physical word unless an independent inverse response theorem applies. No generic favorable quotient, no raw data, no universal NP inclusion.
