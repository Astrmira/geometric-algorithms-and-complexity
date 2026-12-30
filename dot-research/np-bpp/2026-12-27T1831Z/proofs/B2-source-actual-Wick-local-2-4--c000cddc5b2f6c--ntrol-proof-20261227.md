# True local fermionic signs to signed 2/4-hypermatching variance: augmented code domination, free-completion equations, and an all-balanced positive-temperature control

2026-12-27. Extends direct signed Walsh/Pfaffian variance beyond ordinary pair partitions, preserving actual local Pfaffian signs at source root degree≤5. Combines C3's exact nilpotent cumulant/hypermatching expansion and cavity bounds, C7's true soft Ising-ring Wick completion, and signed GF2 domination with weighted information-base packing. Gives a genuine uniform-witness positive-temperature variance certificate on a growing connected proper source in which **every** actual variable has balanced degree five after the explicit completion, and the contracted core has actual degree-five mixed signs/local fermionic pairings. It is an easy analytical YES carrier; its t=1/2 temperature is not asserted sufficient for arbitrary fixed-gap discrimination. No generic favorable contraction, variance, or NP inclusion. Mathematical proof only.

## 1. Exact twisted local Pfaffian sum becomes labeled signed pair/quartet hypermatching

Take the actual core row-pair graph and a legal alternating crossing completion B of the C3 actual topology. Its binary code C=im B in actual pair-edge coordinates, rank r. Each original root has at most5 actual ports in distinct proper core rows. Actual pair weights w_e are the signed real weights of the true witness-law pair expansion (ordinary uniform source, or exact soft Wick port contraction). The prior estimator Fourier coefficients are the actual local-sign matching partition with edge signs twisted by any ell∈C. Local same-root pairing signs need not all be positive when d≥4; we preserve them exactly.

Use physical row nilpotent indeterminates X_j over Q, commuting with X_j²=0. For one root v, its true even-star polynomial in these indeterminates under a twist ell is

  P_v = 1 + Σ_(actual pairs e at v) z_e X_(r_e) X_(s_e)
          + Σ_(actual four distinct ports S of v) Pf(A_{v,S}) Π_(j in S) X_j,

where z_e=w_e (-1)^ell_e and the local skew A has its prescribed local port order. Every genuine local pairing contribution uses distinct actual row endpoints; size≤5 means only even 0,2,4 occur. Combining roots by product and summing coefficients of square-free row monomials enforces actual row disjointness across the complete local pair choices. Equivalently this gives exactly the signed matching local partition H(ell).

C3's nilpotent cumulant identity can be derived here directly: in this root's at most five variables, (P_v−1)^3=0 by degree≥6. Hence log P_v=(P_v−1)−(P_v−1)^2/2. Its degree-2 coefficients remain z_e. On four ordered ports i1<i2<i3<i4, the Pfaffian part is

  z_12 z_34 − z_13 z_24 + z_14 z_23,

while half the square of the pair sum contributes exactly the three disjoint pair products with signs +++; thus the quartic log coefficient is precisely −2 z_13 z_24, the two crossing pairs. There are no higher terms. Consequently the product over roots is the exponential of the sum of these local logs; expanding its powers, factorials cancel the order of disjoint chosen monomials, and overlaps vanish by nilpotency. Summing square-free coefficients gives an **ordinary signed hypermatching partition** on actual physical row vertices:

- for each actual pair edge e, one labeled size2 support with untwisted activity w_e, twist sign (-1)^ell_e;
- for each actual root's ordered four-port subset, one labeled size4 support with untwisted activity −2 w_13 w_24 and twist sign (-1)^(ell_13+ell_24).

Retain actual labels even if supports coincide; two parallel same-support hyperedges cannot coexist due vertex disjointness but can have different twist characters, so do not merge them indiscriminately. Zero activities can be discarded, including pair edges and any associated zero product; equivalently use the original actual pair graph with zero edges deleted and its corresponding valid correction. This exact identity holds for every twist, not only baseline partition. It accounts for true local crossing signs rather than wrongly treating raw degree5 as ordinary monomer-dimer.

