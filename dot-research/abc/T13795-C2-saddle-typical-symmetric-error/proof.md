# 268. Constant-proportion symmetric-error obstruction for typical digital band queries on the natural saddle stock

This packet substantially strengthens the single all-zero-query and no-false-positive obstructions of 263/267. It applies to arbitrary signed-band query pairs and every sufficiently deep level on the same non-Cartesian reverse-bit saddle stock. For a uniformly chosen query, with probability tending to one, *every* actual ordinary ball on that stock differs from the prescribed true shell trace by a constant fraction of its natural hit-count scale. The proof uses explicit local moment obstructions in agreeing bit blocks and disjoint filler words, not an average inferred from numerical fits. It remains a specific geometric architecture obstruction; it is not a statement about arbitrary physical re-embeddings or other stocks, and does not rule out the free C1/C2 goals.

## 1. Setting and quantitative statement

Take base b=8. For every n-bit word w let

    X_w=sum_i w_i b^-i,   Y_w=sum_i w_i b^-(n+1-i),
    p_w=(X_w,Y_w,X_wY_w) in R³.

Thus there are N=2^n distinct digital labels, not a Cartesian product of two independent n-bit address sets. At any level 2<=L<=n put G=n-L+1>=1. For a left-reading query word x and right-reading query word y, write z=rev(y) in the left-reading orientation. Its signed band trace T consists of w whose left first mismatch with x has index i, whose right first mismatch with y has index j, with i+j=L, and whose mismatched data bits agree. Equivalently the first discrepancy of w vs x is at position i, the last of w vs z at position i+G, and the two mismatched bits agree. The actual positive annular product shell/slab on the saddle gives exactly this digital trace, by 249/254. We compare T to the trace of a *single actual ordinary ball* on the same stock.

Partition the possible split indices 1,...,L-1 into the M=floor((L-1)/5) full consecutive blocks of five indices, ignoring the last fewer than five. Call a block i=a,...,a+4 good if the five bits x_i and the five bits z_(i+G) are *all one common bit*. Let s be the number of good blocks. Then for the identity saddle stock, every actual ordinary Euclidean ball B, open or closed, satisfies

    | (B∩P) symmetric-difference T |
       >= (s/2) · 2^max(n-L-4,0)
       >= (s/32) · 2^(n-L),                                    (1)

for every n>=L>=6. The ball may be chosen arbitrarily as a function of the query and stock, with arbitrary real center, radius and precision. The formula is valid also for a query with no good blocks (trivial zero lower).

The same theorem holds after any one fixed invertible affine transformation of the whole base-eight saddle stock, for all L sufficiently large depending on the transformation, uniformly over n>=L and all queries. The displayed constants and blocks are unchanged; only the minimum allowed L in this fixed-affine statement may increase.

For a uniform level query (independent fair left and right prefixes of length L), s has the binomial law Bin(M,1/512). In particular

    mean_q min_B | (B∩P) symmetric-difference T(q) |
          >= (M/16384) · 2^(n-L),                              (2)

and with probability at least 1-exp(-M/4096) over that uniform query, every ball has error at least

    (M/32768) · 2^(n-L).                                       (3)

Thus as L→infinity almost every query requires error Omega(L 2^(n-L)), a fixed positive fraction of the maximum trace size (L-1)2^(n-L); the mean trace size is exactly (L-1)2^(n-L)/2. In particular this excludes vanishing relative symmetric-error realization of the typical query on this *raw stock* (or any fixed affine image), not merely an exact all-level table.

## 2. Hybrid baselines and true target/excluded labels inside a good block

Fix a good block of split indices a,...,a+4, with common query bit c∈{0,1}, and put i0=a+2. Its five left positions are [a,a+4] and the corresponding right positions are [a+G,a+G+4]. These positions exist inside the n-bit word because 1<=a and a+4<=L-1 and hence a+G+4<=n. If the two intervals overlap, their common bits x,z agree by the goodness condition.

Choose an arbitrary hybrid baseline word w* which matches x at every position <=a+4 and z at every position >=a+G. This is compatible on the overlap. Any unconstrained middle interval [a+5,a+G-1] may be filled arbitrarily. Its length is max(G-5,0)=max(n-L-4,0). Consequently there are exactly

    F=2^max(n-L-4,0)                                              (4)

possible baselines for this block, distinct by their middle fillers. Both five-position windows of each baseline have the fixed bit c.

