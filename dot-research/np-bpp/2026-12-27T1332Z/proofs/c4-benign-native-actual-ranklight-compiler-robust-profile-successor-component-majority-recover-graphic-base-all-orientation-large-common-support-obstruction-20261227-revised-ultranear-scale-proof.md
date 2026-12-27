# Robust profile successor-component majority: all-orientation common-support arc capture obstruction at the lift scale

2026-12-27, C4. On the actual proper Feige compiler, the earlier rank obstruction after dropping a common set Q of physical rows cost O(|Q|) dimensions. Here the true random-lift robust profile law removes that dimension cost for a large range of |Q|. It works even for arbitrary lift-dependent row orientations. This does not lower bound all solvers or dense/short quotient lattice vectors in general, and does not itself give a fixed-gap solver.

## 1. Setup and statement

Use the actual connected square cubic base A_0 of n_0=210M material and row types from NAV's Feige triple-deficit compiler. It represents the proper original exact-five source with n variables and m=5n/3 clauses, plus connectivity connectors as previously verified. Let K_base=ker_R A_0, d_0=dim K_base. The prior NAV graphic projection theorem on its actual semantic pinned tangent says every full graphic-gradient subspace in that tangent has codimension at least

        r_0=(m-n+1)/8.

The tangent pins are actual coordinate zero restrictions. This theorem was independently audited and is not reproved here (root-b2-native-feige-compiler-real-semantic-selector-graphic-projection-linear-rank-obstruction-and-C4-cohomology-ranklight-lift-proof-20261227.md).

Choose the prior independent typed lift with L=n_0^C, fixed integer C>=64, N=n_0 L, then NAV's controlled same-incidence-type separated repair with at most Kcap=floor(L^{1/4}) switches. Write A for initial GF2/binary incidence, A' for repaired actual incidence (use its real form where specified). The earlier robust profile theorem, highgirth/connectedness/rank-control and raw frequency recovery remain as established. The present proof adds two high-probability profile events (Section 2) to that SAME initial iid distribution; no new independence assumption.

Let K=ker_R A', K0=repeat(K_base) subset K, e=dim K-d_0. Choose one of the two cyclic orientations of EVERY actual physical row of A', arbitrarily; copies of the same type may choose different orientations. Let H be tail map, J actual gradient map, Y integral fundamental-cycle matrix, V=YH K, d_arc=dim V. The original exact gradient subspace W=K intersect ker(YH) has dim W=d_0+e-d_arc.

Suppose r linearly independent quotient directions v_i in V have actual representatives b_i with Yb_i=v_i, and their UNION of supports is contained in the three-arc sets of a common set Q of q actual physical rows. No bound on individual coefficients/amplitudes, no integrality needed for this obstruction; take h_i in K such that YHh_i=v_i. Put k=d_arc-r. Define

        eta=n_0^(-4)=L^(-4/C),
        tau=floor(eta² L/(100 ln(e N))).

We prove, on the joint good event, that for any such orientation/bank/Q with q<=tau/2,

        k+3 >= r_0.

In particular the allowed common support scale tau=Theta(L/(n_0^8 ln N)) is polynomially MUCH larger than n_0 under the chosen C. The proof is simultaneous over all Q of this size and over all physical orientation choices, because its random events quantify ALL low-syndrome and sparse-fiber words of the initial lift. No sampling of an orientation or assuming one supplied by the hidden target is used. Accepted rank-light r_GF2<=1 remains a separate verified property of the output; it will strengthen the individual-support corollary but is not necessary in the main k+3 bound.

## 2. Two enlarged robust profile events in the INITIAL iid typed lift

We restate the entropy computations with eta=n_0^-4 to make the needed scope explicit. Use natural logs. A binary actual word has k_v ones in each material fiber, p_v=k_v/L, W_word=sum k_v. In each actual base row let q_r be its empirical distribution of 8 triple patterns among L lifted row copies; delta_r its odd-parity mass. If t=|A x| is its homogeneous syndrome count, sum delta_r=t/L.

For fixed compatible fiber counts and row pattern type lists, the expected number of words having those data is exactly

        prod_r multinomial(L; L q_r) / prod_v binom(L,k_v)^2.

