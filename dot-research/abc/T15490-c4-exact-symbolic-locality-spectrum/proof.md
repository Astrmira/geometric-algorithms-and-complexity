# Exact support-only arity spectrum via dominant gap decomposition

**Main theorem (formerly the SLS conjecture).** Let S be any finite nonempty support of a moving-average guard kernel, normalized to min S=0, max S=q−1. Let its weights w_s be strictly positive and sum to one. For increasing k-site motifs define breakpoints y_i=Σ_{s∈S}w_s x_{i+s}, physical open intervals (y_i,y_(i+1)), and b_d as the disjoint Minkowski sum packing number on d such motif inputs. Let Γ_{d,S,w} be the limiting ordered iid motif coefficient, and Λ_{d,S,w} the limiting-superior worst normalized packing over arbitrary heterogeneous equal-size motif inputs. As before Γ_1=1; rate statements concern d≥2.

Let η(S) be the exact symbolic erosion invariant defined in the prior support-spectrum theorem: for periodic binary gap words, the maximum frequency of a wide guard followed by a narrow guard, where wide means at least one 1 in its shifted support S. This is a rational finite de Bruijn maximum cycle mean, 0<η≤1/2. Then
  lim_(d→∞) −log Γ_{d,S,w}/d
  = lim_(d→∞) −log Λ_{d,S,w}/d
  = −log η(S).                                       (1)
It holds for **every** finite support, including all nonaligned supports with holes, and for every fixed strictly positive weight vector on that support. In fact the proof gives the quantitative sandwich
  (1/2)η^(d−1) ≤ Γ_{d,S,w} ≤ Λ_{d,S,w}
    ≤ d η^(d−1) + [d(d−1)/w_min] η^(d−2),           (2)
where w_min=min_s w_s>0. The previous lower was already proved by true hierarchical motifs; the new upper does not use a scale hierarchy, guillotine recursion, genericity, or the iid restriction. The polynomial arity prefactor is vital to the exact exponential rate, not an assertion of the exact finite-arity coefficient.

This resolves the independently stated support-only high-arity conjecture. In particular S={0,1,3} has η=2/5, exact rate log(5/2), while deleting offset 3 gives the two-consecutive support with exact rate log3. Support deletion genuinely need not improve the high-arity coefficient. No claim is made about arbitrary geometric ellipsoid palettes or the separate exact finite-arity symmetric midpoint conjecture.

**Heterogeneous extension.** For d axes with independently specified finite supports S_j, positive weights w^(j), η_j=η(S_j), and μ_j=min_s w_s^(j), let Λ_d((S_j,w^(j))_{j≤d}) be the limsup over equal motif length k of the worst normalized d-sum pack over arbitrary (not necessarily iid) motifs on these axes. Then
  (1/2) max_j ∏_{ℓ≠j}η_ℓ
   ≤ Λ_d
   ≤ Σ_j ∏_{ℓ≠j}η_ℓ
      + Σ_{j≠r} (1/μ_j)∏_{ℓ≠j,r}η_ℓ.                (3)
Thus for arbitrarily changing axes from a fixed finite set of supports and weights bounded uniformly positively below, the negative logarithm per arity equals the average of their respective symbolic negative logarithms up to O(log d/d). More generally the same asymptotic identity holds if −log of the smallest η and weight minimum across the first d axes is o(d). This is an exponent-scale product law for **heterogeneous** supports, not an iid claim when its per-axis kernels differ.

## 1. Quantitative narrow-run bound from the symbolic cycle mean

For one actual motif of k sites, let g_i=x_(i+1)−x_i>0. There are m=k−q guard intervals, with breakpoints y_i as above. The interval at index i has width
  a_i=Σ_{s∈S} w_s g_(i+s),
and define its support maximum
  M_i=max_{s∈S} g_(i+s).
Because the weights sum one and all are positive,
  w_min M_i ≤ a_i ≤ M_i.                              (4)
