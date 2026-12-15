# Two-sided witnesses and depth-sensitive cuts for 3D ball nets

Use the [clipped wins](clipped-wins.md) budgets. The points have
diameter ≤D and the centers of open balls diameter ≤A in three
dimensions, 0<A,D≤1. Radii lie in an interval in [1,2] of length
B≤A. Every ball-point distance differs from the radius by ≥η,
0<η≤1/64. In the primal direction select original points hitting
every heavy ball; in the dual direction select input balls covering
every heavy listed point. Heavy means incident to ≥N/R of the N
selectable labels, R≥2. Write

    H=1+AD/η,     J=1+(AD)²/η,     W=1+BD²/η.

**Candidate theorem.** In **both** directions, for every fixed
0<ε<1/8 the minimum number selected satisfies

    τ ≤ C_ε R log(2+E/R),      E=√H max{J^ε,√W}.                       (1)

When H≥J^(1+σ) for any fixed σ>0, we can replace E in (1)
by **√(HW)**, with constant depending on σ (§7).

Thus if H≍R^a, J≍R^b, W≍R^c for fixed powers, the worst cost is
Θ(min{H,R}) throughout

    a<2,   a+c≤2;     also a=2, b<2, c=0.

Use J≤H, small enough ε, the H bound and singleton lower in
[radius window](radius-window.md) and [dual palette](dual-palette.md).
For example with A=D=1, η=R^(−19/10), both the common radius and
width B=R^(−9/5) give linear cost. In contrast the previous
common-radius condition in [shrinking arms](shrinking-arms.md)
at A=D=1 needed a<10/7. The endpoint improvement applies e.g.
at A=D=R^(−1/8), η=R^(−9/4), B=0: H≍R² but J≍R^(7/4).
At H≍J≍R² and one common radius, (1)
**does not** imply even o(R log R): C_ε can depend on ε. We
leave this endpoint and the superlinear common-radius lower
at polynomial clearance open.

**Dual consequence.** With unrestricted choice of radii in the
budgeted interval and W≳J^δ for **any** fixed δ>0, the worst cost is

    Θ(min{H,R log(2R),R log(2+W),R log(2+√(HW)/R)}).                   (2)

For instance at fixed powers a,b,c with c>0 this gives cost
Θ(min{H,R}) for a+c≤2 and full logarithmic cost for a+c>2.

If √H J^ε=O(R) for some fixed ε>0, or H=O(R²) and
H≥J^(1+σ) for some fixed σ>0, (2) holds for **all** W with
one more term kR in the minimum if at most k distinct radii are
allowed. Indeed the old R log(2+J+W) upper suffices for the W term
in the first assertion; in the second use (1) directly for that
term and sum (1) over radius classes by [moving lifts](moving-lifts.md)
for kR. The tiled [dual span](dual-span.md) lower applies as in
[common shrinkage §4](common-shrink.md). It chooses radii, not
arbitrary prescribed discrete palettes. No matching superlinear
primal lower at these budgets is claimed.

The proof replaces the thin strip of [shrinking arms](shrinking-arms.md)
with two brackets: separate hits on the two sides in **one**
slope coordinate, then find repeated witnesses on both sides in
the **other** query coordinate. This traps the arm without paying
a strip width. On each cut we count at the actual depth, not just
the minimum clearance. Greater depth enlarges the trap but also
separates the winners. Their effects cancel.

## 1. Local scores and pullback

We only need W<√J and sufficiently large J depending on ε, by
[clipped wins](clipped-wins.md). Use its small patches, dividing
the threshold over the bounded number of label patches and taking
unions. In coordinates with point (v,h), center (w,z), ‖v‖≤cD,
‖w‖≤cA, put S(s)=√(1−‖s‖²). After trivial tests are handled,
the signed score

    (h+r S((w−v)/r)−z)/(AD)

is ≥g=η/(AD) on hits and ≤−g on misses. Call its value on a hit
its depth. We have g≍1/H. Write P=AD, e=BD/A, so P/g≤J, e/g≤W,
B≤A² W/(J−1) and e≤W/(H−1).

For dual selection use normalized query x=v/D and label scores
(r_i S((w_i−Dx)/r_i)−z_i)/(AD), dropping the common threshold.
For primal selection take r₀ the left endpoint of the interval and
use **fixed-radius** scores (h_i+r₀ S((Ax−v_i)/r₀))/(AD).
At a witness ball of radius r put

    λ=r₀/r,       Ax(a)=λw+(1−λ)a.

