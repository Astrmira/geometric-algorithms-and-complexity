# Exact genericification of maximum conic pair packings: finite-n equality and C_gen=C

**Theorem.** Let T be any n≥3 distinct ordered real site parameters on a parabola, with the literal ordinary ellipse/SPD complete pair palette objective. In every neighborhood of T in the strictly increasing parameter space there exists a four-sum-generic stock T' (all sums of distinct four-element index sets distinct) whose minimum palette size is at least that of T. Consequently for every n≥3,
P_gen(n)=B_n,
where B_n is the earlier worst over all n-stocks and P_gen(n) the worst over four-sum-generic n-stocks. The same statement holds for the one-branch hyperbola in its logarithmic parameter coordinates, by the identical interval model.

It follows that the two previously distinguished quadratic coefficients satisfy
C_gen=C
exactly. In particular *every* analytic local generic microscopic type from the preceding osculating-jet classification has the same worst quadratic coefficient as the unrestricted compact/noncompact conic family, with
11/162≤C≤3/25.
This resolves the generic-stability part of our earlier global-oval universality conjecture. The unrestricted global arbitrary-oval assertion remains a conjecture.

A particular arbitrary disjoint packing need not admit simultaneous strictification of all accidental contacts; an explicit real parabolic six-window obstruction is given in §6. The theorem shows that a suitable **maximum** packing can always be chosen to admit one simultaneous infinitesimal direction.

## 1. Exact reduction to finite endpoint windows, including all boundary site pairs

Write T=(t_0<...<t_{n−1}), and use true breakpoints s_i=t_i+t_{i+1}, i=0,...,n−2. The previously proved exact parabolic model says each nonadjacent pair i<j, j−i≥2, has open parameter window
J_ij=(s_{i−1}+s_{j−1}, s_i+s_j)
with lower endpoint −∞ if i=0 and upper endpoint +∞ if j=n−1. The extreme pair (0,n−1) therefore has whole-line window; adjacent pairs likewise impose no restriction. The minimum palette equals maximum disjoint open-interval packing (or one for the trivial n=2 stock). This follows from the exact full-stock pair support reduction and the finite interval transversal/packing theorem, both valid with strict endpoints. No approximation of metrics or endpoints is used here.

For this proof introduce two artificial *finite* breakpoints s_{−1}=−R and s_{n−1}=R with R>4(1+max_i |s_i|). Use the same finite-window formula for every nonadjacent pair, including the extreme pair. All intervals are nonempty since the augmented breakpoints strictly increase. Denote them W_ij. We exclude adjacent pair windows entirely, because their true window is the whole line, which cannot add anything to a disjoint packing containing another request; there is at least one nonadjacent pair for n≥3, so it suffices to optimize over this remaining nonempty family.

**The finite surrogate preserves all pairwise intersection statuses**, and hence exactly preserves maximum pack cardinality. To see this, a finite physical boundary is a sum of two true breakpoints and lies between −2max|s| and +2max|s|. Every artificial lower bound (on a window with i=0) lies strictly below all such finite boundaries. Every artificial upper bound (on a window with j=n−1) lies strictly above them. Thus comparing an upper endpoint of one window to a lower endpoint of another, the non-overlap relation upper≤lower is unchanged when both endpoints were finite, and is false whenever either endpoint was respectively +∞ or −∞ (and remains false after replacement). Equivalently, any two windows extending to the same infinite end still overlap in the finite region outside all true finite boundaries; a lower-infinite and upper-infinite window retain exactly the original overlap dictated by their other endpoints. The extreme whole-line window's finite representative intersects every other window by the same property. Therefore no spurious packing or overlap is introduced. Also every finite surrogate window is a subset of its true physical window.

If two disjoint surrogate windows touch at their finite endpoints in a packing, that contact cannot use one of the artificial bounds: a predecessor upper endpoint is too large when it is artificial, a successor lower endpoint too small when artificial, and every genuine finite endpoint lies strictly between the two ranges. Consequently all contacts are between sums of **true** s_i. This fact will allow the strictifying direction to involve only the genuine physical variables.

## 2. Choose a maximum packing with two exact tie-breaks