This estimate involves no large/small gap classification error.

Fix any real threshold t>0. Define the finite binary word z_i=1_{g_i>t}, so exact equalities g_i=t are assigned zero (narrow). A guard has M_i≤t precisely when shifted support S has *all* zero bits, i.e. its symbolic v_i=OR_s z_(i+s) is zero. Partition these narrow guard positions into maximal consecutive index runs. Denote their number by R_U(t), and the total number of their indices by N_U(t)≤m. Empty narrow set gives R=N=0.

We need a uniform finite-word upper on the run count, including all threshold degeneracies. One first narrow run can begin at the first available guard without a preceding wide guard. The other runs each begin at a transition v_(i−1)=1,v_i=0 along the de Bruijn path of length m−1 through q-bit states (there are m consecutive q-bit sliding words in a k−1-bit gap word). The graph has 2^q vertices, edge weights zero or one, maximal cycle mean η by definition. Delete loops/cycles from any directed path until a simple residual path remains of length ≤2^q−1. Each deleted cycle's weight is at most η times its length; each remaining edge contributes at most one. Therefore total path weight ≤η(m−1)+2^q−1. Adding at most one initial run yields, for all k>q and all t,
  R_U(t) ≤ η k + C_S,      C_S=2^q+1.                 (5)
We can use a smaller additive constant but need only uniformity. This is an exact bound from the finite symbolic graph, valid at every real threshold, and does not sum or integrate over infinitely many possible thresholds. It depends only on the support (not the motif, t, or weights). The same holds for each axis's own support and η.

## 2. Assign each selected tuple exactly once by its dominant support gap

Let ℒ be any pairwise-disjoint family of actual d-axis real open Minkowski sum windows. For each selected ordered tuple I=(i_1,...,i_d), find the largest support maximum among the d participating guards:
  t_I=max_j M^(j)_(i_j).
Assign I to the pair (j,i_j) attaining this maximum, breaking all ties by the least axis index, for definiteness. Every gap is positive, so t>0. This gives a partition of the chosen tuple family; no tuple is counted more than once, whether or not any widths or gaps tie.

Now fix one particular possible dominant axis j and interval index i, and consider all selected tuples assigned to it. Put t=M^(j)_i and a=a^(j)_i. The dominant guard itself is fixed; (4) gives μ_j t≤a≤t. Every participating index on every other axis ℓ must have M^(ℓ)_(i_ℓ)≤t. We may enlarge the family by allowing all such narrow indices on those axes, even if a tied tuple with a different dominant assignment might then also be eligible; the following upper is computed only for the original assigned family, so this relaxation cannot cause a logical undercount.

For each other axis ℓ partition its narrow indices at threshold t into the maximal consecutive runs described in §1. A run of L such guard cells has an actual contiguous real hull from its first left breakpoint to its last right breakpoint (each consecutive guard shares a breakpoint). Every participating width on this run is ≤t by (4), so its hull length is the sum of its L widths, at most t L. These statements remain true for runs of any length and for arbitrary gap hierarchies, and include endpoint runs.

## 3. Cartesian product of narrow runs has additive real span

Fix a Cartesian combination of one narrow run from each of the d−1 nondominant axes. Write the corresponding lengths in index cells as L_ℓ. Every assigned tuple belonging to this product of runs gives a real open sum window contained in the Minkowski sum of:
- the single fixed dominant guard interval of length a,
- the contiguous real hull of each chosen run, of length ≤t L_ℓ.
The resulting real enclosing interval has length at most
  a+t Σ_(ℓ≠j) L_ℓ.
This is a sum of real lengths, not a product: Minkowski addition of scalar intervals adds their extents. There is no hypothesis that windows from distinct run products are separated, as we are only deriving an upper by summing their separate maxima.