Subtract from the original signed numerator at label j the loss

    r S((w−v_j)/r) − r₀ S((Ax(a)−v_j)/r₀) − (r−r₀) S((w−a)/r).

This gives the fixed-radius score at x(a) with a common threshold.
The loss is nonnegative, zero at v_j=a and O(B‖v_j−a‖²).
Indeed apply concavity of S to the convex combination of the two
directions with weights λ,1−λ and use its bounded Hessian.
Thus at a=v_i a hit i retains its depth, all misses remain misses
with at least the same gap, and the loss in normalized scores at
any v_j within O(Du) of a is O(e u²).

Use the common squared shrinkage t of [common shrinkage](common-shrink.md)
in either list of scores (swap A,D for primal, using fixed r₀).
Subtract a common reference cap and add a common quadratic in x
as in [shrinking arms §1](shrinking-arms.md), giving strongly convex
scores G_i(x,t) of bounded first and second x derivatives. At t=0
write b_i(x)=∇G_i(x,0). For the **initial** gradients of a trace
use b_i at its true query in dual, and in primal use gradients
at w/A with its original radius r, using any common subtraction.
Their pair distances are comparable, respectively, to

    ‖(w_i−v)/r_i−(w_j−v)/r_j‖/A,          ‖v_i−v_j‖/D.

In primal, on pulling to any a in the horizontal label patch the
pairwise gradient differences change by O(B‖v_i−v_j‖/D), by
smoothness and ‖Ax(a)−w‖=O(B). The pulled queries remain in a
small fixed patch since B≤A.

## 2. A band and a bracket

On n labels work in one band m≤|I|<2m, q=n/m. Put

    d=√H/E in dual,       d=max{√H/E,√H/q} in primal,
    l=1/(d√J),            M=J^(ε/64).

If d>J^(−ε/2), E/q≥J^(ε/2), so the old absolute-threshold
O(q log(2+J+W)) bound suffices. Otherwise

    J^(−1/4)≤d≤M^(−32),     l≤d,     √H/d≤q+E.

In primal first cover traces without ≥m/16 hits in some initial
gradient disk of radius C d, for sufficiently large fixed C.
This costs O(√H/d)=O(q) by [primal triangles §§2–5](primal-triangles.md)
with δ=d: there is no horizontal Dd-disk with that many hits.
This argument needs d≥1/√(J+W), but no upper bound on Wd².
Divide the primal query radii into O(1+Wd²)=O(1+(E/q)²) equal
subintervals so that **within each** W' d²≤2, where W'=1+B'D²/η
uses the new length B'. Recompute r₀, e, W locally, using W for W'
below, but keep d fixed. In dual no subdivision is made and Wd²≤1.

Take a maximal family of the remaining traces of the band with
pairwise intersections ≤b=⌊κ m⌋, κ sufficiently small depending
only on ε. In primal take it **before** subdivision and then count
by subinterval. We will show

    family size ≤ C_ε(q+√H/d)      per subinterval or in dual.         (3)

This gives the band cost O_ε(q log(2+E/q)): sample that many
labels with large enough leading constant. Every trace meets its
assigned family member in >b labels (or is itself a member).
The probability the sample fails to be a κ/2-relative VC net
inside any one member is ≤C_ε exp(−c_ε sample_size/q), by the
binomial tail and fixed-relative-threshold VC sampling. Add a
constant-size local net for each failed member. Use all labels
if m is bounded in terms of ε, so b≥1 below.

Here and later we use a mark bound. Suppose at their own witnesses
members retain many hits after any indicated pull, all other original
misses staying negative. If ≥c₁m of the retained hits have depth
≥h₀ and no gradient disk of radius ρ holds half that many of them,
there are O(1/(ρ√h₀)) such members (when h₀≤1). Indeed, saturate
the top b **of all positive labels after the pull** with mass 1/(2b)
each. Complete with any other b deep labels at that same mass.
Allow convex mixtures. At its own query each average beats any
other member's average by ≥h₀/2: at most b common positives are
paid by the saturated top b; the optional half gains ≥h₀/2.
As in [clipped wins §4](clipped-wins.md) marks x+∇G of these
averages lie in a bounded region and are separated by Ω(√h₀)
between members. Each member gives a segment of length Ω(ρ):
otherwise comparing extreme optional b-subset means in each
coordinate and trimming ≤4b extremes leaves half the deep labels
in one ρ-disk. Pack the thickened segments. In dual this pays
O(√H/d) for traces without the initial Cd-disk above (use all m
hits guaranteed by the band, with h₀=g).