For a nonadjacent pair, represent its finite surrogate lower and upper endpoint by index vertices
L(i,j)=(i−1,j−1), U(i,j)=(i,j),
respectively. A vertex (a,b) represents the value s_a+s_b. Its forward interval, whenever −1≤a<b≤n−2 and b−a≥2, is the valid W_{a+1,b+1} with start s_a+s_b, end s_{a+1}+s_{b+1}, and width
w(a,b)=(s_{a+1}−s_a)+(s_{b+1}−s_b)>0.              (1)
It is important that the original pair is nonadjacent: simultaneous advancement of both indices never changes their positive difference, so the resulting request is also nonadjacent and lies in the same allowed interval family. This includes the case that one forward endpoint uses the artificial largest breakpoint, which correctly represents an upper-infinite physical pair.

There are finitely many eligible packs. Select one of maximum cardinality, among those minimize its sum of finite surrogate widths, and among the ties minimize the sum of an additive label potential at the start vertices of its intervals. Use, for example,
φ(a,b)=2^(a+1)+2^(b+1).
This potential is separable in the two breakpoint index labels, and injective on unordered pairs of distinct indices (unique binary representation). The selection uses actual numerical widths including the artificial finite ends; since these are fixed for the stock, a minimizing pack exists.

Order the pack by increasing interval location. Consecutive selected windows satisfy previous upper≤next lower, because they are open intervals and disjoint. If equality holds and their associated upper and lower index vertices are identical, this is a **structural contact**: the later pair is exactly the earlier pair with both indices advanced by one, and the equality holds identically under any real breakpoint perturbation. Other equality contacts are called accidental. Their associated U and L are distinct, with both vertex indices genuine by §1.

## 3. One simultaneous perturbation direction exists: exact Gordan alternative and exchange

For every accidental contact c, let U_c be the previous upper vertex, L_c the next lower vertex. We seek an increment vector Δs on the genuine breakpoints such that all accidental contact gaps become positive to first order:
Δs_{L_{c,1}}+Δs_{L_{c,2}}−Δs_{U_{c,1}}−Δs_{U_{c,2}}>0.       (2)
Each constraint is a homogeneous strict linear inequality. Structural equalities will remain exact; we do not try to make them strict.

If there are no accidental contacts, choose the zero direction. Otherwise suppose no direction satisfies (2). The strict linear alternative yields a nonzero nonnegative vector of weights λ_c such that the weighted sum of the coefficient rows in (2) is zero. One elementary proof of this exact alternative is to take the convex hull of the finitely many coefficient row vectors: if it omits the origin, the closest point p to zero is nonzero and every row's inner product with p is at least ||p||²>0; otherwise zero has a convex combination of the rows. Thus the alternative requires no non-strict substitute or numerical assumptions.

In our setting this means a **balanced weighted incidence identity** on each genuine breakpoint index a:
Σ_c λ_c · multiplicity of a in L_c
= Σ_c λ_c · multiplicity of a in U_c.                  (3)
Every contact with λ_c>0 has upper and lower vertices in the valid index range by §1, and their two coordinates have difference at least 2. Therefore the forward windows at both vertices exist in our nonadjacent pair family: the lower one is the originally selected next interval, and the upper one corresponds to shifting the original previous pair by (1,1), even if its upper bound is artificial. This handles all endpoint cases.