For each baseline and each i in a,...,a+4, let its target label be the word obtained by flipping the two bits at positions i and i+G in w*. Before i it matches x and after i+G it matches z, and the two new mismatch bits equal 1-c. Thus its left first and last mismatches are exactly i and i+G, its mismatch sum is L, and it is a true target member of T. At a fixed level, different i determine disjoint target layers.

We also need specific *undesired* words. In relative positions r=k-i0, define the following local modifications (all flips within the same two windows):

    A: flips at 0,G (target),
    B: flips at -1,G-1 (target),
    F0: flips at -2,G-2 (target).
    C: singleton flip at 0 (excluded),
    C': singleton flip at -1 (excluded),
    Z0: flips at 0,G+1 (excluded).

Include their partners under the local reflection r→G-r, which exchanges the two five-position windows. The reflected target pairs have start 0,+1,+2 respectively and are also in the chosen block. The reflected C and C' are singleton flips at G,G+1, and the reflected Z0 has flips at -1,G; all within the windows.

Here is why every designated excluded label really lies outside the true digital T, even when the two windows overlap and regardless of the arbitrary middle filler.

* A singleton in the left window has its first left discrepancy exactly at the flipped position i. Any hit in T with that first discrepancy must have its last discrepancy at i+G. But the latter position in the right window matches z and is unflipped, so membership is impossible. A singleton in the right window similarly has last discrepancy at k, would require first discrepancy at k-G, but that position in the left window matches x and is unflipped. G>=1 ensures the two positions are distinct.
* The excluded pair at 0,G+1 has exact first and last discrepancies there, since all earlier left bits and later right bits agree with the respective queries. Its sum is L-1 rather than L. Its reflection at -1,G has the same sum L-1. Thus neither is in T. No sign assumption about a missing discrepancy elsewhere is needed.

All these are actual words of the stock. We have not introduced nonexistent cross probes from a full Cartesian sample. The middle filler is never modified.

## 3. Local affine geometry at an arbitrary baseline and arbitrary gap

Let X*,Y* be the two address coordinates of the baseline w*. Flipping a bit c contributes σ=1-2c times its digit weight, where σ=+1 or -1 is the same throughout the two windows. Put

    alpha=b^-i0,   beta=b^-(L-i0),   alpha beta=b^-L.

On the finite labels under consideration use normalized latent changes

    U=(X-X*)/(σ alpha),   V=(Y-Y*)/(σ beta),   W=UV.

A flip at relative position r contributes b^-r to U and b^(r-G) to V. Thus the local reflection r→G-r swaps U and V and leaves W fixed. The baseline saddle position and the actual physical positions are related by the exact affine formula

    X=X*+σ alpha U,
    Y=Y*+σ beta V,
    XY=X*Y*+σ Y* alpha U+σ X* beta V+alpha beta W.             (5)

In particular this is a translation followed by an invertible shear/sign map and a positive diagonal scale. The shear before scaling is

    M_* = [[σ,0,0],[0,σ,0],[σ Y*,σ X*,1]].

Since X*,Y* are addresses in [0,1/(b-1)] independently of fillers and n, this map and its inverse are uniformly bounded. Composing any one fixed invertible affine transform of the entire saddle gives an unscaled positive-definite squared form Q_* = M_*^T Q M_* whose eigenvalues have uniform upper and positive lower bounds depending only on the fixed transform. For the identity transform its entries satisfy

    Q11=1+(Y*)², Q22=1+(X*)²,
    Q13=σ Y*, Q23=σ X*, Q33=1.

Suppose for contradiction a real ball agrees with all the desired/excluded local labels just listed. Strictify its finite stock signs (shrink an open ball or expand a closed ball slightly). Write its power in (U,V,W); average the power value with its local-reflection counterpart. The respective labels are both target or both excluded and assumed correct, so every averaged sign remains strict. This averaging is only on the local paired word list and does not assume global query or stock symmetry. Its symmetric quadratic form has the same structure as in 267, and after absorbing linear multiples of W yields separation by an affine linear form in

    S=U+V,   W=UV,   Qsym=S²+γ S W+η W²,

where, with a0=(Q11 alpha²+Q22 beta²)/2,

    γ=(Q13 alpha² beta+Q23 alpha beta²)/a0,
    η=Q33 alpha² beta²/a0.

For a fixed affine transform the uniform bounds on Q_* imply

    |γ|=O(min(alpha,beta)),   η=O(min(alpha,beta)²).

As min(alpha,beta)<=b^(-L/2), both corrections vanish uniformly in n,i0,block,query and filler as L grows. For the raw base-eight saddle specifically,

    |γ| <= (4/7)min(alpha,beta) <= 4/(7·512) at L>=6,
    0<η <=2 min(alpha,beta)² <=2/8^6 at L>=6.