Starting with ≥m/16 hits in a Cd-disk in the initial gradients,
descend the scales u=d,d/M,d/M²,… stopping at l (truncate the
last step). Maintain as core all hits in a chosen Cu-disk, ≥c₁m hits. If u>l
and a disk at the next scale holds ≥c₁m/1000 hits, take all those
as core and divide c₁ by 1000. There are O_ε(1) steps, so c₁ is
bounded below in terms of ε only; choose κ much smaller than its
minimum. At l take the entire core as clip, handled in §3.

Otherwise no disk of radius Cu/M has ≥c₁m/1000 hits. At this
scale put

    h*=M² d² g/u² + C₂ e u².

If ≥c₁m/10 core hits have depth ≥h*, pay O(√H/d) members by
the mark bound. For primal pull at one core label: the loss on
the core is ≤C₂ e u² for large enough C₂, and gradient differences
change by O(Bu)=o(u/M). Thus the mark bound applies with
h₀=M²d²g/u² and ρ=c₃u/M. The same holds in dual without pulling.

Among the other members keep the core hits of depth <h*. In some
coordinate there are three ordered blocks each of ≥c₄m such hits,
with gaps ≥c₅u/M between consecutive blocks (constants may depend
on ε). Indeed in each coordinate take the first and last tenths.
If after leaving those gaps fewer than a tenth lie between the two
inner endpoints, all but three tenths lie within c₅u/M of one
endpoint or the other. Failure in both coordinates would put at
least four tenths in four small disks, impossible. Take the middle
block as clip, and the other two as arms. Use coordinate 1 for
this ordering, splitting the count into the two possible choices.
The clip and arms can use all eligible hits within their defining
intervals. In particular clips have bounded VC dimension: disks in
the initial gradients, depth tests and coordinate intervals are
fixed-complexity semialgebraic tests on labels (clear positive
denominators, split by signs and square).

## 3. Count only occupied squares

Fix one scale and bracket choice. By [trapped slopes §3](trapped-slopes.md),
on a Bernoulli sample S₀ at rate C₀/m, C₀ sufficiently large
depending on ε, in expectation a constant fraction of members
have distinct nonempty restricted clips and full restricted depth
(cardinality) ≤s=8C₀. Indeed the clips have size Ω_ε(m) and
pairwise intersections ≤b, so apply the unit-distance sampling
argument to clips and Markov to full traces. Retain such members.

For each sampled clipped i use the actual query in dual and
the pull x(v_i) in primal. Grid these normalized queries at side

    δ=c₆/(√J u),       c₆ l≤δ≤c₆ d

for small enough c₆. The count of retained signatures is O_s(1)
times the number of distinct incidences (i, square containing such
a query). Here are the details.

* In dual, within each query square bin label directions (w_i−v)/r_i
  at a representative v, with side Au. A clip meets O(1) bins:
  its gradient diameter is O(u), and direction differences change
  by O(BDδ)=O(Au) since e≲W/H≲l². Group by a bin and include its
  constant neighborhood. The chart of [clipped wins (5)](clipped-wins.md)
  gives true halfspace tests on three coordinates for participating
  labels per group, with error divided by η at most
  C(Ju²+W)δ²≤C'c₆².
* In primal bin v_i at side Du and take one v₀ per bin. Group
  clips by one occupied bin and the square of x(v₀), including
  neighboring bins as needed. For each clipped i the displacement
  of x(v_i) from x(v₀) is O(eu)=O(δ), since Wd²≤2 and J≤H.
  Use the same chart with origin v₀. The slope parameter changes
  by O(Aδ) since (w−v₀)/r=(Ax(v₀)−v₀)/r₀.
  Subdivide radii within the group a further constant K times.
  The error divided by η is ≤C(Ju²δ²+W u²/K)<1/2 for large K
  and small c₆. This tests **original** membership, not a pulled
  approximation.

In either case each incidence participates in O(1) groups and all
restricted clipped hits are among the participating labels. The
true full restrictions there have size ≤s and hence O_s(1) times
the participating label count possibilities by 3D halfspace
shallowness. Each gives ≤2^s subsets. For the final l-clips this
finishes (3) by the ordinary O_s(|S₀|+√H/d) win count of
[clipped wins §2](clipped-wins.md), since δ=c₆d. We show the same
incidence bound for the bracketed clips.