Every selected window of this family has length at least a, due to containing the fixed dominant interval term and all other positive widths. If there are P_{runs} of them, their pairwise-disjoint openness permits summing their real lengths; touching endpoints have zero length and cause no problem. Therefore
  P_{runs} a ≤ a+t Σ L_ℓ,
  P_{runs} ≤ 1+(1/μ_j) Σ_(ℓ≠j) L_ℓ.                 (6)
That is the decisive estimate: despite the potentially huge Cartesian combination of indices inside long narrow runs, the number of disjoint sum windows within it is only additive in the index run lengths, with a uniform weight-minimum factor. Tiny aspect ratios cause no exception because the denominator a≥μ_j t is the *same fixed actual dominant interval*. No division by an arbitrary minimum gap of the full stock appears.

Sum (6) over every product of narrow runs at this threshold (including products with no assigned tuple, which can only increase the bound). Denote R_ℓ(t), N_ℓ(t) as in §1. If any nondominant axis has no narrow run, no selected tuple is assigned here. Otherwise summation gives
  P_{j,i} ≤ ∏_(ℓ≠j) R_ℓ(t)
    + (1/μ_j) Σ_(r≠j) N_r(t) ∏_(ℓ≠j,r) R_ℓ(t).      (7)
Indeed summing a run length over its own run list gives exactly N_r, and independently choosing all other runs multiplies by their counts. The formula with the empty product understood as one is also a nonnegative valid upper when an axis has no narrow run. In d=2 the second product has no factors, which is precisely why existing finite pair bounds can be much stronger than this general exponential estimate.

## 4. Summing over dominant indices and normalizing

For equal motif size k, each axis has m_j=k−q_j possible dominant indices. By (5),
  R_ℓ(t) ≤ η_ℓ k+C_ℓ,   N_ℓ(t)≤k
uniformly over all possible t. Since every assigned tuple has exactly one dominant pair, summing (7) over all possible j,i gives the deterministic finite bound
  |ℒ| ≤ Σ_j m_j [
      ∏_(ℓ≠j)(η_ℓ k+C_ℓ)
      + (1/μ_j) Σ_(r≠j) k∏_(ℓ≠j,r)(η_ℓ k+C_ℓ) ] .  (8)
There is **no count of threshold scales** in this estimate: each actual dominant interval index is handled once at its own support maximum. This removes the obstacle of arbitrarily many real gap scales. In particular the bound does not discretize the real geometry into a global hierarchy or assume all gaps differ by powers.

Divide (8) by k^d and take limsup_{k→∞} at fixed d. The finite constants C_ℓ disappear, m_j/k→1, and the right side tends exactly to the upper in (3). It bounds every worst heterogeneous stock family, and therefore every expected iid packing coefficient as well. Specialize to identical support and weights, giving the upper in (2).

For the same-support iid lower, use the previously frozen periodic-erosion hierarchical construction: take an extremizing binary word for η, replacing its tiny and large gaps for each auxiliary label by δ_j and R_j with superincreasing R_j and tiny δ_j. Among d distinct labels choose the smallest as broad, taking every other guard; on each of the other axes take the starts of all narrow runs in the maximizing periodic word. The broad chosen windows have intervening guards of width≥δ_j, and sum of the narrow widths is smaller; differing narrow-run choices have actual breakpoint separations at least w_min R_j, so their superincreasing sum centers dominate all smaller labels. This yields physically disjoint windows with normalized ordered iid limiting count at least (1/2)η^(d−1), taking finite auxiliary support arbitrarily large at fixed motif size and then motif size to infinity. We cite the full already proved argument rather than assuming symbolic disjointness is physical.

Because η>0 and μ>0 fixed, the homogeneous upper is a polynomial factor in d times η^d, while the lower is a positive fixed factor of η^d. Taking negative logs per d squeezes both Γ and Λ rates to −log η. This is (1) and (2).

