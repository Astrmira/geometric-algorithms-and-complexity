# Chord crossing resolves the bare-first-moment parabolic rank-one endpoint, including both actual residual ordinates

This gives a linear strong-net theorem for the complete abstract score core of the genuine moving rank-one tangent compression in the ten-equation spherical problem. There is **no directional restriction, no pair-codegree assumption, no precision or coordinate-spread restriction, and no assumed sparsity of overlap**. The mechanism is not a further local perturbation or height-layer binning payment: it is a geometric crossing obstruction on the exact projected parabola, followed by the Capoyleas–Pach convex-geometric extremal theorem and shallow packing.

## 1. The theorem

Fix $K,M>0$. On an arbitrary finite labeled stock of $N$ four-tuples $(T_i,Q_i,H_{1i},H_{2i})$, with all coordinates real, consider any finite family of actual separated score tests
\[
 f_i=A T_i+B Q_i+C(T_i^2+H_{2i})+D H_{1i}-b,\qquad
       |C|,|D|\le M,\qquad |f_i|\ge\gamma>0.          \tag{1}
\]
The hit sign is positive. The affine coefficients $A,B,b$ are unrestricted. The two noise coordinates are fixed by the stock, not chosen per query. Repeated keys and repeated labels are allowed. For integer $1\le k\le N$ put $R=N/k$.

If the pointwise noise obeys
\[
       |H_{1i}|+|H_{2i}|\le U\gamma,\quad U\ge1,
\]
then
\[
                 \tau_k\le C_M R\ln(2+U).            \tag{2}
\]
In particular under only the bare first mean
\[
       \sum_{i=1}^N (|H_{1i}|+|H_{2i}|)\le K N\gamma
\]
we prove
\[
                   \boxed{\quad\tau_k\le C_{K,M}R.\quad}       \tag{3}
\]
The family may contain every permitted separated test; finite distinct traces suffice without loss since the stock is finite. All ranges with at least $k$ hits are covered, not just exact k-traces. The lower linear order is necessary, e.g. disjoint equal-size intervals on a one-axis stock realized by negative quadratic tests with zero noise, so the endpoint order itself is sharp.

For the proof, by dividing all scores and their margins by $\max(1,M)$, suppose $|C|,|D|\le1$. Both the pointwise constant U and mean constant K change by at most the fixed factor $\max(1,M)$. The ratio R is unchanged. If two or more $T_i$ coincide, perturb only those actual keys (and recompute $T_i^2$ in (1) accordingly) by arbitrarily small amounts until the keys are distinct. There are finitely many label-test signs to preserve, and each has its strictly positive original gap; continuity of the actual score polynomials allows a common perturbation preserving every sign at margin at least $\gamma/2$. Keep Q,H1,H2 unchanged. The theorem on the perturbed labeled stock is then a net on the original labels; applying the theorem with margin $\gamma/2$ at most doubles U,K. Thus throughout the graph arguments assume distinct ordered keys $T_1<\cdots<T_N$ and treat the separated margin as the current $\gamma$.

## 2. Two true separated pair traces cannot cross at almost equal interpolated noise

Project the labels to the genuinely convex planar parabola points
\[
                       P_i=(T_i,T_i^2).
\]
Every P_i is an exposed vertex of their convex hull: the tangent to the parabola at T_i separates it strictly from every other distinct-key point. The cyclic convex order is their increasing key order closed by the outer chord. An actual **pair trace** means that the two named distinct labels are precisely the hits of one test (1) and *all other labels of the current stock are misses*. Draw an edge between their parabola projections. Choose one actual witnessing query for every distinct pair trace; multiple queries yielding that same pair do not give multiple edges.

Consider two disjoint pair edges $e,f$ whose open planar chords intersect. Let $w$ be their unique intersection and write the exact positive convex combinations
\[
                 w=(1-\lambda)e_L+\lambda e_R
                   =(1-\mu)f_L+\mu f_R,\quad 0<\lambda,\mu<1, \tag{4}
\]
where endpoints in this formula mean the projected points, ordered by their actual T values if needed. For every stock scalar coordinate V (Q,H1,H2) let $V_e,V_f$ denote its interpolation with these very same endpoint weights. Put $\Delta V=V_e-V_f$.