For the first estimate use |Q13|,|Q23|<=1/7 and a0≥(alpha²+beta²)/2; if alpha>=beta the numerator is at most 2 alpha² beta/7, and interchange the axes otherwise. The η estimate is immediate from Q33=1 and the same denominator.

## 4. Uniform moment bracket for every middle gap

Write v=b^-G=8^-G in (0,1/8]; this scalar is the first-to-last bit gap ratio, not the feature W. The normalized local words of section 2 give the following exact symmetric feature coordinates:

    Desired A:
        S_A=2(1+v),       W_*=(1+v)².
    Desired B:
        S_B=(1+v)(b+b^-1), W=W_*.
    Desired F0:
        S_F=(1+v)(b²+b^-2), W=W_*.

    Excluded C:
        S_0=1+v,          W_0=v.
    Excluded C':
        S'_0=b+v/b,       W_0=v.
    Excluded Z0:
        S_2=(b+1)(1+v/b), W_2=b+2v+v²/b.

For example the desired pair at relative positions r,r+G has U=(1+v)b^-r,V=(1+v)b^r and constant W_*, while Z0 has U=1+v/b,V=v+b. These identities are exact for every G, including G=1 where the local certificate reduces to 267.

Set

    λ=(W_*-W_0)/(W_2-W_0)=(1+v+v²)/(8+v+v²/8),
    t0=1/16.

Use an excluded mixture E with weights (1-λ)(1-t0),(1-λ)t0,λ on C,C',Z0. Its mean W is exactly W_*. Write its mean S as S_A+u. The baseline t0=0 mixture lies slightly below S_A:

    S_A - [(1-λ)S_0+λ S_2]
       = 7v(1/8-v)/(8+v+v²/8) ∈ [0,7/2048].