Arity one is explicitly excepted: a single axis has all its consecutive open guards disjoint, Γ_1=1. For the singleton support η=1/2, prior exact Γ_d=2^(−d) for d≥2 agrees with (1). All endpoints/ordinary midpoint weighted support cases also agree; this proof requires only positive weights on the actual support and normalized sum one.

## 5. Heterogeneous lower and product exponent law

For the general heterogeneous lower in (3), choose any one fixed broad axis j. On every other axis ℓ use a periodic binary gap word attaining η_ℓ (exists by the finite graph theorem); replace each zero gap by δ_ℓ, each one by R_ℓ. Along this axis choose the starts of all distinct narrow runs. At length k the selected count is η_ℓ k+O(q_ℓ and period length), each narrow guard of width exactly δ_ℓ, and lower-breakpoint differences between narrow-run choices include at least one wide guard of width at least μ_ℓ R_ℓ. On the broad axis all gaps may simply be δ_j (or any positive pattern with minimum δ_j); choose every other guard, of which k/2+O(q_j).

Choose δ on the nondominant axes sufficiently small compared to δ_j so their sum is below the broad separation margin. Choose the R_ℓ values on those axes superincreasing in any order with ratio large compared to k,d, and the fixed μ minima. Then the largest differing R_ℓ where their narrow-run indices differ dominates the sum of all lower-scale position spans and the full broad-stock range. Exactly as in the physical lower construction, adding each particular combination of extra narrow intervals preserves broad disjointness, and different narrow-choice combinations have completely separated real sum ranges. Therefore all Cartesian choices pack, attaining normalized liminf at least (1/2)∏_{ℓ≠j}η_ℓ. This uses deterministic heterogeneous motifs for each fixed d,k, allowed in Λ_d; no fictitious common iid law across different supports is assumed. Optimize over the broad axis j to get the left side of (3).

For the exponent statement, factor the upper in (3) by ∏η_ℓ. It becomes
  Λ_d ≤ (∏η_ℓ) [Σ_j η_j^(−1) + Σ_{j≠r}(μ_j η_j η_r)^(−1)].
The lower is (∏η_ℓ)/(2 min_jη_j) ≥∏η_ℓ because every η≤1/2. Thus for fixed finite support families and uniformly bounded positive minimum weights, the bracket grows at most quadratically in d. More generally if the negative logarithms of the smallest η and smallest positive weight over the input axes are o(d), the logarithm of that bracket is o(d). Consequently
  −log Λ_d/d = (1/d)Σ_j (−log η_j) + o(1)
under either hypothesis. Different supports therefore combine by an arithmetic average of their exact respective logarithmic symbolic rates, despite the continuous real positions and possible shared scale orderings.

## 6. Native controls and implications

The independent standard-library checker generates 150 actual rational stock packs in arities 2 through 6 with both homogeneous and heterogeneous supports and weight vectors, including repeated magnitudes producing dominant ties. It explicitly assigns each selected tuple by lexicographically first maximal-support-gap axis, verifies threshold equality handling by comparing binary erosion with actual support maxima, reconstructs every contiguous narrow-run list and symbolic run bound, groups assigned windows into Cartesian products of those actual runs, tests the enclosing real sum-interval, minimum length, disjoint-sum inequality, formula (7), and the finite global bound (8). It also constructs three genuinely heterogeneous hierarchical lower packs with different support shapes. All operations use integer or Fraction arithmetic. The analytic proof covers arbitrary arity and real positive weights; the checker's rational controls are not substitutes for those quantifiers.

The exact support-only theorem resolves the previously conjectured SLS statement, not the other two conjectures. The symmetric midpoint finite-arity prefactor Γ_d=1/(2·3^(d−1)) for d≥2 remains open, now known at its exponential rate. The singular double-scaling λ_d→0 rate is not determined by (1), since w_min may decay exponentially in arity and the factors in (2) then matter on that exponential scale. In particular the independent crossover conjecture and its sharper bounds remain separate.

No external priority claim or identification with arbitrary higher-dimensional geometric ellipsoid traces is made.