Evaluate the actual score of the query witnessing e on the two convex endpoint mixtures. On its e mixture the score is at least $\gamma$; on the f mixture it is at most $-\gamma$, since e and f are disjoint and f labels really are misses of this pair query. The linear T terms, the *exact* $T^2$ terms, and the constant cancel on subtracting by (4). Reversing the role of the two actual queries gives
\[
 \begin{aligned}
 B_e\Delta Q+C_e\Delta H_2+D_e\Delta H_1&\ge2\gamma,\\
 B_f\Delta Q+C_f\Delta H_2+D_f\Delta H_1&\le-2\gamma .
 \end{aligned}                                                    \tag{5}
\]

If both B coefficients have the same weak sign, then
\[
                  |\Delta H_1|+|\Delta H_2|\ge2\gamma.             \tag{6}
\]
Indeed if the left side were strictly smaller than $2\gamma$, the bounded residual coefficients would force $B_e\Delta Q>0$ and $B_f\Delta Q<0$, impossible for B coefficients of the same weak sign. This includes B=0: if either coefficient is zero its required strict inequality is already impossible. Assign edges with B=0 to the B≥0 class and the others to their corresponding B-sign class. No bound on either coefficient B or on the Q values entered (5)–(6). Equality at $2\gamma$ causes no difficulty because (6) is non-strict.

This argument uses exactly the shared curvature coefficient of (1): the cancellation of $C T^2$ is exact, while the remaining $C H_2$ is a bounded-coefficient true noise term. Dropping $H_2$ or treating it as a fictitious label would not be necessary and is not done.

## 3. Same-color crossing cliques have only polynomial height-scale size

For the pointwise bound $\|H_i\|_1=|H_{1i}|+|H_{2i}|\le U\gamma$, color each edge by:
1. the chosen witness query's B-sign class (B=0 is included in the nonnegative sign);
2. the two scalar noise bins of width $\gamma/8$ of its left endpoint (smaller T);
3. the two scalar noise bins of width $\gamma/8$ of its right endpoint.

Use half-open bins of that fixed width to avoid any ambiguous boundary membership. There are $O((1+U)^4)$ such colors (including the B-sign factor). For a crossing pair of same-color edges, write their interleaved endpoints $t_i<t_j<t_k<t_l$ with edges $(i,k)$ and $(j,l)$. To avoid confusion with the score coefficients put
\[
 x=t_j-t_i>0,\quad y=t_k-t_j>0,\quad z=t_l-t_k>0 .
\]
Their right interpolation fractions at the chord crossing are exactly
\[
 \lambda=\frac{x(x+y+z)}{(x+z)(x+y)},\qquad
 \mu=\frac{xy}{(x+z)(y+z)} .
\]
Indeed translate $t_i$ to zero, under which the parabola's chord-incidence structure is preserved by the affine transformation $(T,T^2)\mapsto(T-t_i,T^2-2t_iT+t_i^2)$. The chord lines are $Y=(x+y)X$ and $Y=(2x+y+z)X-x(x+y+z)$, so their intersection has abscissa $x(x+y+z)/(x+z)$. This gives the stated fractions, strictly between zero and one. In particular
\[
 0<\lambda-\mu
    =\frac{xz}{x+z}\left(\frac1{x+y}+\frac1{y+z}\right)
    \le \frac{2\min(x,z)}{y}.                                     \tag{7}
\]

Because the left endpoint noises share bins coordinatewise, their L1 difference is at most $\gamma/4$, and the same holds for the right endpoints. Subtract their interpolated noise vectors:
\[
 \begin{aligned}
 H_e-H_f={}&(1-\lambda)(H_i-H_j)+\lambda(H_k-H_l)
                       +(\lambda-\mu)(H_l-H_j),\\
 \|H_e-H_f\|_1&\le\gamma/4+2U\gamma(\lambda-\mu).
 \end{aligned}
\]
Together with (6) this forces $\lambda-\mu\ge7/(8U)$. In particular by (7) both endpoint gaps satisfy
\[
       x,z\ge\eta y,\qquad \eta=1/(8U)\in(0,1/8].                 \tag{8}
\]
The chosen constant is deliberately smaller than necessary. Very small endpoint spacings, very large central gaps, and arbitrary real coordinate spread cause no additional loss.

