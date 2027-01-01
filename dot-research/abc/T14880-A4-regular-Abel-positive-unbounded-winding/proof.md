# A4 regular polygons: explicit Abel positive measure and an unbounded necessary atom winding (Ω(√m))

## Scope, theorems and provenance

We use the exact dual odd-star representation of A4 from A4-multipebble-dual-star-chain: a nonnegative line-null measure on the strict inner ear core realizes the A4 carving iff its admissible core stars sum to the dual step-two chain Σ[i,i+2]. Every actual support is an odd subset |ES|=2d+1, and the corresponding star's winding in an arbitrary auxiliary convex dual polygon is nonnegative, at most d. Original A4 universal positive feasibility for arbitrary strictly convex stocks remains open.

Here we prove two matching structural results on **all regular m-gons (m≥5)**:

1. There is an explicit positive rotation-invariant absolutely continuous line-null A4 measure, given by a one-dimensional Abel inverse density on the disk inscribed in the inner ear core. This also solves every higher step-r target on a regular m-gon for 1≤r<m/2, and a natural angular-weighted variant for arbitrary cyclic polygons.
2. For any fixed integer D≥1 and any regular m-gon with
                m > 8(2D+3)²+12,                                  (1)
there is **no** A4 solution supported only on chambers with winding parameter d≤D. Combined with positive existence this proves that the minimum possible maximum occupied support winding tends to infinity at least on the order of √m over regular polygons. The same obstruction applies to every higher step-r target with 2≤r<m/2. It rules out any universal fixed support-size bound in positive carving, not just triangle/pentagram tiling. No exact sharp asymptotic for minimum d is claimed.

These statements include the odd regular family which has simple interior diagonal crossings by the known Poonen–Rubinstein theorem; for odd m, sufficiently small arbitrary convex perturbations preserve the entire arrangement and the same feasibility/necessary-support conclusions, producing generic rational stocks if desired.

Primary attribution for simplicity only: B. Poonen and M. Rubinstein, *The Number of Intersection Points Made by the Diagonals of a Regular Polygon*, SIAM J. Discrete Math. 11 (1998), 133–156, first-page introduction and Theorem 1 (preprint p.3), https://math.mit.edu/~poonen/papers/ngon.pdf#page=3 . Its odd-m term is exactly binomial(m,4), which implies no interior concurrence of three diagonals. That theorem concerns diagonal arrangement counts, not our Abel density or winding obstruction. No new external priority claim beyond the explicitly proved results is made.

## 1. An exact Abel inverse gives an actual positive regular carving

Let P be the regular m-gon inscribed in the unit circle, centered at 0. Fix integer 1≤r<m/2. Put
            θ₀=rπ/m,  R=cos θ₀>0,  a=R².
Define a rotation-invariant nonnegative measure ρ on the Euclidean disk |p|≤R by giving the squared radial coordinate t=|p|²∈[0,a] density
             m g(t) dt,    g(t)=√(1−a)/(π(1−t)√(a−t)),
and independently uniform angle on [0,2π). There is no atom at t=a. This density is integrable (the endpoint singularity is inverse square root; a<1), positive in (0,a), and absolutely continuous in the plane because Euclidean polar area element is (1/2)dt dθ. Hence it is line-null on every chord. Since R≤cos(π/m), the disk lies within P; for r≥2 it also lies entirely on the inner side of all short r-step chords, at whose distance it is tangent. Boundary contact has zero mass.

For a cap beyond any oriented line at nonnegative distance c from the center, its angular measure at radius √t is 2 arccos(c/√t) if t≥c² and zero otherwise. Therefore cap mass is zero for c>R and otherwise equals
                 (m/π) ∫_{c²}^a arccos(c/√t) g(t) dt.               (2)

The core Abel identity is
            ∫_x^a g(t) dt/√(t−x) = 1/√(1−x),     0≤x<a.          (3)
Proof: substitute t=x+(a−x)u, so the left side becomes
    √(1−a)/π ∫_0^1 du / [√(u(1−u))(1−x−(a−x)u)].
Then u=sin²β and v=tan β give
    √(1−a)/π · 2∫_0^∞ dv / [(1−x)+(1−a)v²]
    =1/√(1−x),
where the last integral is the elementary arctangent integral. All transformations are exact positive integrals; endpoint limits are integrable.

To evaluate (2) without differentiating singular endpoints, use
       arccos(c/√t)=∫_c^{√t} du/√(t−u²).
All functions are nonnegative, so Tonelli's theorem and (3) give
     ∫_{c²}^a arccos(c/√t)g(t)dt
        =∫_c^R [∫_{u²}^a g(t)dt/√(t−u²)]du
        =∫_c^R du/√(1−u²)
        =arccos c−arccos R = arccos c−θ₀.
