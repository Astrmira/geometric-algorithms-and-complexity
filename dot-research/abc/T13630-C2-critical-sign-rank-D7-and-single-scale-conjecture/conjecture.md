# Conjecture: a minimum-dimensional physical realization of the critical reverse-bit digital band

This is a discovery-track conjecture, not a theorem. It is deliberately confined to the single critical layer-sum rather than the full table proved impossible in 260.

## Exact statement

For every n>=2, let the finite label set be all n-bit words w. For any pair x,y of n-bit query words, define the critical signed-band trace K(x,y) as follows: i is the first mismatch index of w with x reading from the left, j the first mismatch index of rev(w) with y reading from the left. A word is included precisely when both mismatches exist, i+j=n, and the mismatched data bits agree.

**Basic conjecture.** There is for every n an injective assignment p_n(w)∈R³ such that, simultaneously for every query pair, some actual ordinary Euclidean ball has exactly the prescribed critical trace, with strict inclusion and exclusion on the finite stock. In particular the critical sign rank would be exactly five for all sufficiently large n (262 proves only its lower bound five). The assertion about actual balls is much stronger than sign rank five: the feature vectors would have to admit a common physical paraboloid lift and the selected row signs the correct negative norm-square coefficient.

**Quantitative stronger conjecture.** The same assertion holds with a uniform absolute C such that all coordinates of the p_n(w), and of witnesses for every query, are rational with numerator and denominator at most 2^(C n) (radii can be rational, or initially specified by rational squared radii and then strictly rounded). After a common normalization, every strict sign can be retained under perturbations of absolute size at least 2^(-C n), equivalently one may require a uniform polynomial-scale radial distance margin in this n-bit stock. The exact constant and a compactness normalization are secondary; the thesis is polynomial bit/clearance scale in the number N=2^n of labels.

No proof route or finite experimental pass is imposed as part of either conjecture.

## Why this is a potentially fundamental distinction

The signed reverse-bit critical trace family is not an arbitrary small test example. At N=2^n it already has, at k=ceil((n-1)/4), strong-net cost at least N/8 by the equal-parity path theorem of 254. Thus it saturates the logarithmic transition at k comparable to ln N.

On the other hand, its abstract VC dimension is only three (259), while sign rank is at least five for all large n (262), exactly at the scale of the five homogeneous coordinates of a physical R³ ball lift. The multi-level family's sign rank is at least six already at n=9, and in fact no one physical ordinary-ball stock can preserve its complete signed trace tables on a positive-density set of levels (260). The stronger query-density obstruction in 261 also excludes approximate preservation with vanishing fraction of failed complete queries across such dense palettes. These are rigorous and independent of the conjecture. They show that a positive critical theorem would be a genuinely single-scale physical phenomenon, not a concealed proof of simultaneous-all-level realization.

Current finite facts are modest: packet 255 demonstrates real 3D ball realization of the entire small n=4 multi-level bank, and exact rank-six projective witness searches on critical levels alone have not produced a contradiction. Neither fact supports a general existence proof; absence of small witnesses is not evidence strong enough to certify a conjecture. The conceptual reason to ask it is the sharp separation between the critical and multi-level constraints, not finite numerical success.

## Consequence of the quantitative version for C2

If the quantitative critical conjecture were true, a short-bit full logarithmic lower for ordinary 3D balls would follow not only at its own critical threshold but at arbitrary finite N,k through padding by strict clusters.

To see this, put R=N/k and assume R exceeds a fixed sufficiently large constant; smaller R needs only a single heavy ball. Choose a power of two Q no larger than c min{N,R(1+ln R)} and within a factor two of that value, for a sufficiently small absolute c>0. Then n=log2 Q is of order at least ln R for all large R (because N>=R), and the critical base threshold k0=ceil((n-1)/4) has k0≥c0 ln R. Choose c so Q<= (k0/2) R, with Q<=N. The conjectural critical Q-word stock has tau_(k0)>=Q/8.

Replace every base label by either floor(N/Q) or ceil(N/Q) distinct sufficiently close real rational sites to make exactly N. The strict polynomial-scale witness margins and the rational coordinate bounds allow all original traces to retain every sign on each corresponding cluster. The finite distinct sites can be placed on a common grid with denominator N^C' for a fixed C', inside neighborhoods smaller than the old margin and old pairwise separation: old rational coordinate separation is at least Q^-O(1), and there is room for at most N offsets along a short segment. Thus the new data and witnesses still have O(ln N) bits.

If fewer than Q/8 selected actual labels are used, fewer than Q/8 parent clusters are represented. An original critical query avoids the selected parents and contains at least k0 old labels. Its actual ball then avoids every selected replica and contains at least

    k0 floor(N/Q) >= k0 N/(2Q) >= k

actual labels. This proves a lower of order Q, namely Ω(min{N,R(1+ln R)}), matching the standard bounded-VC upper. Therefore the quantitative conjecture would in particular settle the short-bit full-log C2 finite-stock issue. It would *not* establish an identical stock working at all thresholds (free C1), because the argument chooses Q and the cluster multiplicities according to N,k, and 260 specifically forbids preserving the full signed digital table across dense level palettes.

## Possible ways it could fail, and meaningful outcomes

A negative result would be just as structurally informative if it found a genuine critical-only sign-rank obstruction, a global oriented-matroid obstruction despite rank-five sign compatibility on every small substock, or a metric/quadric obstruction forcing any physical realization to have superlogarithmic coordinate precision. None of these is presently proved. Such a result would distinguish the single-layer ordered crossover structure from all actual 3D ball geometry in a way that VC dimension cannot express.

A proof of sign rank exactly five alone would not establish the basic conjecture; it would point to a remaining common-quadric/paraboloid positivity problem. Conversely a direct physical construction would resolve the sign rank question automatically. The conjecture is intended to motivate new geometric and algebraic mechanisms, not simply to re-run increasingly large finite nonlinear optimizations.