Thus

    u=t0(1-λ)(S'_0-S_0) - 7v(1/8-v)/(8+v+v²/8).

Uniformly over 0<=v<=1/8, simple rational bounds give

    3/25<λ<3/20,
    S'_0-S_0=7-(7/8)v ∈ [441/64,7],
    1/3<u<1/2.

For example the lower bound on u uses
(17/20)(441/64)/16-7/2048>1/3, and the upper uses (22/25)7/16<1/2.

Define the normalized excluded moments

    D0=E[S²]-S_A²,
    C_SW=E[S W]-(S_A+u) W_*,
    C_WW=E[W²]-W_*².

We have the following uniform bounds:

    8<D0<14,   |C_SW|<30,   0<=C_WW<11.

For the first, use S_2>=9, S'_0>=8, S_0>=1, S_A<=9/4 and the displayed λ bounds in the excluded weighted second moment to obtain a lower bound
(3/25)9²+(17/20)(1/16)8²+(17/20)(15/16)−(9/4)²>8.
For the upper use S_2<=585/64, S'_0<=513/64, S_0<=9/8 and S_A>=2 to get
(3/20)(585/64)²+(22/25)(1/16)(513/64)²+(22/25)(15/16)(9/8)²−4<14.
The covariance bound uses E[S]=S_A+u<11/4, W_2<=4225/512 and W_*<=81/64, hence
|C_SW|< (11/4)(4225/512+81/64)<30.
The nonnegative variance bound C_WW<=E[W²] is less than
(3/20)(4225/512)²+1/64<11.

Consider the two convex blends of desired A with B and of A with F0, each with mean S=S_A+u. Both have mean W=W_*; the first is possible since u<S_B-S_A, the second since S_F>S_B. Their q coordinates bracket the excluded mean exactly when

    (S_A+S_B)u < D0+γ C_SW+η C_WW < (S_A+S_F)u.             (6)

This is the same elementary second-moment chord identity as in 263/267: along desired blends W is constant, so compare S² and subtract the identical linear-in-S correction and fixed W².

The lower threshold in (6) is less than 6, because S_A<=9/4,S_B<=585/64,u<1/2. The upper threshold exceeds 22, because S_A>=2,S_F>=64,u>1/3. In the raw saddle at L>=6 the corrections from section 3 have absolute sum less than (4/(7·512))30+(2/8^6)11<1/10. Thus the middle quantity is strictly between 7.9 and 14.1, proving (6) uniformly including G arbitrarily large. For any fixed affine transformation the uniform corrections tend to zero with L, giving the same conclusion eventually.

An appropriate convex blend between the two desired chords therefore has exactly the same means (S,W,Qsym) as the excluded mixture E. The claimed strict separating linear expression in these features cannot exist. This contradicts the assumption that the ball correctly classified all the local desired and excluded words for this one baseline.

This is an actual moment obstruction for a finite list of real saddle sample sites. It works with arbitrary spherical center/radius and does not assume the sphere is nearly tangent or has some chosen analytic query map. The baseline shift, sign, unequal left/right coordinate scales, and large bit gap were all accounted for in (5).

## 5. Counting distinct errors over blocks and fillers

For every good block and each one of its F baselines, at least one wrong incidence occurs among the local labels just considered: if any designated desired label or its partner is missed we have a false negative, while if all are present, the moment obstruction forces at least one designated excluded label or its partner to be included, a false positive. This statement is valid even if the ball already has many errors at other sites.

Within a fixed block, labels used for different baseline fillers are disjoint: the filler bits lie between both complete windows and are never flipped by any local modification. Thus each filler forces a distinct error label within that block.

A label might occur in lists from two different good blocks, and we must not count it without limit. For any participating label in a block, either its left first-mismatch position with x belongs to that block, or its right-implied split index L-j(w) belongs to that block, where j is its right first mismatch if one exists. This is exact: for target and gap-pair modifications both actual first/last mismatches lie in their designated windows; for a singleton in the left window its first left discrepancy lies there; for a singleton in the right window its last discrepancy lies there. The other mismatch, if any, need not lie in the same block for singletons, but that is unnecessary. There is at most one value of each these two indices for a word. The split blocks are disjoint, so any participating label can occur in at most two blocks. Combined with disjoint fillers within each block, an error label has multiplicity at most two in the count over all block/filler lists.

Therefore at least sF/2 distinct labels are erroneous. Since F=2^max(n-L-4,0)>=2^(n-L)/16, inequality (1) follows. There is no use of independence among the geometric error choices.

## 6. Uniform query averaging and concentration

At level L the uniform query grid uses independent fair bits in the two prefixes of length L. The left bits x_i for i=1,...,L-1 are all independently fair. The right-position bits z_(i+G) for these i correspond to the first L-1 bits of y in reversed position order, are independently fair and independent of the x bits. In each full block of five split indices, goodness requires its ten bits all be zero or all be one. Its probability is exactly 2/2^10=1/512, and disjoint split blocks use disjoint bits on both query sides. Hence s is Bin(M,1/512).

Taking the expectation of (1) gives (2). The binomial lower-tail Chernoff inequality

    Pr[s < M/1024] <= exp(-M/4096)

then gives (3) pointwise for every possible choice of actual ball conditional on the random query. This does not require the ball-selection rule to be random, measurable, or independent of the query; (1) is a deterministic statement for all balls simultaneously.

The true range size is the number of eligible splits times 2^(n-L), because fixing the two mismatch prefixes of total L fixes L distinct bits, and split trace portions are disjoint. For every split the two query bits agree with probability 1/2. Thus the mean size is (L-1)2^(n-L)/2 and the maximum is (L-1)2^(n-L). For large L, M is of order L, so (3) indeed gives a constant relative symmetric-error lower for almost every query, uniform over n>=L. The constant is small but does not shrink as L or n grows.

## 7. Relation to prior results and scope limits

This theorem avoids the absence of arbitrary Cartesian cross points on the digital sample. All used words are actual non-Cartesian labels, with middle fillers handled exactly. In contrast to the exact single all-zero trace obstruction (263) and the no-false-positive bound (267), it allows arbitrary false positives and false negatives and gives a typical-query quantitative lower. In contrast to the abstract multi-level sign-rank obstructions (260,261,266), it works at one level, even the critical L=n, but only on the specified saddle geometry or its fixed affine images. Its natural error scale is the entire usual trace size, not just one mismatch layer.

The result does not hold by this proof for arbitrary nonlinear physical re-embeddings or n-dependent unbounded affine distortions; the latter may violate the uniform small γ,η argument. It is not a universal lower bound on approximation of arbitrary ball or shell families. It neither resolves the critical re-embedding conjecture of 262 nor negates a different all-window construction for free ordinary balls. The query average here is over the full labelled grid of prefixes, not an arbitrary chosen subfamily tailored to avoid good blocks.

Native verification checks the exact v-dependent bracket, actual binary trace membership of every listed modification and its partner, and physical paraboloid-lift moment intersection at true hybrid baselines and fillers. Independent finite block/filler enumeration verifies the multiplicity-at-most-two counting argument. The analytical binomial tail and uniform bracket estimates, not simulated distributions, establish the asymptotic theorem.