## 4. Opposite witnesses at comparable scales

Choose one actual retained witness per incidence. For each label
i take a maximal δ-separated subset (losing a constant factor).
Repeatedly cluster the current r-separated set, starting at r=δ,
around a maximal Mr-separated subset, assigning each witness to
a representative at distance ≤Mr. Continue on the representatives
until r≥d. There are O_ε(1) levels; final representatives cost
O_s(|S₀|+√H/d) by the ordinary win count at side d.

Within a cluster of diameter T₀, all but O(1) points x have two
other witnesses y,z satisfying, for a dyadic L≥δ,

    L≤‖y−x‖<2L,     8192L<T=‖z−x‖≤2ML,     L≤Md,
    (y₂−x₂)(z₂−x₂)≤0.                                                 (4)

In fact choose z as a diameter endpoint at distance ≥T₀/2.
On the opposite side in coordinate 2, allowing ties, take a
neighbor y at distance <T₀/32768 if possible. Among failures of
one side choice, every pair is separated by ≥T₀/32768, so there
are O(1) by planar packing (singletons trivial). These exceptions
cost O(1) per next representative. Iterating this constant loss
only O_ε(1) times is harmless. Use L from δ,2δ,… for the charges.

Cross the middle half of [x,y] by a grid cut of spacing L/8 normal
to the larger displacement coordinate. By the common lift in
[common shrinkage §2](common-shrink.md), for v=x,y,z there are
weights β_v summing to one with

    β_x,β_y≥1/8,    c₇/M²≤β_z≤128L²/T²,    p=Σβ_v v,

where p lies on the cut, ‖p−x‖≤3L, and the common squared shrinkage
is t=8Q²L², Q=D in dual and A in primal. The lower bound on β_z
follows because the pair x,y gives at most 4Q²L² of the variance
and the remaining terms are O(β_z Q²T²). Write h_v for i's
original normalized depth at v's witness and G=Σβ_v h_v. Then

    g≤G≤h*≤C M² d² L².                                                 (5)

Indeed uL≥c₆/√J, and e u²/L²≲(W/H)J u⁴≲d².

As in [shrinking arms §4](shrinking-arms.md), at (p,t) every
label missing from the three original traces loses to i by ≥c₈G.
Also the absolute score difference against j there is at most
C Σβ_v |Δ_j(v)|, where Δ_j(v)=G_j(v,0)−G_i(v,0).
Both follow by averaging powers on i's sphere, then factoring
powers into score differences times uniformly bounded positive
factors. In primal the three **individual** pulls keep i's depth
and do not help any original miss.

On a cut at one level and one L, the charged x's per same label
need not be L-separated. Color them with O(M²) colors per label
to give distance >10L in each color: their separation is at
least r and L≤2Mr. Then same-label positions p within a color
are >4L apart. Independently half-sample S₀, retaining a charge
when i survives but all other sampled hits of the three traces
are removed. Each survives with probability ≥2^(−3s).

In this common half-sample count one color and depth bin V≤G<2V.
On **any union of k intervals of total length a** along the cut
the count is

    O(k+√(a/V)).                                                       (6)

Indeed along the ordered positions, successive position and
winning derivative increments have product ≥c V, by convexity
and the opposite gaps for distinct winners, and strong convexity,
same-label separation and (5) for equal ones. The derivatives
increase even between intervals and have bounded total range.
Merge overlaps and sum square roots by Cauchy–Schwarz **once over
the union**. Paying the full derivative budget in each interval
would not give (6).

## 5. A trap without a thin strip

If V≥M^(−8)uL then u≤L for large J by (5). Apply (6) on the
whole cut: the count is O(M⁴/√(uL))=O(M⁴/u). Otherwise put

    F=V+(P u²+e)L²+e u².

Here F≤C M^(−8)uL: use u≤d, L≤Md, e≲l²≤u² and e u²≲d²L²;
more directly e u²/(uL)≲W√J u²/H≲1/√J. The final e u² in F
pays for primal pulls and can be omitted in dual.

At x choose any j on one arm and k on the other, both outside
the traces of y,z. There are Ω_ε(m) choices on each side by the
intersection bound. For their gradient differences b=b_j(x)−b_i(x)
and b'=b_k(x)−b_i(x), orient coordinate 1 so that

    b₁≥c u/M,     b'₁≤−c u/M,    ‖b‖,‖b'‖≤C u.