The c=R case is zero by continuity, and c=0 is valid by the same integration. Thus cap mass is precisely
                 (m/π) max(0, arccos c−θ₀)
on nonnegative c. Taking c=0, the cap is a half disk so rotation symmetry gives half of total mass. We obtain total m(1−2θ₀/π)=m−2r.

For a regular chord spanning a short arc of ℓ original hull edges, 1≤ℓ≤m/2, its distance c=cos(ℓπ/m), principal arccos c=ℓπ/m. Hence its open short cap has mass max(0,ℓ−r). For the complementary long arc use the total m−2r and subtract its short complement; the measure is line-null. Thus every directed cap with ℓ=L+1 boundary edges has exact load
              max(0,min(ℓ−r,m−2r)).
This is the exact higher step-r shaving law from A4-higher-step-shaving-nonmonotone. For r=2, every proper nontrivial short cap has L−1, every singleton ear has zero mass, and total m−4; subtracting complementary caps from total yields exactly 2−e in each original vertex triangle. This proves original fractional A4 for every regular m-gon, including even concurrence. Since the arrangement has finitely many full cells, replacing the positive measure inside each by its mass at one actual strict representative also gives an exact nonnegative atom realization when desired. Weights need not be rational in this analytic construction; for rational perturbations the corresponding finite rational linear feasible system admits rational weights.

### Angular-weighted cyclic variant

For any strictly convex cyclic m-gon on the unit circle, assign the positive hull-edge angular weights u_i=m Δ_i/(2π), where Δ_i is its successive arc angle; Σu_i=m. The same density for any 0<θ₀<π/2 has total m−2c₀ where c₀=mθ₀/π. For every chord cap along an arc with edge-weight sum W, its exact mass is max(0,min(W−c₀,m−2c₀)) by the same chord-distance/long-complement formula (including when an arc exceeds π). If θ₀ is at least half the largest consecutive two-edge arc angle, every singleton ear gets zero. For cyclic stock not contained in a closed semicircle with largest single-edge arc ≤2θ₀, the support disk also lies inside the hull; more generally this follows whenever every edge's minor-side excluded cap is zero and the polygon center lies in its strict interior. In particular, if all two-step arcs are <π, choose θ₀ to meet the largest two-step half-angle while remaining <π/2; the disk is inside each hull-edge and ear complement. This yields a precise angular-weighted shaving variant, not unweighted counts for general polygons. The regular target corresponds to all u_i=1 and c₀=r. Projective images of positive original regular carvings preserve all ordinary chord/cap incidence and hence exact loads as long as the mapped polygon is finite strictly convex in one affine chart.

## 2. Structural support lemma for regular polygons: a majority consecutive block

Fix a point p in the line-null interior of a regular m-gon. We need only examine its actual chamber and may assume, by arbitrary small perturbation within that open chamber, that p is not the center and that none of its red directions is perpendicular to the radius p. The latter condition excludes the finitely many circles ⟨v_i,p⟩=|p|², each with empty interior. Thus both outward and inward open semicircles at p contain red and blue directions (p is strictly interior). Write p=ρ e^{iα}, 0<ρ<1, and rotate coordinates by α.

For a boundary vertex z=e^{iθ}, the ray from z through p meets the unit circle again at
                       f(z)=(ρ−z)/(1−ρ z).
This is an orientation-preserving circle involution; direct half-angle substitution or multiplication verifies the formula and that p lies on the segment between z and f(z). Its positive angular derivative is
          f'(θ)=(1−ρ²)/(1−2ρ cos θ+ρ²).
In particular f'(θ)>1 iff cos θ>ρ. The latter is exactly that the red direction from p to z points outward, meaning its dot product with the radial outward vector is positive. The support-edge gap criterion is: the original open circle arc between two consecutive boundary vertices contains an endpoint f(z_i) iff the corresponding angular gap between red directions contains a blue antipode, i.e. that original hull edge is in ES(p). Since f is involutive, this holds iff the image of that original arc under f contains an original grid vertex.

Write h=2π/m for the angular grid spacing. Let t be the number of outward red directions, i.e. original vertices in the open circle arc |θ|<arccos ρ, a contiguous block. Its t−1 internal consecutive grid gaps lie entirely within f'>1, so their image arcs have length>h, contain a grid vertex, and are all occupied support gaps. Conversely each internal inward gap maps to an arc of length<h and contains at most one grid vertex; equivalently it contains at most one inward blue ray.

There are two bridge red gaps joining outward and inward blocks in the circular ray order. At least one is occupied. Otherwise every blue ray in each open semicircle must lie strictly between the first and last red rays in that same semicircle: no blue ray can occur in either empty bridge gap, and red/blue directions never coincide. Since antipode exchanges the two halves and the two colors, the strict containment of the outward blue range inside its red range becomes strict containment of the inward red range inside its blue range, contradicting the latter's strict containment in the inward red range. This also rules out the empty-bridge case for singleton red ranges (the nonempty blue range could not fit there). Thus the number x of occupied bridge gaps is 1 or 2.

