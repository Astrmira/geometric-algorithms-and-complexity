# A1 — exact finite-k planar separator capacity for λ≥√3

This supplement follows A1-multi-gate-separator-component-capacity. It completes a nontrivial finite-k phase in the planar geometry, not only the easy arbitrary-separator cardinality bound, and gives an exact sphere reduction already from λ≥√2. All graphs are actual strict site navigators; no planarity or sparsity of the graph itself is assumed. The result is not a statement about the time/recall of greedy external-query navigation.

Use the definitions of the preceding packet: G on distinct planar sites, strict navigating for every ordered actual target (undirected, or directed with weak induced components); S contains exactly k gates. An external query q has L=min_{s∈S}|s−q|, and an open ball of radius R<L. Write λ=L/R. Scale and translate so q=0, R=1. Let m be the number of components of G−S with a site in the ball. Choose one actual representative from each such component. We first use the closed unit ball to derive the upper bound; any strict realizable sphere configuration constructed below can be moved a little inward to prove the same value for the open ball.

## Theorem and exact finite-k threshold

For λ≥2 the exact capacity in all dimensions is min(k,M_d(λ)) by the preceding packet.

For the planar remaining phase √3≤λ<2 define

    θ0 = 2 asin((λ−1)/2),
    g* = 2π/3 − 2 acos(λ/2).

Both are positive, and θ0<g*<2π/3 in this phase (at λ=√3, g*=π/3). The exact largest m is determined as follows. A single represented component is always possible. For m≥2, require m≤2k, put p=max(0,m−k) and s=m−2p. Here p is the minimum number of two-representative gate groups and s the remaining singleton groups. Then m is achievable **if and only if** the corresponding strict circular budget holds:

    m θ0 < 2π,                              if p=0;
    m g* < 2π,                              if p>0 and s=0;
    (2p+1) g* + (s−1) θ0 < 2π,               if p>0 and s>0.        (1)

In particular the equality boundaries are not feasible. This is sharper than min(global code size,2k) in part of the interval. The case m=2,k=1 satisfies its all-paired budget for every λ<2.

The lower part 1<λ<√3 remains a separate optimization problem; the proof below does not falsely apply the key monotonic inequality there.

## 1. Sphere reduction for λ≥√2, all dimensions

Let the representative points be x_i=r_i u_i, 0<r_i≤1, with unit directions u_i. If m≥2 all radii are positive by the preceding global capacity lemma. For every pair of distinct components

    |x_i−x_j| > min_{g∈S}|g−x_i|,  |x_i−x_j| > min_{g∈S}|g−x_j|,
    |x_i−x_j| > λ−min(r_i,r_j).                               (2)

Pick an actual nearest gate g_i=t_i v_i to x_i, t_i≥λ and unit v_i. Move ALL gates radially to radius λ (possibly coinciding, in which case deduplicate). Because t→|t v_i−r_i u_i| is nondecreasing for t≥λ≥1≥r_i, this does not increase their distances to original representatives. We claim that moving all representatives to their unit directions then preserves

    |u_i−u_j| > |λ v_i−u_i|   and   |u_i−u_j| > |λ v_j−u_j|.   (3)

This is not merely the weaker global direction separation λ−1.

Fix one pair with radii r≤s≤1, actual pair distance d, unit chord c=|u_i−u_j|. The exact identity d²=(s−r)²+rs c² gives d≤c under (2) for λ≥√2. Indeed if d>c, then c²<(s−r)²/(1−rs) and therefore d²<(s−r)²/(1−rs)≤1−r. The denominator is positive except the obvious r=s=1 case, where d=c already. The inequality in s follows from the monotonic of this expression for s≥r (its maximum at s=1 is 1−r). But d>λ−r and λ≥√2>5/4 imply (λ−r)²>1−r; the maximum of r+√(1−r) over 0≤r≤1 is 5/4. Contradiction.

For one endpoint radius t=r_i, set D=|λ v_i−u_i| and d_g(t)=|λ v_i−t u_i|. Squaring shows

    d_g(t)² − [t D+1−t]²
       = (1−t)[λ²−1+t(D²−2D)] ≥0,                            (4)

using D²−2D≥−1 and λ²≥2. Both sides being nonnegative, d_g(t)≥tD+1−t.

- If D≥1, the right side is nondecreasing in t; t≥r, so d_g(t)≥rD+1−r. By triangle, d≤r c+s−r≤r c+1−r. Inequality d>d_g(t) from (2) then gives c>D.
- If D<1, λ(v_i·u_i)=(λ²+1−D²)/2>λ²/2≥1. Thus d_g(t)² has derivative 2(t−λ v_i·u_i)<0 on [0,1], hence d_g(t)≥D. We already showed d≤c, and d>d_g(t), giving c>D.