Define for each nonzero hyperedge label h its actual incidence-coordinate vector v_h in the original pair-edge space: e_e for a pair, e_13+e_24 for a quartet. Its twist bit is L_h(ell)=v_h·ell over GF2. Thus the **augmented code** C'=L(C) on these actual hyperedge labels is a linear code of rank r, since all original nonzero pair singletons remain coordinates (L injective on C). Its generator columns g'_h=v_h^T applied to a chosen generator (sum of the two pair-column vectors for a quartet). Denote untwisted signed activities w_h; the prior true estimator Parseval identity is now precisely

  V = Σ_(k∈C') [H_hyper(w_h (-1)^k_h)/H_hyper(w_h)]²,

where H_hyper is the above genuine signed hypermatching. No assumption of unsigned pairing signs.

## 2. Uniform complex hyperedge box, real deletion derivatives and signed twist decay

The exact C3 cavity theorem for vertex-deletion hypermatchings admits the following real-box application, spelled out to ensure weights of pair and quartet labels are truly independent for the analytic bound, even though actual twist paths couple them.

Set s_h=|w_h|. Actual neighbors v,r share some hyperedge support. Choose rational messages 0<a_(v|r)≤1 satisfying

  a_(v|r)+Σ_(h:v∈h,r∉h) s_h Π_(y∈h−v) a_(y|v)^(-1)≤1,

and full strict bound at each v

  β_v=Σ_(h:v∈h) s_h Π_(y∈h−v) a_(y|v)^(-1)<1.

Labels retained in sums. These bounds are verified actual inequalities, no zero-free guess. For arbitrary complex z_h with |z_h|≤s_h, the induced vertex-subset hypermatching recursion is H_U=H_(U−v)+Σ_(h⊆U,v∈h) z_h H_(U−h). Telescoping H_(U−h)/H_(U−v) across its other vertices uses strictly smaller subset ratios whose neighbor v is absent. Induction gives all H_U nonzero, each |R_U(v)−1|≤β_v, and missing-neighbor conditioned ratio bounds a_(v|r) as above. This is C3's proof on the full polydisk (absolute activity bounds), not only its scalar u specialization. On real box activities every ratio consequently positive and in [a0,b0] for rational

  a0=min_v(1−β_v)>0,       b0=max_v(1+β_v).

Every H_U positive. Differentiating by an individual actual hyperedge activity z_h gives H_(U−h), since disjoint families selecting that specific label correspond exactly to arbitrary families on the remaining actual vertices. Telescoping |h| successive vertex ratios yields

  b0^(−|h|) ≤ ∂_(z_h) log H ≤ a0^(−|h|).

This valid real positive log derivative exists across the entire signed box, including all actual twists. No assumption that the activities of actual pair/quartet labels can be varied independently as physical source variables: independent interpolation is only an analytic path inside a proven hypermatching zero-free box, and endpoints remain their actual coupled values.

For k∈C', linearly move each selected activity w_h to −w_h simultaneously. The exact signed twist log ratio satisfies

  log[H(w (-1)^k)/H(w)]
    ≤ −Σ_(w_h>0) c_h^+ k_h + Σ_(w_h<0) c_h^- k_h,

  c_h^+=2s_h/b0^|h|,    c_h^-=2s_h/a0^|h|.

This incorporates both pair and quartet derivatives with their correct support size. All coefficients actual rational. There is no absolute partition sign ratio factor.

For each negative label h, choose a verified bank of representations g'_h=Σ_(j∈R) g'_j of its augmented code column in positive columns. Each representation implies the pointwise ordinary bit inequality k_h≤Σ_(j∈R) k_j for **every actual augmented codeword**, because it is an XOR relation. Allow actual rational convex splitting θ among that finite bank, sum θ=1 per negative. Define residual positive capacities b_j=c_j^+−Σ_negative c_h^- Σ_(R contains j)θ_(h,R), require nonnegative. Negative coordinates b=0. This gives true uniform signed decay H_tw/H≤exp(−Σ b_j k_j).

Now choose fractional information-base packing on the actual augmented code generator exactly as in earlier C7 proof: bases use positive coordinates with rank r, multipliers γ_J such that sum involving j≤b_j, total T. Hölder with each basis projection bijective yields

  V ≤ (1+exp(−2T))^r.

Joint allocation plus packing can be solved by the rational LP on supplied finite representation banks and actual min-weight information-basis greedy separation; or use explicit verified allocation/packing certificates. This is the direct signed variance theorem with all local fermionic signs preserved through the true pair/quartet contraction. Any target-independent verified large T yields a genuine bounded-relative-variance sampling algorithm. No universal favorable cavity (raw maxocc5 at t=0 may fail), signed allocation, or packing.

## 3. Acquisition of representations before fixing free crossing completion

There is an algebraic structural option beyond choosing representations after B has been fixed. For a candidate negative label h and proposed actual positive-label set R, the augmented coordinate relation on all possible twists ell∈im B is equivalent to

  B (v_h + Σ_(j∈R) v_j)=0.

Indeed the bracket's dot product with every column of B vanishes iff this equation (B symmetric). The vectors v_h are actual pair units or actual crossed-pair sums for the quartet labels, independent of the free completion. With fixed global/local orders, entries for pair edges sharing a physical row are the actual free linear variables of C3. Thus any collection of such proposed signed domination relations gives ordinary linear GF2 equations in those free entries. Fixed disjoint-pair prescribed crossing entries are not relaxed.

One may mechanically filter actual small representation banks by feasibility of these linear systems, keep a compatible bank, solve its combined completion equations, and then verify final actual column relations, capacities and information-base packing. A relation can be chosen with empty R if it is structurally radical. Such acquisition is exact for the tested bank, no generic compatibility/low-rank guarantee. Enumerating all small R of measured size is a bounded search; choosing an optimal joint combinatorial bank is not claimed polynomial. The verified final completion still gives identical true H at every actual physical row-matching principle; only its augmented twist code/variance changes.

An elementary local natural bank: if the two crossing pair activities of a negative quartet are both positive, its augmented column is exactly their XOR, so the representation by those same two positive actual pair labels is automatic for every completion. At root degree≤5 each pair e can be one crossing pair of at most two ordered four-port subsets (other endpoints one inside its interval, one outside; among at most three other ports maximum product2). Thus for all-positive pair signs and small enough pair activities under cavity, local negative quartet costs can be paid directly by positive pair capacities. If each |w_e|≤w_max, every such negative quartet magnitude=2|w_e w_f|, and allocating its full bound to each of its two crossed pairs charges a given positive e at most 8 |w_e| w_max/a0^4. Its own budget is 2|w_e|/b0². Sufficient positive residual condition w_max<a0^4/(4 b0²), with the actual tighter per-edge sum possible. This handles local fermionic sign cancellations rather than calling a raw degree5 partition ordinary positive matching. Mixed-sign pairs may need different actual representations.

## 4. Explicit all-variable balanced exact5 soft control with active negative quartets

We construct a verified actual family using the previous connected maxocc5 main-star geometry, then the true uniform-witness balanced completion and soft Wick contraction. It is easy SAT; its favorable temperature is t=1/2, not a generic fixed-gap low temperature.

Core graph: r even groups, L modules per group, t_m=rL. Each module has the five main rows A1,N1,N2,A2,S and two companion rows B1,B2 as in the prior main-star proof. Main root a now has signs MINUS at A1,A2,S and PLUS at N1,N2 (still exactly5, 2+/3−). Companion b_i positive between A_i and B_i, and between modules a positive connector root from B2 of previous to B1 of next (its sign could instead be mixed; coordinate zero). Fill each remaining row slot with a fresh positive leaf as before. Actual proper width3 connected, m=7t_m,n=14t_m+1 and all roots degree≤5, main root exact5, leaves 10t_m+2 of degree1. Every row has at least one private leaf true when that leaf is set1, hence source YES (no hidden difficulty). Global core row order is contiguous first blocks B1,A1,N1,N2,A2,B2, then S rows by group order, reversing modules inside each group. As previously checked, only main crossing pairs to S between different groups contribute Q; all pair weights in the same group crossing coordinate map to identical group parity column, other pair coordinates code0. r even gives actual polar rank r with that completion. The first-first main pairs' only possible same-root crossings are local signs now explicitly retained.

Apply the earlier actual all-variable balanced exact5 completion, choosing cyclic port order by this global core row order. If core n1 count not multiple3, take three copies before completion; alternatively use the infinite subfamily r even with r≡1 mod3 and L≡1 mod3 (round chosen L upward by ≤2), so 10t_m+2≡0 mod3. This is a stated arithmetic parameter condition, not outcome retuning. All raw completed source variables have actual degree5 and signs 2+/3− after deterministic polarity renaming; the exact actual source counts and helper connectivity/gap/backfill are the prior proof. The soft Wick theorem identifies its **true uniform-witness partition** at any t with the computable positive helper/cycle scalar times the original core pair geometry with actual pair correlation weights. No raw expanded variance claim; apply estimator after this verified contraction.

At t=1/2, u=1/9, set w=u²=1/81; main-root degree5 ring has λ=t/(f1 f2)=9/10. Put ρ=(1−sqrt(.9))/(1+sqrt(.9)), so 0<ρ<1/19. For main root's cyclic positions A1,N1,N2,A2,S, its nearest positive crossing pair weights S--A1 and S--A2 have magnitude w C1 where

  C1=(ρ+ρ^4)/(1+ρ^5),

and its farther negative crossing pair weights S--N1 and S--N2 magnitude w C2 where

  C2=(ρ²+ρ³)/(1+ρ^5).

Since both S and A slots have negative original sign, their product positive; N slots signs opposite. All these correlations true rational via the ring transfer. Also C1≤1 is the largest pair correlation (C2/C1=ρ(1+ρ)/(1+ρ³)<20/361<1/16). Companion/connector pair moments ≤1, all their code coordinates zero. Leaves give none.

Every external row in the core has at most 5 actual pair incidences (four from its main root, plus at most one companion; B rows even fewer) and at most 4 actual quartets (choose three of the other four positions at a main root). Thus all pair activities magnitude≤w, all quartet magnitudes≤2w². With all actual cavity neighbor messages 1/2, the full β_v is at most

  10/81 + 64/6561 < 1/5.

This also gives every conditioned message inequality by the larger full bound (1/2+1/5<1). So use safe a0=4/5,b0=6/5 in the derivative theorem for all actual signed twists. No positivity of individual quartets asserted.

Within one module, the active nonzero augmented group column labels are:
- two positive nearest main crossing pairs, magnitude w C1;
- two negative farther main crossing pairs, magnitude w C2;
- four actual quartets containing S, each active because its local crossed-pair product has one S-crossing pair and one first-first pair. Two negative quartet labels (omit one of A1,A2, then product of four literal signs +), two positive (omit one of N1,N2, product −). Each magnitude≤2w² C1².
The first-only quartet and first-first pairs have code0. Every other negative label with code0 uses the empty representation. All active labels in this module's group share the same nonzero group column, including the negative quartet labels (crossed pair sum adds a codezero first-first edge). Thus every active negative label has a true singleton representation by either nearest positive crossing pair in its own module. Allocate half of its required budget to each of those two positive pair columns.

The total active negative cost per module is at most

  4 w C2/a0² + 8 w² C1²/a0⁴
    ≤ (25/64) w C1 + (5000/20736) w C1
    < w C1.

Here the first bound uses C2/C1<1/16, and the second C1≤1,w=1/81; last inequality strict by exact rationals. Each positive nearest pair has budget 2wC1/b0² = (25/18) w C1, so after allocating at most half the total negative cost its residual is at least (1/2) w C1 (a weaker bound than 25/18−1/2 suffices). Ignore extra positive quartet capacity. Thus all active negative signs, including actual local quartic Pfaffian cumulants, are explicitly paid by actual equal-code positive columns. There is no absolute sign ratio term and no hidden optimizer.

For each module index within groups choose one of its nearest positive pair coordinates in every group: these are r independent actual columns, giving L disjoint information bases of the augmented code. Each can have packing weight (1/2)w C1. Therefore T≥LwC1/2, and

  V ≤ (1+exp(−L w C1))^r.

The number wC1>0 is a fixed rational constant at t=1/2. Taking L≥C ln(r+1) with fixed sufficiently large C (and arithmetic congruence as above) proves V→1 despite growing rank r. This is a genuine **all-variable balanced exact5 actual source at positive real witness temperature**, with local signed degree-five Pfaffian contributions, active negative syndrome edges and quartets, verified via exact soft contraction and weighted code packing. It is not the earlier deterministic supported-witness dummy trick, nor an ordinary positive matching law, nor an assertion raw expanded correction rank is small. It is an easy structured source control and no generic low variance at the much smaller t that arbitrary fixed-gap YES/NO may require.

## 5. Scope and next acquisition question

The framework now combines exact soft equality-cycle Wick moments, C3 actual signed nilpotent cumulants/cavity induction, rational signed log-derivative bounds, GF2 completion/column domination and weighted base-packing variance. It furnishes a real mechanical test even when local fermionic signs and rank are large, plus a strict signed all-balanced positive-temperature control. It does not magically produce the required cavity domain, negative representation allocations or packing on arbitrary hard core sources; low-temperature gap solving remains open. In particular one may not infer a generic zero-free or low-variance result merely from balanced degree5 or from soft ferromagnetic completion. A substantive next goal is acquisition of favorable genuine local contraction or cycle-sector signal suppression on the actual adversarial source, not another equivalent encoding.
