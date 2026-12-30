# The exact four-crossing circle-fence order: Theta(kappa log kappa)

## 1. Statement; distinct from the heavy-net problem

Let T(kappa) be the least number of arbitrary ambient planar points required to meet EVERY true ellipse of exact aspect kappa, arbitrary rotation, translation and positive uniform scale, whose boundary has four distinct proper crossings with a fixed unit circle. There is no point-stock weight or heaviness condition in this definition. Then
    T(kappa)=Theta(kappa log(2+kappa)),       kappa>1,
with absolute constants, and T(1)=0 (there are no disk four-crossing queries). More precisely T(kappa)=1 for 1<kappa<=sqrt(2), and T(kappa)>=2 for all kappa>sqrt(2).

The upper is the actual tangential/radial fence in ../c4_circle_tangential_radial_fence, which handles all genuine >=3-circle-intersection ellipses and their relevant limits. The matching lower below uses a continuum of symmetric chord-tip ellipses and an explicit probability measure on their physical size/orientation. Thus the previous additive universal fence O(kappa log kappa) is genuinely sharp for this **pure four-crossing piercing task**. It does NOT rule out a smaller additive repair in an epsilon-net where only sufficiently heavy queries and those missed by other chosen points matter.

## 2. Actual four-crossing chord-tip family

Take kappa sufficiently large, a in [4/kappa,a0] where a0=1/8 (fixed). Set b=a/kappa and c=sqrt(1-a²). For each orientation theta take the ellipse with center c N_theta, radial semiaxis b, tangential semiaxis a, where N_theta is unit radial at theta and V_theta its orthogonal tangential unit vector. In its rotated coordinate system x=z·N_theta, y=z·V_theta the actual membership test is
    (x-c)²/b²+y²/a² <=1.
This is precisely the ellipse whose half major-chord endpoints are (c,±a) on the circle. On x²+y²=1 its defining residual factors exactly as
    (x-c)²/b² + (1-x²)/a² -1
      = (x-c) [(x-c)/b² -(x+c)/a²].
Thus the boundary intersections have x-coordinate
    c  and  c (kappa²+1)/(kappa²-1).
Both are distinct positive values strictly below 1: the second is <1 iff
    a² > 4 kappa²/(kappa²+1)²,
which follows from a>=4/kappa. Both x-roots are simple and y=±sqrt(1-x²) nonzero, so the ellipse has four distinct proper circle crossings. Its two circle components are actual arcs, not a selected four-point surrogate.

Use dyadic scales s_j=(4/kappa) 2^j with 2s_j<=a0. The number L of such scales is Theta(log kappa) for large kappa. At each j choose a uniformly in [s_j,2s_j], and independently theta uniformly on [0,2pi). Finally choose each of the L scales with equal probability. This is a probability measure on actual four-crossing ellipses at exact aspect kappa.

## 3. Probability an arbitrary point lies in a sampled ellipse at one scale

Fix any physical point z, r=||z||, and write h=1-r², h_+=max(0,h). For a sampled ellipse of scale s and coordinates x,y as above, put d=x-c. If it contains z then
    kappa² d² + y² <= a²
and since y²=r²-x² and c²+a²=1, exactly
    (kappa²-1)d² - 2c d <= h.
Completing the square gives
    |d-c/(kappa²-1)|² <= c²/(kappa²-1)² + h/(kappa²-1).
In particular
    |d| <= C (kappa^(-2) + sqrt(h_+)/kappa) =: D_h.       (1)
This improved radial-deficit bound is uniform over the scale; it exploits the ACTUAL chord-tip ellipse equation, not just the crude strip width b.

Membership also implies the original simple bounds |d|<=b<=2s/kappa and |y|<=a<=2s. Since a<=1/8 and s>=4/kappa, they give x=c+d>0.9, r>=0.9, and
    |h|=|1-r²| <= C s².                                  (2)
Indeed r²>=x²>=(c-b)²>=1-a²-2b and r²<= (c+b)²+a²<=1+2b+b²; b<=2s/kappa<=s²/2. For fixed z, the bound |y|<=2s with x>0.9 restricts theta to one short circular angular interval of length O(s) around arg(z); if r=0 membership is impossible. This interval is independent of the sampled a within [s,2s].