For a contact with λ_c>0, replace the originally selected next interval, which starts at L_c, by the forward interval starting at U_c. Their starts have exactly the same finite value at this accidental contact. If the replacement has smaller width w(U_c)<w(L_c), then it ends earlier. It remains disjoint from the preceding interval (the common start equals the preceding upper endpoint), and from every later interval (the original replaced interval's end was already no later than the next start). Earlier intervals are also unchanged. The replacement cannot duplicate any other already selected request: its open interval has positive width and the same start as the original next interval, so if it had already been selected anywhere else, those two intervals would have overlapped in positive interior in the original pack. It is distinct from the replaced label because the contact is accidental. Thus the replacement is a valid new pack of precisely the same cardinality. In the smaller-width case it strictly improves the first tie-break, a contradiction. We obtain
w(U_c)≥w(L_c) for every λ_c>0.                         (4)

By (1), the width function is exactly separable into two forward breakpoint increments, including the increment to the artificial bounded endpoint if any. Applying the balance (3) to this separable function gives
Σ λ_c w(U_c)=Σ λ_c w(L_c).
This is an exact equality even when some forward window uses the artificial last breakpoint: its fixed increment is included for that breakpoint index on both weighted sides. Combined with (4), equality forces w(U_c)=w(L_c) for every positive λ_c.

Therefore replacing the next interval at *any* supported accidental contact now preserves its real finite start AND end, not merely its validity and cardinality. The sum of finite surrogate widths is unchanged. The potential changes by φ(U_c)−φ(L_c). Our choice of potential gives nonzero change at every accidental contact because the two unordered index pairs differ. At the same time (3), and separability of φ, gives
Σ λ_c[φ(U_c)−φ(L_c)]=0.
Since all supported differences are nonzero and the weights positive there, at least one supported contact has negative difference. Replacing its next interval by the valid forward interval at its upper vertex is an exact improvement of the second tie-break, again contradiction.

No nonnegative balanced obstruction can therefore exist. The strict alternative proves one direction Δs satisfying all accidental-contact inequalities (2) **simultaneously** for the chosen maximum pack. There is no independent per-contact infinitesimal incompatibility remaining.

Notice that this argument never assumes the original pack had no nonstructural ties, nor that an arbitrary pack can be perturbed. The two optimal tie-breaks force the exchange, and the index potential uses the actual distinct-request labels rather than just numerical interval values.

## 4. Lift the strictification to the physical ordered stock and finish genericification

The midpoint breakpoint map s_i=t_i+t_{i+1}, i=0,...,n−2, is a surjective linear map from n independent t parameters onto the n−1 genuine s coordinates (choose Δt_0=0, recursively Δt_{i+1}=Δs_i−Δt_i). Hence the strictifying Δs can be implemented by an actual direction Δt. For sufficiently small positive η, the strict site order persists and all already-strict endpoint separation inequalities of the finite chosen pack persist; all accidental equalities become strict by (2), and structural contacts remain exact identities in the same site parameters. The artificial ends may be held at their original values during this sufficiently small perturbation since they still dominate all finite endpoint sums. By §1 the resulting disjoint pack is physical as well.

We may take η as small as desired. Now perturb the stock once more by an arbitrarily small amount to make it four-sum-generic. The exceptional equalities of distinct four-index sets are finitely many proper linear hyperplanes, so their complement is dense. Every strict interval gap of the just-constructed pack is preserved in a sufficiently small neighborhood; every structural contact is an exact identity unaffected by any perturbation. Thus the new generic stock supports a pack of at least the original maximum cardinality. Because the exact parabolic/hyperbola palette is the packing optimum, its minimum required number of metric forms is at least the original one.

For each fixed n, the worst B_n is a maximum of a bounded integer-valued quantity; choose an attaining stock T. The genericification just proved gives some arbitrarily close generic stock with palette ≥B_n, hence exactly B_n. Conversely restricting to generic stocks cannot increase the worst maximum. This proves finite-n equality P_gen(n)=B_n. The n=2 case is trivial with one metric; n≤1 depends only on the empty-request convention and is not needed.

## 5. Consequence for all conic and analytic microscopic coefficients; simultaneous separated-block version

The earlier finite-block theorem defines C=lim B_n/n² for parabola and one hyperbola branch; its circle universality theorem identifies the same C for the full compact circle/affine ellipse. The separate robust-generic construction defined C_gen=lim P_gen(n)/n². The finite-n equality immediately gives C_gen=C, closing the distinction explicitly left open in the earlier microscopic universal coefficient theorem. Combining those statements, every fixed analytic local type's generic microscopic worst complete pair palette coefficient is exactly the same C, with current bounds 11/162≤C≤3/25. Stronger same-n inequalities from the prior microscopic theorem now use B_n itself:
B_n≤J(n+2), J(n)≤B_n,
and in the specified halfplane cases J(n)=B_n exactly. There is still no unrestricted globally distributed arbitrary analytic oval upper bound; the global portion of the oval universality conjecture is unresolved.

For completeness, the same exchange argument also applies *simultaneously* to any finite collection of cross-block pair packing problems between distinct labeled block occurrences with independently perturbable consecutive guard breakpoint variables. For each occurrence pair choose a maximum disjoint pack with the two tie-breaks, and impose (2) jointly across every local accidental contact. If no joint direction exists, the nonnegative balance identity (3) now holds for every labeled occurrence breakpoint across all pairs. A supported upper vertex whose coordinate is a final breakpoint of its occurrence is impossible because lower vertices never use a final breakpoint; balance would require that final label on a lower side. Thus every supported replacement forward window exists. Width and a globally unique separable label potential (use different powers of two for every occurrence breakpoint) again force a local tie-break improvement in at least one occurrence pair, contradiction. All constraints can be strictified in one direction. This independently shows why the old arbitrary finite motif mixture construction could have been made globally generic without losing any cross-block pack after Sidon separation. It is not necessary for the finite-n proof, but explains its compatibility with the variational methods.

## 6. Exact obstruction to strictifying an arbitrarily prescribed disjoint pack

To distinguish the theorem from the false assertion that *every* pack can be simultaneously strictified, consider two 12-site patterns, the first consisting of four sites at c−3,c−1,c+1,c+3 for each c∈{0,100,300}; the second is its translate by 1000, after all first-pattern sites. In each of the three subclusters, the central breakpoint representing the sum of its two middle sites is 2c (and 2c+2000 in the translated pattern). Its predecessor and successor breakpoint gaps are both 4.

Label the central breakpoint vertices of the first block as a_0<a_1<a_2 (values 0,200,600), and of the second as b_0<b_1<b_2 (values 2000,2200,2600). The three distinct real contact values
a_1+b_0=a_0+b_1,
a_0+b_2=a_2+b_0,
a_2+b_1=a_1+b_2
are respectively 2200,2600,2800. At each contact choose a real cross-block pair window ending at the left written vertex, and the next window starting at the right written vertex. Both exist (the involved breakpoints are central to their small subclusters), each width equals 8, and the three contact regions are strictly separated. So these six actual open windows form a disjoint packing. All three contacts are accidental. But the sum of their strictification coefficient rows is zero: each of the six labeled central breakpoints occurs once at both ends. The all-ones weights form an exact nonnegative Gordan obstruction. No perturbation of the stock can make all three contacts strict at once, even at first order. Since the comparisons are linear in the physical breakpoint coordinates, they cannot all become strict under *any* preserving-order perturbation.

The checker explicitly reconstructs this six-window pack on the literal 24-site stock, verifies the three accidental contacts, and certifies the balanced gradient obstruction with integer arithmetic. Separately it computes the optimal width/potential tie-broken pack and finds a simultaneous strictifying witness there, demonstrating the precise distinction established by the theorem.

## 7. Exact reproducibility controls

The standalone standard-library checker covers 41 literal rational/integer parabolic stocks, n=3 through 32, total 618 sites. It computes maximum pack cardinality and the exact two tie-breaks by dynamic programming on the finite interval order. It verifies all 774,312 finite surrogate vs true extended-endpoint pairwise overlap relations. The frozen integer strictification increments were generated by a numerical linear solver but every inequality and all resulting perturbations are checked exactly; the proof of their existence above is analytic, not based on the solver. For each stock the checker lifts via the linear midpoint recurrence, chooses a small rational perturbation and a further explicit binary-weight generic infintesimal with controlled denominator, checks full four-sum genericity and survival of the selected pack, and independently recomputes the new maximum cardinality. The totals are exactly 699 original and 699 new optimum requests, with 36 accidental contacts strictly removed across 14 stocks and 375 structural contacts retained. It also checks 86,596 actual strict parabolic guard rows using an explicit physical SPD matrix at each selected window's midpoint, on both original and generic stocks. The six-window obstruction is separately checked as above. All replay calculations use integer or rational arithmetic only.

Dependencies: previous exact conic pair-window theorem; c4_noncompact_conic_worst_palette_finite_block_variational_v2_final; c4_microscopic_palette_coefficient_universality_final. This proof is self-contained apart from the previously established exact physical interval reduction, which is recalled at the start. No external priority claim is made.