The proof uses independent incidence pools: each fixed selected fiber subset maps independently uniformly into row positions; multiply the compatible row multinomials and divide by three incidence binomial denominators per material, then multiply by one binomial numerator for all word choices. Thus the net denominator is squared. There are at most (L+1)^n_0 fiber profiles and (L+1)^(8 n_0) row type lists; binomial/multinomial entropy bounds add (L+1)^(2 n_0).

### Event A: global uniform/deterministic band for every word with syndrome <=tau

For a row define mu_i=1-2p_i and D'_r=(2/3)sum_i h(p_i)-H(q_r). Write E for the row parity error bit. Since the other two bits and E determine the third, H(q)=H(X_i,X_j)+H(E|X_i,X_j); hence D'_r>= (1/3)sum_pairs I(X_i;X_j)-h(delta_r). For sign variables, Y_iY_j=Y_k(-1)^E, so Pinsker gives

        |mu_k-mu_i mu_j| <= 2delta_r + sqrt(2 I(X_i;X_j)).

If t<=tau, every delta_r<=tau/L<=eta/4 for large n_0. A row with one defect >eta forces its pair MI>=eta²/8, therefore sum D'_r>=eta²/24-sum h(delta_r). By concavity and h(p)<=p ln(e/p),

        L sum_r h(delta_r) <= t ln(e N/t) <= tau ln(e N) <= eta² L/100

(with zero term if t=0). Type-count union bound for all such words is at most

        exp(11 n_0 ln(L+1) - eta² L/24 + eta² L/100)=o(1).

Indeed eta² L=n_0^(C-8) dominates n_0 ln L. Hence with probability 1-o(1), every low-syndrome actual binary word has every pair defect <=eta. Per row, if M=max |mu|, then M<=M²+eta, so either M<=2eta or M>=1-2eta; in the latter case the product of other magnitudes >=M-eta forces all |mu_i|>=1-3eta and their sign product positive for small eta. The two bands are disjoint. Base incidence connectedness makes all rows/fibers lie in the same band. Thus EVERY such actual word is either:
- uniform: each p_v within eta of 1/2; or
- deterministic: a repeated nearest-bit pattern b of actual base homogeneous GF2 kernel, with at most 2 eta L discrepancies in each fiber.

This is exactly the earlier profile criterion, now at the chosen eta and syndrome tau, valid for all actual binary words, not only final kernel words.

### Event B: no nonzero sparse-fiber word with syndrome <= W_word/C

We need this independent relative-syndrome statement with the same eta. Fix nonzero k_v<=2 eta L in all fibers. Put S_r=sum of three incident counts, l_r number of nonzero triple positions in that row. Then max k_i<=l_r<=S_r, and (2l_r-S_r)_+<=t_r (the positive discrepancy counts weight-one odd patterns minus weight-three odd patterns). If t<=W_word/C, then sum_r (2l_r-S_r)_+<=W_word/C. For each l-list, arbitrary compatible row pattern sequences are bounded above by prod_r binom(L,l_r)7^{l_r} <=prod_r (7eL/l_r)^{l_r} (term1 at l_r=0), and there are at most prod_r(S_r+1)<=2^{3W_word} such lists. Divide by the same squared binomial denominators. Use

        l_r ln(L/l_r)
           <= (1/2)sum_i k_i ln(L/k_i)
                + (1/2)(2l_r-S_r)_+ ln L,

since l_r>=k_i, omitting zero count terms. With degree3, the log expected number for this fixed fiber profile is at most

        -(1/2)sum_v k_v ln(L/k_v) + (W_word/(2C))ln L + O(W_word)
        <= -(3/(2C)) W_word ln L + O(W_word),