The t−1 outward internal gaps together with its occupied adjacent bridge gap(s) form a consecutive block of occupied original hull edges of length C=t−1+x. All other occupied gaps are inward internal and each contains a distinct inward blue ray; there are exactly t inward blue rays, antipodes of outward reds. So their number u satisfies u≤t. The support size s=C+u is odd (antipodal alternating-run theorem in the star-chain proof). If x=2, C=t+1>u. If x=1 then C=t≥u, and odd s rules out equality. In both cases
                    C ≥(s+1)/2=d+1.
This is the required majority consecutive support-edge block. It is an exact geometric-order argument, including grid endpoints chosen generically within the target chamber.

## 3. Short cluster plus at most one isolated outlier

Suppose s=2d+1≤2D+1. The t−1 outward internal gaps are occupied, so t≤s+1. Put a₀=arccosρ (distinct from the squared radius a of Section 1). The open arc of outward original vertices has length 2a₀, contains t grid vertices and its endpoints are not grid vertices. Hence 2a₀<(t+1)h≤(s+2)h. Consequently
           δ=1−ρ=1−cos a₀ ≤a₀²/2 < (s+2)² h²/8.                 (4)

For any grid vertex other than one nearest in circular angular distance to α, its relative principal angle θ satisfies |θ|≥h/2 (if tie, retain one). In the rotated coordinates the Möbius formula gives
              |tan(θ'/2)| = ((1−ρ)/(1+ρ)) |cot(θ/2)|,
where θ' is the image point's principal angle around α. Thus for those vertices
       |θ'| ≤2 arctan(δ cot(h/4)) ≤ 8δ/h < (s+2)² h.
Here cot(h/4)≤4/h and arctan x≤x. Every image endpoint except at most one therefore lies in the short circle arc centered at α of width 2(s+2)²h. All support labels of bins hit by these endpoints lie in a cyclic label interval of width at most 2(s+2)²+2, enlarging to adjacent endpoints if needed. Set the uniform integer length parameter
                      L=2(2D+3)²+4.
Assume m>4L−4 as in (1), so this arc is short (well below half the circle) and can be unwrapped in increasing label order. If the exceptional endpoint's occupied bin lies in this interval or adjacent to an occupied label of it, enlarge the interval by at most one if needed. Then the entire S lies in a cyclic arc of integer width at most L.

Otherwise there is one isolated occupied outlier bin outside the cluster interval, adjacent to no cluster support label. The remaining exactly 2d labels are in a cyclic interval of width at most L. The majority consecutive occupied block of length ≥d+1 from Section 2 cannot include the isolated label. After cutting outside that short cluster and rotating indices, it is a consecutive substring of the ordered cluster labels
                    a₀<a₁<...<a_{2d−1}.
Any substring of length ≥d+1 among 2d entries contains both middle entries a_{d−1},a_d (to omit either would allow at most d consecutive positions). Since that substring consists of consecutive actual integer labels,
                       g:=a_d−a_{d−1}=1.                          (5)
We have proved the two exact alternatives needed below: either all S fits in width L, or its first 2d labels fit in width L with middle gap one and one additional sorted outlier beyond them. No limit argument or estimate of actual star masses is used.

## 4. A universal tent dual separates all such low stars

Let H=m/2, a half-integer allowed. With the integer L above and H>2L−2, set
           σ=(L−1)/(H−L+1),   0<σ<1,   A=1+σ.
Define a cyclic antisymmetric edge functional on forward lengths 0<l<m:
  for 0<l≤H,  λ(l)=max(A−l, −σ(H−l));
  for H≤l<m,  λ(l)=−λ(m−l).
At l=H both formulas give zero, since first affine value is negative. The branches coincide at l=L by the definition of σ; for 0<l≤L the first dominates and λ(l)=A−l. At half it is continuous, and throughout the open interval (0,m) it is continuous piecewise linear with slopes only −1 or +σ (also after antisymmetric reflection). In particular for any 0<u<v<m,
                    λ(u)−λ(v)≥−σ(v−u).                           (6)
We assign λ([i,i+l])=λ(l) with integer l mod m, an admissible linear functional on oriented dual edge chains. The endpoints l=0,m are not chord edges, and no inequality uses those endpoints. Its value on step two is λ(Z₂)=mλ(2)=m(σ−1)<0.

Now consider any actual physical low support S size s=2d+1≤2D+1 and its odd step-d star. Its edges may be evaluated after cyclic rotation of labels because λ invariant.

Case I: all S labels in a single linear interval of width L. The star has d+1 forward and d backward edges in that order. Every absolute displacement is ≤L, so the signed values are A−(positive displacement) on forward edges, and −A+(absolute displacement) on backward edges. The sum of all signed displacements around a closed cycle is zero. Thus the total star value is (d+1−d)A=A>0.

Case II: 2d cluster labels a₀<...<a_{2d−1} in width L and one outlier k sorted after them (cyclic cut in the appropriate external gap). The short edges consist of d forward cluster edges a_i→a_{i+d}, i=0,...,d−1, and d−1 backward cluster edges a_{i+d+1}→a_i, i=0,...,d−2. The difference of their total forward and backward absolute displacements telescopes to
  Σ_{i=0}^{d−1}(a_{i+d}−a_i)−Σ_{i=0}^{d−2}(a_{i+d+1}−a_i)
              =a_d−a_{d−1}=g.
Hence short-edge λ total is A−g. The two remaining star edges are a_d→k and k→a_{d−1}. Their combined contribution is λ(k−a_d)−λ(k−a_{d−1}), at least −σg by (6); both arguments are strictly between 0,m. By (5), g=1, so total λ(Z_S)≥A−(1+σ)g=0. The argument includes d=1 (empty backward-edge sum) and any outlier distance, including those crossing the half-turn break.

Thus λ is nonnegative on EVERY actual regular-polygon star of support size≤2D+1, in particular all such K₂ core stars. Yet λ(Z₂)<0. A nonnegative A4 representation using only these low stars is impossible. More generally λ(l)<0 for every integer 2≤l<H: on the short branch A−l≤σ−1<0, on the long branch −σ(H−l)<0. Thus the same functional excludes all such low-star decompositions of every higher target Z^(r) for 2≤r<m/2.

Combining with Section 1 yields the rigorous unbounded local complexity:
      for every D, every regular m > 8(2D+3)²+12
      has positive fractional A4, but every such solution uses d>D.
In particular the minimum necessary largest winding is Ω(√m). This is a genuine asymptotic lower family, not a conjectured trend from the earlier finite m15/26/28 examples. We do not give an upper better than the trivial max d≤floor((m−1)/2), nor a universal A4 existence result beyond the stated regular/cyclic angular conditions.

## 5. Transfer to strict generic rational families (odd m)

For odd m, the known Poonen–Rubinstein theorem cited above gives exactly binomial(m,4) distinct interior diagonal intersections in the regular m-gon, so no three intersecting diagonals concur inside. The original hull itself is strictly convex. Hence the full chord arrangement's cyclic crossing order and cell sign patterns persist in some open neighborhood of its vertex coordinates (there are finitely many relevant strict determinant/order conditions). In particular the actual admissible support sets of all chambers, and which are strict K₂, are unchanged under sufficiently small convex perturbations. Alternatively representatives at the finite original cells persist by strict chord signs, and the generic arrangement cell count 1+m(m−3)/2+binomial(m,4) is unchanged, so no additional support patterns can appear. The dual star cone depends only on these patterns, not exact positions. Thus both positive A4 and the nonnegative tent separator for low stars persist to every sufficiently small perturbation of each odd regular m stock. Such neighborhoods contain strictly convex rational coordinate choices. The lower family therefore applies equally to genuine simple-crossing rational stocks, not only special regular/degenerate geometry.

## 6. Exact analytic controls and limitations

The accompanying verifier independently checks exact symbolic Möbius half-angle identity and angular derivative via rational simplification; the Abel rational antiderivative and endpoints after substitutions; principal-angle-domain cap arithmetic for finite regular grid sizes; the symbolic tent intersection and slope sign; and the telescoping displacement identities for many symbolic cluster sizes. It additionally exhaustively checks the star tent values with exact Fraction arithmetic in representative short-window cluster/outlier pattern banks (including integer and half-integer midpoints), and the integer bridge-count implication over broad parameters. These are exact supporting controls for the analytic proof, not numerical angular sampling or a claim they alone establish the general theorem.

The prior separately frozen literal n15/n26/n28 physical certificates have stronger small-n bounds than the asymptotic constants here. This large-scale analytic theorem instead proves positive existence and genuinely unbounded necessary atom winding on a natural infinite regular family. The weighted cyclic variant explains a potential integral-geometric avenue, but does not resolve arbitrary unequal original vertex counts or noncyclic polygons.

Final exact supporting replay: 3 Möbius identities, 3 Abel primitive checks, 2 tent symbolic checks, 48 symbolic telescoping identities, 117 exact principal-angle cap arithmetic checks, 5149 integer bridge-count cases, 1580 all-short-cluster and 40038 one-outlier rational star evaluations across 8 parameter banks. All pass. Symbolic and rational controls are independent of the floating LP discoveries in the finite-stock packets.