For any fixed theta in this angular interval, x is fixed. The center radius function c(a)=sqrt(1-a²) is decreasing with derivative magnitude a/sqrt(1-a²)>=s on [s,2s]. Therefore (1) restricts a to an interval of length at most 2D_h/s. Relative to the uniform a-sampling from an interval of length s, its conditional probability is at most min(1,2D_h/s²). Multiply by the O(s) angular fraction:
    Pr_s(z in ellipse) <= C s min(1,D_h/s²)
                         <= C D_h/s
                         <= C (1/(kappa² s) + sqrt(h_+)/(kappa s)).        (3)
There is no such incidence for any a,theta at that scale unless (2) holds.

## 4. Sum the scales and pierce all

Sum (3) over the dyadic list. The first term has geometric sum <=C/kappa because the first s is 4/kappa. For the second term, if h_+=0 it is zero; otherwise condition (2) eliminates all scales smaller than c' sqrt(h_+) (for an absolute c'>0). Over the remaining dyadic scales, sum sqrt(h_+)/s <=C, again a geometric series dominated by the smallest allowed one. Thus for every ambient point z,
    sum_{j=1}^L Pr_{s_j}(z in ellipse) <= C/kappa.
Under the full equal-scale probability mixture, Pr(z in sampled ellipse)<=C/(kappa L). Every finite weak piercing set of M points hits a random such ellipse with probability at most M C/(kappa L) by the union bound. If it hits all actual four-crossing ellipses, that probability must be one; hence M>=c kappa L = Omega(kappa log kappa). The matching upper follows from the actual radial fence already proved. Nothing is inferred from a random finite data simulation.

For 1<kappa<=sqrt(2), the exact origin threshold from ../c4_circle_weak_sqrt2_thin_phase shows every four-proper-crossing ellipse contains the origin strictly; such ellipses exist (take center origin, a=sqrt(kappa),b=1/sqrt(kappa)), so T=1. For kappa>sqrt(2), their full-family intersection is convex and rotationally invariant. Were it nonempty, it would contain the origin by also containing the antipode of any one member point. But the exact origin-excluding four-cross ellipse witness exists at every such aspect; therefore that intersection is empty, proving T>=2.

## 5. Restricted heavy-net lower on uniform circle stocks (not an improved leading constant claim)

An additional scale-dependent lower follows on a sufficiently dense equally spaced finite circle stock. The two interior arcs of every symmetric chord-tip ellipse above each have angular size
    arccos(c) - arccos(c (kappa²+1)/(kappa²-1))
      = integral_c^(c (kappa²+1)/(kappa²-1)) 1/sqrt(1-x²) dx
      >= [2c/(kappa²-1)]/a >= c0/(kappa² a).
Hence for s<=c1 R/kappa² with a sufficiently small absolute c1, every ellipse of that scale has total angular arc fraction at least 2/R. On the equally spaced circle stock of N>=say 8R points, actual memberships in two open arcs lose at most four labels compared with angular fraction times N, so they are all 1/R-heavy (choose N larger if desired). This holds uniformly over orientation.

Retain precisely the dyadic scales above with 2s<=a0 and s<=c1 R/kappa², whenever the list is nonempty. For sufficiently large kappa and R/kappa (absolute thresholds), their number is Theta(log(2+min{kappa,R/kappa})), up to absolute adjustments to initial and terminal scales. The same unnormalized sum bound in Section 4 applies to any such subset of scales. Normalizing by the smaller number gives actual weak lower
    Omega(kappa log(2+min{kappa,R/kappa}))
on a finite uniform circle stock in that regime. This is not generally larger than the elementary Omega(R) lower; in particular it can be o(R) if kappa=o(R). It is stated to distinguish the sharp pure fence from the genuinely heavy query problem. The recently proved sharp weak leading regimes (kappa log kappa=o(R) and kappa/R→infinity) retain their own separate proofs.

## 6. Exact finite controls

replay.py constructs actual rational Pythagorean choices of a,c, aspect kappa and rationally rotated ellipses in several dyadic bins. It checks their genuine four-crossing residual factorization and distinct roots in x∈(0,1), and verifies actual rational probe membership against the exact completed-square radial-deficit identity and its quantitative bound (1), including points near or outside the carrier. The replay checked 96 actual strict four-cross parameter controls, 18,432 actual oriented ellipses, 258,048 exact membership tests and 51 included-probe radial-bound evaluations. The rational orientations and sizes support geometry checks, not a discretization of the continuum probability proof.