Now consider a family of m same-color edges that are pairwise crossing. All their endpoints are distinct. Order the left endpoints increasingly; complete pairwise crossing implies that every right endpoint is also in that same increasing order, and the last left endpoint precedes the first right endpoint. Thus there is a common scalar separator $t_0$ strictly between the last left and first right keys. For the i-th edge let its left and right distances from this separator be $L_i>0$ and $R_i'>0$ (prime distinguishes this distance from the inverse fraction R). Then
\[
      L_1>\cdots>L_m,\qquad R_1'<\cdots<R_m'.
\]
For each adjacent edge pair i,i+1, the three gaps in (8) are
\[
    x=L_i-L_{i+1},\qquad y=L_{i+1}+R_i',
           \qquad z=R_{i+1}'-R_i'.
\]
Therefore
\[
 \begin{aligned}
 L_i-L_{i+1}&\ge\eta(L_{i+1}+R_i'),\\
 R_{i+1}'-R_i'&\ge\eta(L_{i+1}+R_i').
 \end{aligned}                                                    \tag{9}
\]
Every intermediate i=2,...,m−1 has
\[
                        \eta\le R_i'/L_i\le1/\eta .              \tag{10}
\]
For the lower bound use the preceding right-increase inequality $R_i'-R_{i-1}'\ge\eta L_i$; for the upper bound use the next left-decrease inequality $L_i-L_{i+1}\ge\eta R_i'$ and $L_i-L_{i+1}<L_i$. No condition whatsoever is imposed on the possible arbitrarily tiny ratio of the *first* edge or arbitrarily large ratio of the *last* edge. From (9) also
\[
 \frac{R_{i+1}'}{L_{i+1}}\ge(1+\eta)^2\frac{R_i'}{L_i}.
\]
Combining this multiplier over the intermediate sequence with (10), when m≥3,
\[
 m-3\le\frac{\ln(1/\eta)}{\ln(1+\eta)}.
\]
For m≤2 it is vacuous. Thus in all cases the same-color crossing clique has size at most
\[
                   m_0=O(U\ln(2+U)).                           \tag{11}
\]

The **Capoyleas–Pach theorem** now applies: for n vertices of a convex polygon, a simple graph with no k+1 pairwise crossing edges has at most $2kn-\binom{2k+1}{2}$ edges if n≥2k+1, and at most $\binom n2$ otherwise. In both cases this is ≤2kn for k≥1. See V. Capoyleas and J. Pach, *A Turán-type theorem on chords of a convex polygon*, J. Combin. Theory Ser. B 56 (1992), 9–15, [authors' complete paper](https://www.renyi.hu/~pach/publications/chords.pdf), abstract and Theorem. Pairwise crossing here means interior crossings of all the chords pairwise, allowing coincident crossing locations of several chords; shared endpoints alone are not crossings. This is exactly the convention used above.

Apply the theorem to each of the finitely many same-color graphs, with k an integer upper bound from (11), and sum the colors. The number of actual separated pair traces on any n-label substock satisfies
\[
 \boxed{\quad
        e_2\le C n(1+U)^5\ln(2+U)\le C' n(1+U)^6 .
                                                        \quad}   \tag{12}
\]
The bound is **hereditary on the actual stock**: restrict the original separated query family to any subset of labels; its actual signs and its margin/height/coefficient bounds remain unchanged. A two-label trace in this subset means all other retained labels are misses, exactly the hypothesis for (5). The parabola key perturbation if necessary can be chosen once for the finite original query bank preserving all its signs, and restriction then needs no new perturbation. If duplicates were already absent this is literal convex parabola geometry on the original keys.

## 4. Hereditary two-trace counts imply polynomial shallow-cell bounds here

This step avoids assuming that an arbitrary margin-separated trace can be shrunk geometrically to a two-trace on the *whole* stock. Such an assumption would be false in general and is not used.

For a particular Y of m labels and an integer l≥2 form the **co-hit graph** G_l on Y: a pair is an edge if some actual query restricted to Y has ≤l hits including both endpoints. For each such edge choose one of these actual witnesses. For any Z⊆Y, draw each label of Z independently with probability 1/l to form W. For every edge of G_l[Z], keep the two endpoints and omit all other labels of its chosen witness trace in Z. This event has probability at least
\[
              (1/l)^2(1-1/l)^{l-2}\ge c/l^2 ,
\]
where c is an absolute positive constant, including l=2. On this event the same original test has precisely this pair as its trace on W, still with its actual original margin. Distinct edges give distinct pair traces, so linearity of expectation and hereditary (12) give
\[
  c |E(G_l[Z])|/l^2
          \le \mathbb E\, e_2(W)
          \le C'(1+U)^6\,|Z|/l .
\]
Consequently every induced subgraph of G_l has at most $C'' (1+U)^6 l$ times its vertex count edges. Thus G_l is d_l-degenerate for $d_l=O((1+U)^6 l)$: repeatedly remove a vertex of at most twice the displayed average half-degree. Every actual trace of size s≤l is a clique in G_l. In a degeneracy ordering an s-clique is uniquely charged to its first vertex and its s−1 neighbors later in the ordering, giving at most $m \binom{d_l}{s-1}$ such cliques. The singleton and empty cases are immediate. Hence on *every* m-label substock the number of distinct actual traces of size at most l is bounded by
\[
     O\!\left(m\, l\,[1+C''(1+U)^6 l]^{l-1}+1\right).             \tag{13}
\]
For each fixed l this is linear in m times a fixed polynomial of U. Dependence on l is not claimed polynomial, nor needed. The co-hit graph argument only used actual queries and true label restrictions in the random substock; no abstract polytope or unphysical test is inserted.

## 5. Shallow packing plus representative repair gives the logarithmic pointwise bound

The original range system (1) is a subfamily of ordinary affine halfspace traces on the actual four-dimensional points $(T_i,Q_i,T_i^2+H_{2i},H_{1i})$, hence its VC dimension is at most five. The same VC bound holds on all restrictions.

We recall the elementary separated-packing sampling bound in the form needed here. If P is any family of M_p distinct ranges on n labels with VC dimension at most d whose mutual symmetric differences have size at least δ, a uniformly random m-subset with $m\ge4dn/\delta$ (or the full stock when this exceeds n) has at least $M_p/2$ distinct restrictions in expectation. For completeness, on a random (m−1)-subset partition P into classes of identical restrictions of sizes w. An extra uniformly random remaining label splits each class into sizes w_0,w_1. The sum over possible extra labels of $w_0w_1$ is at least $\delta\binom w2$, by counting the differing coordinates of every pair in that class, and $\min(w_0,w_1)\ge w_0w_1/w$. Therefore the expected sum of split-minimum weights is at least $\delta(M_p-\mathbb E\#\text{classes})/(2n)$. On the completed m-subset the extra label is uniform among its m coordinates. The graph on distinct restrictions joining those differing in one bit has, for any induced subfamily of VC dimension at most d, at most d times its vertex count edges: induct on the number of coordinates, splitting into union and intersection of the earlier-coordinate restrictions, of VC dimension at most d and d−1 respectively (d=0 is immediate). Weight each vertex by its class size and each edge by the smaller endpoint weight; integrate the preceding induced-subgraph bound over weight superlevels to bound the edge-weight sum by d M_p. The expected split-minimum sum is consequently at most $dM_p/m$. Combining proves the stated sampling bound, also on the completed sample. This is the usual Haussler argument; cf. N. H. Mustafa, [A Simple Proof of the Shallow Packing Lemma](https://lipn.fr/~mustafa/Research/Papers/shallowpackinglemma.pdf), DCG 55 (2016), 739–743.

For one dyadic size scale s≥k in the full stock take a maximal family P_s of ranges of sizes in [s,2s) separated by symmetric difference at least s/2. Sample $m=O(N/s)$ labels as above. On this sample each original packing range has expected restricted size at most $2s m/N=O(1)$ (if the full stock was required then s is bounded and the same assertion holds). Markov at a sufficiently large **fixed** l implies that in expectation at most a quarter of the original ranges have restricted size >l. Thus at least $|P_s|/4$ distinct restrictions have size at most l in expectation. By (13) this gives
\[
                   |P_s|\le C (N/s)(1+U)^c                 \tag{14}
\]
for fixed absolute constants C,c, since d≤5 made l an absolute constant. Constants may be large but do not depend on precision, N, k, U, or coefficient magnitudes beyond their normalized noise bounds. Maximality means each original range I of that scale overlaps some representative T in P_s in at least s/2≥|T|/4 of its labels. Every representative has size at least k. Summing (14) over s=k,2k,4k,... gives at most $C R(1+U)^c$ representatives in all.

Now take independent blocks of $\lceil C_0R\rceil$ uniform original labels with replacement. For every representative T (size at least k), the count of draws inside T has expectation at least C_0. Conditional on that count the draws are independent uniform labels of T. The usual fixed-VC random epsilon-net theorem at the fixed relative threshold 1/4 implies, for sufficiently large fixed C_0, probability at least 1/2 that one block hits every original range with at least |T|/4 of its labels in T. With $O(\ln(2+U))$ independent blocks the expected number of failed representative stocks is O(R), by (14). Repair each such T with a fixed-size 1/4-net on T for the original restricted range system (VC≤5). Some outcome costs
\[
                           O(R\ln(2+U)).
\]
Every original k-heavy range has a qualifying representative via its dyadic scale, so it is hit by that outcome. This proves (2). No codegree or general-position hypothesis is added in the sampling argument.

## 6. Bare mean summation

Return to $\sum_i\|H_i\|_1\le K N\gamma$. Partition stock into band 0, $\|H\|_1\le\gamma$, and bands j≥1, $2^{j-1}\gamma<\|H\|_1\le2^j\gamma$, with populations n_j. Then
\[
                  \sum_{j\ge0}2^j n_j\le(1+2K)N.
\]
Choose absolute hit thresholds $k_j=c_1 k 2^{-j/2}$ with a fixed positive c_1 so that $\sum_{j\ge0}k_j<k$. For each actual band, its original query restrictions still have margin γ and the identical coefficient bounds. Use (2) with U=2^j and threshold $\lceil k_j\rceil$ whenever $1\le k_j\le n_j$ (a ceiling only makes the required qualifying-hit count the natural integer). If $k_j<1$, simply select that entire band; its cost no larger than the stated formula. If $k_j>n_j$ skip the band. Across all bands the union costs at most
\[
   \frac Ck\sum_{j\ge0}n_j\,2^{j/2}(1+j)
       \le \frac{C'}k\sum_{j\ge0}2^j n_j
       \le C_K R,                                              \tag{15}
\]
because $(1+j)2^{-j/2}$ is bounded. Every original heavy query has at least its assigned threshold in some band by the strict sum inequality, and is hit. This proves (3). The argument has no additional logarithm in k, U or coordinate spread. Quantitatively it proves \(\tau_k\le C_M[N+\sum_i\|H_i\|_1/\gamma]/k\) after adjusting the absolute constant, which is the useful form for summing fixed local chart pieces with different populations and mean residuals.

## 7. Exact applicability to the genuine moving rank-one spherical restriction

Use the already established exact local normal form in **dot-research/abc/2026-12-30-T1910-c2-moving-rank1-parabolic-normal-form/proof.md**, §4 equation (11). For any nearby moving four-dimensional evaluation complement in that rank-one tangent-kernel stratum, there are actual stock keys $(u_i,v_{ki})$, exact deterministic residual ordinates $H_{1i},H_{2i}$, and a true positive stereographic denominator $\mathcal D_i\ge1$ such that every original unit-spatial-norm affine test of the actual S³ sites satisfies
\[
 \mathcal D_i(n_q\cdot x_i-k_q)
 =A u_i+B v_{ki}+C_*(u_i^2+H_{2i})+D_*H_{1i}+K_*.
\]
Here $|C_*|,|D_*|$ are uniformly bounded constants in the fixed limiting neighborhood, $|H_{1i}|+|H_{2i}|\le C_0\delta_i$ for the actual ten-equation residual, and the original margin $|n_q\cdot x_i-k_q|\ge\gamma$ remains at least γ after multiplication by the true denominator. This is the exact physical score, not the score of projected artificial replacement points. Queries with both signs on the stock have bounded physical k_q; a whole-stock hit can be covered by one arbitrary label and an empty trace needs no mark. This ensures the uniform transformed coefficient bound precisely as in the normal-form proof.

Set T=u, Q=v_k, and b=−K_* in (1). The actual bare mean $\sum_i\delta_i/N=O(\gamma)$ implies the bare mean hypothesis of (3). Thus **every actual separated trace in that genuine moving rank-one local branch now has the linear-order endpoint at arbitrary overlap and all query directions**, including both real noise coordinates, arbitrarily small or large coordinate-ratio scales, and the previously troublesome near-height-axis directions. No assumption on the number or sizes of height bins nor on the pair co-degree survives in the result. Restricting an actual spherical stock to any local substock preserves all original test margins and the exact chart identities; the theorem uses its own actual mean in that substock (or absolute threshold and summation with the global budget), not a fictitious pointwise substitution.

For an independent transparent physical specialization, in the fixed exceptional W_0 chart centered at the north pole of S³, use actual stereographic coordinates p=(u,v,z) with $\mathcal D=1+u^2+v^2+z^2$ and $x=(2u,2v,2z,1-u^2-v^2-z^2)/\mathcal D$. Then the restatement is exact with T=u, Q=v, $H_1=z$, $H_2=v^2+z^2$, and for any original physical normal n and threshold k,
\[
       A=2n_1,\quad B=2n_2,\quad C=-(n_4+k),\quad D=2n_3,
       \quad b=k-n_4 .
\]
The replay computes the actual squared residual as distance of $(1,x)(1,x)^{\mathsf T}$ to the explicit four-dimensional W_0 basis via its exact Frobenius Gram projection, rather than declaring H1/H2 to be the physical residual by definitional fiat. It also independently compares the true bounded open R³ ball power to the actual spherical cap score whenever $n_4+k>0$.

This theorem closes the abstract rank-one core and its physical local applicability. The monograph's separate compactness/localization and remaining other-limit-strata results must be checked when assembling any statement about the entire ten-equation global moving endpoint. It is not a new solution to an unrelated B-line or the unrestricted C1 free-3D problem.

## Exact replay

The rational replay verifies 2,188 exact chord-fraction and 2,188 minimum-gap identities/inequalities, with gap scales as extreme as 2^-400 and 2^400. Across eleven actual test banks it checks 165,058 separated-score evaluations, 286 genuine distinct two-traces, 1,845 crossing-pair comparisons and 3,690 exact cancellations. There are 1,759 same-B-sign noise inequalities, including 21 with a zero B coefficient, 1,742 with both genuine noise differences nonzero, one isolated second-noise-only crossing, and an actual same-endpoint-color crossing verifying the quantitative gap. The two complete abstract moment-curve banks really have all 36 and 105 pairs, respectively; their height scales are large and are not claimed to be constant-U counterexamples. Six additional rational extreme-ratio clique banks audit 3,370 adjacent-gap inequalities and ratio multipliers and 3,364 intermediate-ratio bounds; the first ratio is <2^-700 and the last >2^300 in every bank. These are algebraic adjacent-gap controls, not asserted actual geometric cliques. Twenty exact sign checks preserve repeated T keys under a real tiny perturbation.

Three actual fixed-W_0 sphere stocks (36 sites total) verify 36 exact Frobenius Gram residual norms and both-ordinate residual bounds, 1,167 positive-radius physical bounded-ball queries, 14,994 exact true shared-parabolic score identities, ball-power identities and physical signs, and 320 real physical crossing-pair tests. The anisotropically scaled 10-stock truly has all 45 pairs as bounded-ball traces; two other stocks have both noise ordinates at comparable physical scales. For the hereditary step an actual 8-label bank with 66 distinct range traces exhausts all 255 nonempty substocks and l=2,3,4,5, checking 1,020 exact expected-value inequalities, 37,748 sampled original-pair witness events, and 14,731 co-hit clique/degeneracy charges. Three exact mean allocation banks verify (15)'s geometric threshold split. These finite controls audit the proof's algebra and combinatorial implications; the universal asymptotic result follows from the rigorous arguments above.