Both endpoint arguments are strict even with ties in the original nearest gate. This proves (3). In particular the moved sphere stock is served at each representative by at least one of the moved equal-radius gates strictly closer than every other representative. Reassign each unit representative to its nearest moved gate; all inequalities remain strict. Conversely any such finite strict sphere/gate angular configuration is realized by taking radii of representatives uniformly slightly below one and retaining gates at λ, then joining all leaf representatives to all gates, gates in a clique, no leaf-leaf edges. Every leaf-to-leaf target row is improved via the target's nearest gate. Thus the fixed-k capacity for λ≥√2 reduces exactly to this sphere geometry (possibly fewer distinct moved gates; extra gate sites can be added without reducing navigation).

## 2. Circular nearest gate groups and their sizes

Distinct equal-radius gate directions have nearest angular Voronoi arcs on the unit circle. These arcs are contiguous: for a circularly sorted gate list, the boundaries in the two adjacent gaps are their angular midpoints. Choose assignments at boundary ties so directions in each cell remain contiguous. In particular each nonempty gate group of representative directions is consecutive in the circular order.

For a nearest gate at radius λ, each representative in the unit ball subtends a ray in the angular cap of half-angle arcsin(1/λ) at that gate. Since any two differently represented components assigned to the same nearest gate have pair distance greater than both assigned gate distances, their rays there have angle strictly above 60 degrees. At λ≥√3 the cap width is ≤2 asin(1/√3)<120 degrees, so each gate group has at most two representatives. (At λ≥2 width≤60 gives at most one, already settled.)

Thus for √3≤λ<2, m representatives have groups of one or two under at most k nonempty gates, so m≤2k. Let actual group numbers be p' pairs, s' singles with p'≥max(0,m−k), m=2p'+s'. Normal circular gaps between consecutive unit representatives sum to 2π. All pair chords strictly exceed λ−1 by (2)-(3), hence each gap >θ0. For m≥3 the nearest-neighbor chord of a representative equals the chord corresponding to the smaller of its two adjacent gaps: a shortest circular arc to another point starts through one of these gaps, and the smaller adjacent gap is ≤π. The case m=2 uses the shorter of its two gaps and will be handled separately.

A paired group occupies two consecutive points in its gate Voronoi cell. If there are at least two distinct effective gates (true when m≥3), each gate cell has arc length ≤π, so the paired internal gap g lies in (0,π]. The two rays are served by a common gate.

## 3. The angular halfwidth and the ≥√3 neighbor constraint

For a unit representative with nearest-neighbor chord equal to 2 sin(h/2), θ0<h≤π, a gate at radius λ and angular separation a serves it in the required strict sense exactly when

    λ²+1−2λ cos a < 4 sin²(h/2),

i.e. its angular distance is less than

    w(h)=acos((λ²−1+2 cos h)/(2λ)).                           (5)

The function is continuous at θ0 with w(θ0)=0, increases on (θ0,π), and is strictly concave in the interval. For clarity differentiate: w'=sin h/(λ sin w)>0. The sign of w'' is the sign of

    λ cos h sin²w − sin²h cos w.

Multiplying by positive 4λ and substituting a=λ²−1, C=cos h gives

    a[(4−a) C−2 C²−2].

For C≥0 this is −a[2(C−1)²+a C]<0. For C<0, in the present phase 0<a<3 so (4−a)C≤0 and the expression is negative as well. Thus w' decreases.

For a same-gate pair with internal gap g, both nearest-neighbor angular gaps are ≤g and the common gate has angular distance less than their two respective w halfwidths. The central gap therefore satisfies g<2w(g). Squaring the gate midpoint criterion equivalently gives

    λ < cos(g/2)+√3 sin(g/2)
       = 2 cos(g/2−π/3).

Thus g>g*; the lower root is g*=2π/3−2acos(λ/2), and w(g*)=g*/2. (There is an upper root >g*, not needed for the necessary lower bound.) At this lower root,

    w'(g*) = 2 cos(g*/2)/λ
            = [λ+√(3(4−λ²))]/(2λ) ≤1

exactly when λ≥√3. Since w' decreases, g−w(g)≥g*−w(g*)=w(g*) for every g≥g* in the domain.

Let h be either external neighboring gap of this pair (one touching each endpoint on the side opposite the internal gap). That endpoint's nearest angular gap is min(h,g); the other endpoint's nearest gap is ≤g. Because a single gate serves both strictly,

    g < w(min(h,g))+w(g),
    w(min(h,g)) > g−w(g) ≥ w(g*).