because k_v<=2n_0^-4 L gives ln(L/k_v)>=(4/C)ln L-ln2. The absolute O(W_word) constant absorbs all l-list and 7e factors; C fixed. Sum over all profiles (including invalid ones) with W_word>0, upper bounding by product of unrestricted geometric sums:

        (1-C' L^(-3/(2C)))^(-n_0)-1=o(1),

since n_0 L^-1.5/C=n_0^-1/2. Here C' absolute (not the polynomial exponent). Thus with high probability every nonzero actual word whose counts in each fiber are <=2 eta L has

        |A x| > W_word/C.

This weaker relative expansion constant than NAV's original 1/16 is deliberately matched to the larger eta and larger syndrome threshold. It sums over all possible low-syndrome pattern lists; no source word or fixed syndrome selected.

Events A and B are simultaneous high-probability facts on the initial iid lift. Intersect them with all prior favorable repair/frequency/rank and separate all-word gap events if needed (no independence). At most Kcap=L^1/4 repair switches are sufficient, and 2Kcap=o(tau), since C>=64. Every switch modifies at most two physical rows. Thus for any q<=tau/2, q+2Kcap<=tau for sufficiently large n_0. The random proof below is now deterministic from these actual good events, for every physical Q and orientation.

## 3. Actual successor component cut masks: few exceptional generators

Remove ALL THREE successor edges belonging to every physical row in Q from the actual bipartite successor graph (out and in copy for each physical material, directed arc u→v gives undirected edge u^+v^-). Let ℒ be its resulting components, with label C(v^+),C(v^-). Define the genuine graphic subspace W_Q on actual material edges by

        h_v=theta_{C(v^+)}-theta_{C(v^-)}.

All such vectors satisfy the retained row homogeneous equations by telescoping along retained cyclic successor edges. In particular this is a full graph gradient space, not an arbitrary subspace of one. W_Q contains W and every h_i (since b_i=Hh_i-J psi_i vanishes on all retained arcs after choosing actual psi_i via ker Y=im J). Thus S=W+span{h_1,...,h_r} subset W_Q intersect K and dim S=d_0+e-k. Intersecting with K0 loses at most e dimensions, so

        dim(S intersect K0)>=d_0-k.

For each successor component j in ℒ define its actual binary cut mask m_j(v)=1 when exactly one of v^+,v^- lies in j, otherwise 0. It is reduction modulo two of the genuine integer graphic generator with theta_j=1, other theta=0. Thus parity even on every retained physical row. Each physical material belongs to at most two masks (two when its endpoints are distinct, zero when loop). Let s_rep<=Kcap denote the ACTUAL number of prior repair switches. Comparing to initial incidence A,

        |A m_j| <= q+2 s_rep <=tau.

More strongly, SUM these syndrome counts over all j. Only actual rows in Q or whose physical scope was changed by a repair can contribute. At any such original row with three distinct materials, at most six masks can have an odd selected count, since each of the three actual bits appears in at most two masks and an odd count needs at least one selected bit. Hence

        sum_j |A m_j| <= 6(q+2 s_rep).

This bound does not multiply by the number of successor components, and counts physical original row IDs only once in the upper bound. Thus apply Event A separately to each mask, valid simultaneously.

(1) Uniform masks: each has support >=(1/2-eta)N > (2/5)N. Total support over all component masks <=2N. Therefore at most FOUR such components.

(2) Deterministic masks with NONZERO nearest repeated base pattern b_j: each base material type v with b_j(v)=1 has at least (1-2eta)L physical copies in m_j. For any fixed v, total membership over all component masks across its L copies <=2L. Hence at most TWO deterministic nonzero components can have b_j(v)=1 (for small eta). Every nonzero b_j has some such v, so at most 2 n_0 deterministic nonzero components exist. We will call these the dominant component bank, without asserting each is dominant on every type.

(3) Deterministic masks with ZERO nearest repeated pattern: each has <=2 eta L members in every base fiber, so if nonzero its weight is strictly less than C |A m_j| by Event B. Sum their supports over these zero-majority components, including actual zero masks harmlessly, to obtain

        sum_zero support(m_j) <= C sum_zero |A m_j| <= 6C(q+2 s_rep) = o(L).

The final o(L) uses q<=tau/2, fixed C, Kcap=o(tau), eta=n_0^-4. This is the essential aggregated small-component bound. Large actual graph size does not create a hidden multiplicity factor.

## 4. Dominant endpoint recovery gives a genuine base graph containing a large repeated tangent

For each physical base material type v let D_v be the set of deterministic NONzero components j whose nearest base pattern has b_j(v)=1. It has size 0,1,or2. Define a physical copy u of v GOOD if:
- its memberships m_j(u) in every deterministic nonzero component agree exactly with b_j(v);
- it has m_j(u)=0 in every zero-majority component.

For each v, at most

        2 eta L * (2 n_0) + 6C(q+2 s_rep)
          = 4 n_0 eta L + 6C(q+2 s_rep) = o(L)

copies are bad, by union over nonzero deterministic components and the total aggregated support of zero-majority masks. This is a worst-case per-fiber bound, not an average over types. Good copies exist in every base material fiber. Notice no restriction is yet imposed on membership in the at-most-four uniform components.

Merge the potential coordinates theta_j of all uniform components into one hub (identify them; if none, one can introduce an unused hub). Formally impose equality of their potentials in the full graphic parameter space, at most 3 independent linear restrictions. The image W_merge has codimension at most 3 within W_Q: the image of a codimension-at-most-three subspace under a linear map loses at most that many dimensions. It remains a genuine graph gradient space with those vertices identified. Therefore

        P = S intersect K0 intersect W_merge
        has dim >= d_0-k-3.

For every h in P, its base vector h_0 is well-defined by repetition and it has a potential representation in W_merge. We will exhibit ONE actual base graph gradient subspace G'⊂K_base containing all such h_0.

Every physical material edge joins its two successor components. If they are different, exactly those two components' masks are 1 on it. The good-copy conditions imply, after the uniform hub identification:
- if |D_v|=2, the endpoints of every good copy are exactly these two dominant components;
- if |D_v|=1, its other endpoint must be a uniform component (zero-majority and other deterministic nonzero components forbidden by goodness), so endpoints are that dominant component and the hub;
- if |D_v|=0, it was either a loop already (same component) or its two distinct endpoints must both be uniform, so it is a loop after uniform identification, with zero gradient. Existing loops at omitted deterministic or zero-majority vertices do not cause trouble; their contribution is identically zero.

Thus construct a base graph with vertices the dominant component bank plus the hub and one physical material edge per BASE type v. For |D_v|=2 or1 use the endpoints just described, orient it according to any one good copy (using h_v=theta_out-theta_in, a fixed sign convention). For |D_v|=0 put a loop at the hub. For a nonloop type v whose other good copies have the OPPOSITE direction between those endpoints, every repeated h in P must have h_0,v=0: the SAME potential representation (uniform merged) gives h_v at these two actual copies as opposite numbers, but repeated values agree. Therefore contract this base graph edge for every such inconsistent-direction type, identifying its endpoints. These are ordinary graph edge contractions; all vectors h_0 obtained from P remain represented after contraction because their potential endpoint difference is already zero. Their images on loops remain zero. The resulting full oriented gradient dictionary of the base graph is G'. It contains the image of P (same dimension, repetition injective). This is not claiming that selecting a representative arbitrarily makes the entire graphic space lie in the true base chart; that is the next argument.

For every actual base row type r, among its L physical copies at most q are removed. Each has its own three fixed base material types. By typed incidence bijections, the number of row copies touching a bad material copy of any of those three types is at most the sum of their bad-copy counts, o(L). Since q=o(L), there exists a RETAINED physical row copy with all three materials good. Its actual successor component gradients obey the row sum zero IDENTICALLY, for arbitrary component potentials, as all three cyclic arcs were kept. For any assignment of base graph vertex potentials, extend it to the successor components by the uniform hub identification (and arbitrary values at omitted components); on these three good material edges the gradients equal the base graph readouts, with the selected orientation, after contracting all inconsistent types. For an inconsistent type the gradient is zero even if orientations differ, and a loop type is zero regardless of omitted potential values. Hence the base row sum of these three readouts is identically zero. This holds for every base row type via its own retained all-good physical copy. Consequently

        G' subset K_base

as a FULL real graph-gradient dictionary, and dim G' >= dim P >= d_0-k-3.

No assumption that all good copies have the same orientation was made. The contractions exploited only equality on the particular repeated subspace we needed to preserve, while the row identity was verified for arbitrary potentials in the resulting base graph. This is the nonlocal majority step.

## 5. Apply the prior actual graphic rank obstruction and scope

Impose the prior compiler's actual semantic pin tangent restrictions on G': each is the homogeneous restriction h_v=0 for a physical base material, so contract that graph edge. The resulting genuine full graphic gradient subspace is inside K_pin. Intersecting with the pin tangent cannot increase relative codimension over codim(G',K_base) (ordinary dimension inequality for intersection of subspaces). Thus the NAV actual graphic projection lower bound forces

        r_0 <= codim(G' intersect K_pin, K_pin)
             <= d_0-dim G' <= k+3.

This proves the claimed orientation-independent common-support obstruction for every q<=tau/2 in the actual good typed repair distribution. The few uniform masks cost only 3 dimensions, and the deterministic masks are handled by the actual majority endpoint graph. It is substantially stronger than the earlier deterministic codimension bound k+e+2q>=r_0, where individual fiber differences were contracted and q rows cost rank.

**Individual-support bank consequence with measured rank cap.** The main theorem is explicitly about the UNION of representative support rows, not about the absence of every nonzero sparse vector. However, if a bank is independent, r<=dim K=d_0+e. If each direction has an s-supported representative in actual ARCS, its common union of affected physical rows has q<=r s. Thus whenever (d_0+e)s<=tau/2, the same residual lower k>=r_0-3 applies to every such independent sparse bank, even if the supports are disjoint and the actual orientations are entirely free within fibers. On accepted rank-light compiler lifts d_0+e=O(n_0) (base d_R=d_GF2 and extra<=1 verified), so this condition includes all s=O(log N), indeed s up to order L/(n_0^9 ln N) with appropriate constant. It does NOT say no individual sparse direction exists, nor exclude a large captured rank leaving the stated linear residual. It rules out capturing all but polylog quotient dimension by this bounded-support representative mechanism on that actual source-hard family.

The threshold q is still a vanishing fraction of N, and dense-amplitude lattice directions, large-union sparse capture, direct residual orientation energy, non-orientation nonlinear methods, or actual source solvers may bypass it. The conclusion is not a lower bound on general near solving, not an all-word fixed-gap lower bound (that belongs to the parent's separate reduction), and not a complexity separation or NP claim. No universal small quotient residual is inferred from highgirth.

References: NAV robust entropy/controlled repair proof; NAV exact compiler graphic projection obstruction; C4 earlier common support deterministic dimension theorem c4-benign-native-actual-feige-ranklight-no-owner-arc-common-row-support-capture-paid-graphic-rank-obstruction-20261227-proof.md; inherited reserve/gcd proof. No new numerical test.

## 6. Stronger constant-band aggregate deviation theorem: common support at Theta(L/log N)

The same all-orientation obstruction can hold at the full ultranear order L/ln N, without the n_0^-8 loss. The key improvement is to charge the sparse DEVIATION of every deterministic mask, not only the zero-majority masks, using a profile-sensitive sparse entropy estimate. This section supersedes the smaller q threshold of §§2–5; the exact graph construction and dimension proof are unchanged.

Choose a fixed rational tiny constant eta_*=2^(-128), and put

        B0 = ln(1/(2 eta_*)) =127 ln 2,
        tau_* = floor(eta_*² L/(100 ln(e N))).

These are fixed extremely small constants but the order is still L/ln N as n_0 grows. The same Event A in §2, with eta_* instead of n_0^-4, holds simultaneously for all actual initial words with syndrome<=tau_*: indeed eta_*² L>>n_0 ln L, and the exponent is 11n_0 ln(L+1)-eta_*² L(1/24-1/100), tending to minus infinity. This is exactly the robust enlarged-ultranear profile argument, with smaller fixed eta to accommodate the following sparse estimate.

For a fixed nonzero fiber profile k with every k_v<=2 eta_* L define

        B(k) = sum_{k_v>0} k_v ln(L/k_v),     W=sum k_v.

In the proof of Event B, retain this entropy mass rather than lower bounding it uniformly by a growing power of ln L. For a word with syndrome t, the identical row nonzero-count bound, l-list count, and squared denominator estimate give

        ln expected # of such words of the k profile with t<=B(k)/(2 ln L)
          <= -(1/2) B(k)+(1/2)[B(k)/(2 ln L)] ln L+c_0 W
          <= -(1/4) B(k)+12 W.

Here the O(W) constant is explicit: numerator factors (7e)^{sum l_r<=3W} and count of l-lists 2^{3W} contribute at most 3 ln(14e) W<12 W (ln14<3). No fixed syndrome locations or row patterns are selected; all compatible patterns with that total syndrome cap are counted. The old inequality l_r ln(L/l_r)<=1/2 sum k_i ln(L/k_i)+1/2(2l_r-S_r)_+ ln L and sum positive parts<=t supplies the middle term exactly as before.

Now one cannot simply replace B(k) by B0 W and sum geometric profiles with a constant ratio: that would lose the n_0 union factor. Instead split the one-coordinate sum. For 1<=k<=sqrt L, ln(L/k)>= (1/2)ln L, so

        exp[-k ln(L/k)/4 +12k] <= (exp(12)L^(-1/8))^k.

For sqrt L<k<=2 eta_* L, ln(L/k)>=B0=127ln2>63.5, so the same exponent is <=(-B0/4+12)k < -3k. The corresponding positive-k sum is bounded by

        O(L^(-1/8)) + O(exp(-3 sqrt L)).

Thus, summing over all nonzero profiles by a product of one-coordinate sums including k=0 term1, then subtracting the all-zero profile, gives

        [1+O(L^(-1/8))+O(exp(-3 sqrt L))]^(n_0)-1=o(1),

since n_0<=L^(1/64). This proves a new high-probability Event B_*: EVERY nonzero binary word sparse in each fiber (counts<=2 eta_* L) has

        |A x| > B(k)/(2 ln L) >= B0 W/(2 ln L).

Equivalently its support is at most (2 ln L/B0)|A x|. This is a relative-syndrome factor of order 1/log L, rather than the fixed 1/C factor previously needed. All constants and the split geometric tail are explicit. The large overall repair threshold Kcap=L^1/4 is still o(tau_*); intersect the new events with the same favorable independent random-lift and rank repair proof.

Now take arbitrary physical orientation, common support Q of q<=tau_*/2 damaged rows, and actual repair switch count s_rep<=Kcap, so q+2s_rep<=tau_* for large n_0. The actual successor component masks m_j from §3 still satisfy

        |A m_j|<=q+2s_rep,       sum_j |A m_j|<=6(q+2s_rep).

Every mask is uniform or deterministic under the enlarged constant band. There are <=4 uniform components by total support and at most 2 dominant deterministic components per base type, just as before. For EVERY deterministic component j, let b_j be its nearest base homogeneous codeword, and define the actual binary deviation

        y_j = m_j xor repeat(b_j).

This is sparse in every fiber (<=2 eta_* L), and |A y_j|=|A m_j| because the repeated base homogeneous word is in the initial typed kernel. If y_j is not zero, Event B_* gives |supp y_j|< (2 ln L/B0)|A m_j|; if zero the weak inequality holds trivially. SUM over all deterministic masks, including nonzero-majority ones, to obtain

        sum_det |supp y_j| <= (2 ln L/B0) sum_det |A m_j|
                           <= (12 ln L/B0)(q+2s_rep)
                           <= (12 eta_*²/(100 B0)) L
                           < L/100.

The penultimate bound uses ln L<=ln(eN) and q+2s_rep<=tau_*. This is a bound on TOTAL physical membership discrepancies, not just one fiber. Therefore define a copy good iff its membership matches the nearest repeated pattern bit for EVERY deterministic component. At most the sum above physical material labels are bad GLOBALLY, and in particular fewer than L/100 in any one type. This replaces the former 4n_0 eta L+O(q+s) per-type union bound entirely. For zero-majority components b_j=0, goodness still means no mask membership; for nonzero-majority components goodness means exact dominant membership.

All of §4's graph construction now works verbatim. There are good copies of every material type; a retained all-good copy of each base row exists because at most q=o(L) deleted physical rows and at most 3L/100 affected by its bad material copies under the typed incidence bijections. Uniform component merging costs <=3 dimensions, good endpoints determined by dominant sets of size0/1/2, reversed good orientations are contracted (repeated values zero), and those all-good retained row copies certify the resulting full base graphic subspace lies in the true base kernel. The copied repeated tangent dimension bound is unchanged. Thus

        k+3>=r_0

on the joint favorable distribution for any actual lift-dependent orientation and any common support bank with q<=tau_*/2=Theta(L/ln N), not merely L/(n_0^8 ln N). All quantification is simultaneous because the robust initial events concern every small-syndrome and sparse-fiber word. No need to identify these masks with a hidden true target.

In the accepted rank-light compiler family d_R=d_0+e=O(n_0), so an independent s-supported representative bank automatically has q<=d_R s, and if s<=tau_*/(2d_R) (order L/(n_0 ln N), with fixed tiny constant) it cannot reduce the residual below r_0-3. Polylogarithmic support is far inside that regime for the polynomial lift. This is now the same sublinear L/log N order as NAV's exact ultranear amplification threshold, and still a strict obstruction only to small-support arc representative capture. It does not imply every nonzero sparse direction absent, does not exclude genuinely low dense quotient norm or another nonlinear rounding, and does not give a generic fixed-gap lower. The constant-band high-probability events can be newly intersected with the same controlled rank-light/gap distribution; no independent probability among these events used.
