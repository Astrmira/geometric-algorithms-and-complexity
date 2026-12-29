# Tangent and crossing necessities for interior double collisions

This provides further restrictions for the genuine remaining interior double-label stratum, not its elimination. In the known upper-bound double-collision family one double cluster is at an interior center, so it is important not to claim generic impossibility.

Let p_−,p_+ converge to an interior center c of the full-dimensional exterior limiting hull, with unit split direction e at their actual separation scale. Normalize c=0 and e horizontal by a fixed affine map. All allowed SPD metrics have uniform eigenvalue bounds. As established in the prior interior-cluster notes, every far-pair gradient is uniformly bounded, and every exterior limiting direction d_r is nonparallel to e (at the rear split endpoint the support normal has nonpositive product with a parallel exterior direction, contradicting strict visibility).

For an exterior label r, take the two actual pairs p_−--r and p_+--r and their metric owners.

## 1. If the two pairs have one common owner, a tangent ellipse is mandatory

Fix their common limiting metric Q. The bounded support vectors a_−,a_+ (negative quadratic gradients at the inner labels) lie in

    K_r(Q)={a:a dot d_r=Q(d_r), a dot d_s<=Q(d_s) for all exterior s}.

Testing emptiness at the other collapsing label gives a_− dot e<=0, a_+ dot e>=0. A convex combination of the two therefore lies in e^perp and K_r(Q). Its product with d_r is strictly positive, so it is a positive multiple of the one vertical unit vector n that faces r (up if r above the split line, down if below). Thus a limiting empty Q-ellipse through c,r must be tangent at c to the split line, and r must attain the exact contact minimum

    Q(d_r)/|d_(r,y)| = min_{s on the same side} Q(d_s)/|d_(s,y)|.

This immediately limits all same-owner outward edges on a given side in a generic no-tie metric to the same single contact center. In nonsimple tangent families multiple exterior centers can tie and lie on that same empty tangent ellipse, so their number must not be assumed to be one in general.

## 2. If the two pairs have opposite owners, their limiting radial edge cannot be properly crossed

If a pair of exterior labels a,b properly crosses segment c--r at the nondegenerate limiting locations (all four centers distinct in this crossing), then for all sufficiently small scales their actual segment a--b properly crosses both outgoing p_−--r and p_+--r. A pair edge has only two possible metric owners; it cannot be assigned oppositely to both these different owners. Hence a contracted radial edge with split ownership has no such proper crossing among *any* exterior pair, independently of whether a limiting ellipse equality might be possible. This is a statement about the strict actual configurations before taking limits, not an assumption of strict feasibility at the limit.

## 3. Angular ordering forces the middle exterior rays on each side to be split-owned

At each side of the split line, order the actual exterior rays by increasing angular direction around p_−. The same angular order holds around p_+: if a pair of exterior sites on one side changed relative angular order, its line would cross the shrinking split segment, forcing their limiting external directions to be the same ray. This is impossible by the previous radial-shielding lemma (uniformly bounded interior-cluster gradients), whether their centers are distinct on that ray or coalescing with radial unit separation.

For the upper side, if rays r_i,r_j satisfy i<j, then p_−--r_i properly crosses p_+--r_j for all sufficiently small configurations. The oriented signs follow from the common increasing external ray order at both inner sites and the upper-side mixed sign of the positively oriented split vector. As a result, all p_− spokes except possibly the last one have the same owner, and all p_+ spokes except possibly the first have the opposite owner. For the lower side the analogous crossing direction reverses (p_+--r_i crosses p_−--r_j) and the same middle-split conclusion holds. This remains valid if external rays nearly coalesce: the actual angular-order signs, not leading angular gaps, establish the proper crossings.

Consequently every nonextreme external ray in a side group (not first or last by angle) must have its two outgoing pairs in opposite metrics. By section 2 its limiting radial edge cannot be properly crossed by any exterior chord. In particular if a middle ray and its two angular neighbors have distinct limiting directions on that side such that the chord between the two neighbors meets the middle ray at a positive distance strictly before its exterior center, that arrangement is impossible. Equivalently, for noncollinear same-side neighbors the middle limiting exterior center must lie at or inside the triangle formed by c and those two neighboring outside centers. A middle ray with coincident limiting direction requires its own tie interpretation, not a strict triangle containment claim.

Combining sections 1--3 gives a finite owner-anchoring scheme for an interior double collision: at angular extremes possible same-owner spoke pairs impose the exact tangent-height minima; any split-owned radial edge, including every angular middle one, satisfies the no-proper-crossing constraint. These restrictions are independent of the numerical g value except uniform bounded ellipticity and apply to all smaller scales of exterior collisions. They do not assert that every such anchoring scheme is sufficient or that the remaining double-cluster cases are closed.