Therefore h>g*. This remains valid if an external gap is >π, since the minimum with paired internal g≤π is used. We have proved the main structural requirement: every paired internal gap AND both neighboring external gaps strictly exceed g*. This is precisely where λ≥√3 is used; below it the derivative argument changes sign and the simple threshold law does not follow.

## 4. Necessary total gap count

If no pair group occurs, all m gaps need exceed θ0. Otherwise there are p' internal paired gaps. The remaining circular adjacency gaps are between gate groups. If every group is a pair, there are p' such external gaps, all touching pairs, so all m gaps exceed g*. If there are both kinds, at least p'+1 external gaps touch a paired group: in the cycle of groups the p' paired vertices have 2p' incidences and induce at most p'−1 internal edges, because at least one singleton interrupts the cycle; count the two parallel external gaps when there are only two groups. Thus at least 2p'+1 actual representative gaps exceed g*, others exceed θ0. This gives precisely (1) with p',s'.

In this phase g*≥π/3 while θ0<π/3 for λ<2, so g*>θ0. For fixed m the necessary budget is nondecreasing in the number of paired groups (increase by 2(g*−θ0) between mixed cases, by (g*−θ0) in the final all-paired transition, and the first mixed case exceeds the all-singleton case). Therefore the weakest necessary budget uses the minimum p=max(0,m−k) as in (1). No extra benefit is obtainable by using fewer effective gate directions.

For m=2 with one pair select its shorter gap; the common midpoint criterion implies g>g*, which is consistent with the always feasible 2g*<2π in this phase. With two singleton gates the global two-code condition is 2θ0<2π. These cases yield the same necessary statement without the circular-group adjacency assumptions.

## 5. Sharp realizations for every feasible integer m

Suppose the strict numerical budget in (1) holds. If p=0, use a regular unit m-gon and dedicated radial gate for each representative. For m=2 and one gate, choose representative directions separated by 120 degrees and the gate at their angular midpoint. Then the midpoint inequality λ<2 holds strictly; for two singleton gates use opposite directions. One representative is trivial.

For m≥3 with p>0, group the p pairs consecutively in the circular sequence (if singles exist, put all singles consecutively in the remaining block). Choose every internal paired gap equal to g*+ε with ε>0 sufficiently small that it lies between the two roots of λ<2 cos(g/2−π/3). Initially make every external gap touching a pair also g*+ε; all single-single gaps receive θ0+ε. The strict budget (1) permits choosing ε so the total is still below 2π. Distribute the remaining angle among the external gaps, without increasing any internal paired gap; each external gap can be kept ≤π, since there are at least two groups and the total remaining external angle is less than 2π. All gaps stay >θ0, and neighbors of each pair are at least its internal gap.

Place unit representatives according to those gaps. Give each singleton its own radial gate at radius λ. For each pair put a gate at radius λ on its internal angular midpoint. Every singleton is closer to its own gate (λ−1) than to any other representative. For each paired point, its nearest-other angular gap is exactly the internal g*+ε because both adjacent external gaps are at least that value. The midpoint gate distance is strictly less than that chord by the defining inequality for g*+ε. Thus all representatives satisfy the exact necessary sphere service condition (3), in the direction needed for navigation (their assigned gates are smaller in distance than all other representatives). Gate directions are distinct as they lie in disjoint singleton positions or internal arcs. Extra gates if k>p+s may be added at radius ≥λ with distinct directions. Finally shrink all representatives to an equal radius r<1 sufficiently close to one, preserving every strict service inequality by continuity. Construct the actual gate clique and all gate-leaf joins as in §1. This realizes m distinct components in the open unit ball with exactly k actual gates, and completes the sufficiency.

No additional assumption about regularity of the near representative arrangement is used. In particular, the **finite-k** law here is not inferred merely by multiplying separate single-gate packing counts.

## 6. Controls and applicability

The exact verifier checks the rational sphere reduction implication on randomly generated actual small gate/representative stocks with all cross-component strict conditions satisfied, including gates at differing radii and interior representatives. To control thresholds independently it bounds π and acos by rational interval computations (alternating Machin arctan series and bounded cosine Taylor remainder), evaluates every finite integer candidate in (1), and constructs rational stereographic approximations of the sharp circular configurations with exact strict squared-distance verification of every required actual gate improvement. This is an independent finite replay of a genuine analytic angular budget theorem, not a floating-only capacity estimate.

For λ∈[√2,√3) sphere reduction still holds, but w'(g*)>1 and an internal gap enlarged above g* may trade against neighboring external gap reductions; the above necessary counting argument cannot be assumed. For λ<√2 the radial push itself is not established by this proof. These are remaining mathematical regimes, not a reason to claim arbitrary guard directions/tree separators are solved. No measured ANN latency/recall or arbitrary high-dimensional finite-k exact capacity follows.