This survives the primal pull since B=o(1/M). For v=y,z write
Y_v=Ψ_i(v)=v−x+O(‖v−x‖²) in the chart of
[shrinking arms (4)](shrinking-arms.md). Then

    Δ_j(v)−Δ_j(x)=b·Y_v + O((P u²+e)‖v−x‖²),
    b·Y_v≤C M² F,       b'·Y_v≤C M² F.                               (7)

Indeed Δ_j(x)≥−h_x−O(e u²) and Δ_j(v)≤h_v, with all h_v≤CM²V
by the weight lower bounds. For the primal chart the common radius
has no e term in its Taylor remainder.

The two signs in (7) imply |(Y_v)₂|≥c‖v−x‖/M: otherwise the
first coordinate has magnitude comparable to ‖v−x‖ and one of
the upper bounds fails. Since ‖v−x‖≤2ML≤2M²d, coordinate 2
preserves its sign from v−x. **These signs are opposite** by
(4). Take a convex combination of Y_y,Y_z annihilating coordinate
2. Both coefficients are ≥c/M². By (7) the remaining coordinate
has absolute value ≤C M³ F/u. Its product with b₁ is thus bounded
in absolute value by C M³ F. Applying (7) once more to undo the
combination gives

    |b·Y_y|, |b·Y_z| ≤ C M⁵ F.

Using the first identity of (7), the lower bound at x and the
upper bound at y gives |Δ_j(v)|≤C M⁵ F for all three v.
Consequently at the common lift

    |G_j−G_i|≤C M⁵ F,     |∂_cut(G_j−G_i)|≥c u/M.                    (8)

For the derivative, |b·(y−x)|≤C M⁵ F+C uL²=o(uL/M). Thus b is
nearly perpendicular to the chord, and has a component Ω(u/M)
along the cut. Moving to the lift costs O((u+e)L)=o(u/M) by
[shrinking arms (5)](shrinking-arms.md).

## 6. Cancellation at the actual depth

After the half-sampling take an independent Bernoulli sample of
all labels at rate C₀/m. With probability bounded below per charge
this supplies an eligible j and ≤16C₀ hits of the three traces
together, by the arm size and Markov. Use its union with the
half-sample on the **entire cut**. At most 16C₀ scores beat i at
p, since all original misses common to the three traces lose.
The set above i, appending either i or j (or exchanging j for i
if already present), gives two bounded positive equal-size sums
within C M⁵ F of optimal, with derivative gap ≥c u/M.

For each such size the maximal sum is convex of bounded derivative
range. As in [trapped slopes §5](trapped-slopes.md), the supporting
tangents of the two near-optimal sums force a slope increase
Ω(u/M) over an interval of radius C' M⁶ F/u about p, by comparing
secants to the right and left. This radius is o(L), so one may
extend the cut slightly inside the fixed chart. A maximal disjoint
collection and constant dilations therefore cover the successful
charges by O_s(M/u) intervals of total length O_s(M⁷ F/u²).
Use (6), still on the original half-sample, and take expectations
over the two samples. For this color, cut and depth bin we get

    O_s(M⁴/u · √(F/V))
      = O_s(M⁴/u · (1 + √J uL + √W L + √W u)).

This is where the gap and the near-tie loss cancel; bounding the
gap everywhere by g instead would pay √(V/g). The large-V case
also satisfies this estimate. There are O(1/L) cuts, and

    1/(uL)≲√J,    √W/u≲√J,    √W/L≲√J

by u≥l, u≤d and Wd²≤2. Thus a color and a depth bin at this scale
cost O_s(M⁴√J). There are O(M²) colors, O(log(2J)) scales L and
O(log(2J)) depth bins, since h*/g≤M²d²/l²+C₂W d². Including
the O_ε(1) levels and exceptions of §4, the total incidence count
is

    O_ε(|S₀| + √H/d + M⁶√J log²(2J)) = O_ε(|S₀| + √H/d).

Here d≤M^(−32) and J≤H. Take expectations over S₀ and sum over
the boundedly many bracket choices and scales u to prove (3).
The band repair of §2 and geometric summation over doubling m
now give (1).

## 7. The linear endpoint for a shrinking diameter product

Suppose H≥J^(1+σ) for fixed σ>0. Here one can **remove** the J^ε
term, not by sending ε to zero in (1), but by changing coordinates
in the two brackets. Use E=√(HW) instead. Again W≥√J or bounded
J is already covered. Replace the scales of §2 by

    M=J^(min{1,σ}/128),    d=1/√W in dual,
    d=min{1,max{1/√W,√H/q}} in primal,       l=1/(d√J).

Skip the d>J^(−ε/2) shortcut. Now J^(−1/4)≤d≤1 and

    J/H≤M^(−128),    P≲J/H,    e≲(J/H) l²

(the last estimate after the same primal subdivision, Wd²≤2).
If d=1 in primal there are no initially dispersed traces since
the initial gradient diameter is bounded. Otherwise the same
dispersed cost is O(q). Always √H/d≤E, so (3), the same polynomial
subdivision count and repair give the desired band bound.

The width of a witness cluster is no longer necessarily o(1/M).
Here is the change needed to preserve the opposite signs in §5.
In either list after any pull let Q be the query diameter budget
as in §4 and K the horizontal label budget (KQ=P). Write a_i for
horizontal label position and R_i for radius (R_i=r₀ throughout
in primal). Define

    s_i(x)=(a_i−Qx)/R_i,     p(s)=−∇S(s),     T(s)=(Dp(s))^(−1),
    Z_i(x)=R_i [p(s_i(0))−p(s_i(x))]/Q.

All T are symmetric and uniformly positive definite with bounded
inverse. The maps Z_i are uniformly bi-Lipschitz by their
Jacobians Dp(s_i(x)). The Taylor chart used in (7) is exactly

    Ψ_i(v)=T(s_i(x)) [Z_i(v)−Z_i(x)].

Indeed differentiate R_i[S(s−Q(v−x)/R_i)−S(s)] with respect to
p at s=s_i(x) and divide by Q.

* If Q≤M^(−32), keep the original coordinates. The error in
  Ψ_i(v)=v−x+O(Q‖v−x‖²) is then small enough for the sign argument.
* Otherwise K≲M^(−96). In §2 use initial gradients multiplied by
  the **same matrix per trace** T(−Qx₀/r₀), with x₀ the original
  normalized query before pulling and r₀ the reference radius.
  Comparability and bounded VC dimension persist by smoothness
  and fixed algebraic complexity. This matrix differs from
  T(s_i(x)) by O(K+B) at each query: ‖a_i‖=O(K);
  dual radii differ by ≤B≤K, and in primal Q‖x−x₀‖=O(B)
  with B≲W/J≲J^(−1/2). Thus b and b' in (7), after
  multiplication by T(s_i(x)), have opposite first components
  of magnitude ≥c u/M. The high-depth packing still uses the
  original, untransformed marks: a small disk of their gradients
  maps into a disk of comparable size.

  In (4) keep **all distances, cuts and lifts** unchanged but
  compare the second coordinates of Z_i instead of the raw
  second coordinates. The exception proof needs only an ordering,
  not Lipschitz estimates on the order. Apply the elimination
  of §5 to Z_i(v)−Z_i(x) and the multiplied gradient differences.
  The dot products are precisely those of (7). Bi-Lipschitz
  bounds give the same lower bounds on the second coordinates
  and on the two interpolation weights. No approximate change
  of sign is needed in this case.

For clarity, the smallness estimates that used d≤M^(−32) have
the following replacements. By uL≥c₆/√J and Wd²≤2,

    h*/L² ≲ M² d² J/H + (J/H) W u⁴ ≲ M^(−126).

Also (P u²+e)L/u≲J/H since L is bounded by the fixed patch
and e≲(J/H)u². The e u/L term is still O(1/√J). Thus the
large-V count and F≤C M^(−8)uL in the small-V case are unchanged.
For (8), in the **original coordinates** use

    |b·(y−x)| ≤ C M⁵ F + C ‖b‖ L².

The second error is small relative to ‖b‖ L by the initial fixed
patch size, and so is the first by ‖b‖≥c u/M. The derivative
change at the lift is O((‖b‖+e)L), again a small fraction of
‖b‖. This retains the required component along the cut. Finally
M⁶√J log²(2J)=O(√H) by the assumed power gap. The §6 count now
finishes the endpoint proof, with constants depending on σ.

## Checks

Run `python3 -B bracketed_depth.py | diff -u BRACKETED-DEPTH-CHECK.txt -`.
The deterministic finite tests check the powers, the two-bracket
argument including a same-side failure, pullback, the exact
transported chart, witness selection and depth cancellation. They are not a formal proof.
