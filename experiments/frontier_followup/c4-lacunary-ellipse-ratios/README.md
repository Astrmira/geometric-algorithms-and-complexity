# C4: one accumulating sequence of ratios already costs the full bucket

Write P(S,R) and D(S,R) for the worst minimum primal and dual strong
1/R-net sizes for axis-parallel ellipses, as in
[the broad-palette note](../c4-prescribed-binary-profiles/README.md), but
use **horizontal / vertical** semiaxis ratios here. Exchanging axes
reciprocates the convention. R is real, R ≥ 2. Primal selects input
points to hit every heavy ellipse; dual selects input ellipses to cover
every point of high depth. Lower bounds below have strict finite
incidences and strictly heavy missed queries. Put
a(x)=1+α(x), with [Note 38jn's convention](../../../notes/38jn_formal_proof_and_second_moment_for_full_2b.md).

**Theorem.** Suppose S contains, for some B ≥ 2, b > 0, 0 < w ≤ 1,

    b(1 + w B^(−j)),    j = 1,…,s.

Then, with absolute constants and U=min(s,R),

    P(S,R) = Ω(R a(U)),            D(S,R) = Ω(R log(2+α(U))).

The ratios need not contain b. Even if w tends to zero arbitrarily fast,
the orders do not change. All witnessing ellipses may have a common
interior point, and the finite test points may all be strictly exposed
vertices of their convex hull. The two problems can use different
instances. Only the displayed ratios are needed, with centers and scales
free. The same bounds hold for the arithmetic offsets b(1+w j/s),
1 ≤ j ≤ s (see §3).

Consequences:

* For the single prescribed countable palette S={1+2^(−j): j ≥ 1},
  or **any** infinite progression of the displayed kind, the exact orders
  are Θ(R a(R)) and Θ(R log(2+α(R))). Indeed all ratios lie between b
  and 2b, so [129](../../../notes/129_uniform_ellipse_aspect_bound.md)
  and [38jo](../../../notes/38jo_transposed_tables_and_sharp_dual_nets.md)
  give the matching upper bounds after stretching. Even a finite
  truncation suffices whenever a(s)=Ω(a(R)), e.g. s=⌈log₂ R⌉ for
  sufficiently large R. More generally an arbitrary bounded bucket
  containing such progressions of unbounded lengths suffices; bases,
  centers and widths can change with length. These are **not** tight
  finite-s claims when α(R) is much larger than α(s).
* **Sharp bit budget versus width.** For every integer J≥1 take only
  the first ⌈log₂ R⌉ ratios **1+1/(J·2^j)**. Both full orders hold
  with integer point coordinates, ellipse centers **and semiaxes**
  of Θ(log R + log J) bits in the worst parameter, still with common
  interior and exposed points. This is order-optimal even if allowed
  the whole open interval (1,1+1/J). In particular polynomially small
  excess over circularity and polynomial coordinate grids can coexist.
  This is existential, not a bound for realizing any specified table
  or a forecast of practical instance sizes.
* **C7 corollary.** At most n cubics on all of ℝ, with integer
  coefficients of O(log n) bits and leading terms **negated powers of
  two** (precisely −2^j, j ≥ 0), can have
  Ω(n a(n)) strict winner changes on their upper envelope. This is the
  unrestricted order. It says nothing about realizing every particular
  order-three word.

Unlike a wide geometric progression of the **ratios**, these are
progressions of the **offsets from one limiting ratio**. Every ratio
1+2^(−j) lies in the same base-4 bucket. There is no interval, no
arbitrarily fine relative mesh on a subinterval spanned by many of these
ratios, and no log-spread term to exploit. The main new step is to make
the full-cubic recursion respect a multiplicative lattice exactly.

## 1. Lock the cubic coefficients without rounding the old construction

Use the table T(d,m) of
[38jl §§1–6](../../../notes/38jl_recursive_realization_by_full_cubics.md).
For clarity, each letter belongs to one ordered active port of width m
and d−1 frozen rows. At d=1 make two ports. At m=1 make two singleton
ports, each followed by d−1 singleton frozen rows of its own letter.
Otherwise let A=T(d,m−1) have f ports and O=T(d−1,f). For each port g
of O insert a copy of A; append the ith letter of g at the ith active
port of this copy. Freeze the old port g immediately after the copy.
Keep all inherited frozen rows. Each frozen row may be cut into disjoint
consecutive blocks, in reverse block order, retaining within each block
just its members. Only frozen blocks are used as data below.

We strengthen the realization in 38jl. For any prescribed multiplicative
coset z B^ℤ, z>0, impose, simultaneously,

    all active times in B^ℤ,        c_v in {0} ∪ z B^ℤ,
    P_v(x) = −c_v x³ − a_v x² + b_v x − κ b_v².

The **same** coset is used by every letter. No constraint is put on
the times of frozen rows. The other invariants of 38jl are unchanged:
given ranks λ₁,…,λ_m=1 with successive quotients ≥100, parameters
0<κ,η≤λ₁/1000 and separation G>1 (increase to ≥100/(κλ₁)),
at each port time t the quantity

    q_v(t)/t = b_v/t − a_v − c_v t

is common to its letters, and at rank i the errors
|b_v/t−λ_i|, |a_v−λ_i|, c_v t are ≤η. Each port and any other row
are separated by a factor ≥G. At every row the scores
S_v(x)=P_v(x)/x² of members exceed all nonmember scores and are ≥−2.
As there, reserve every possible cut block, to be used when its cut
is chosen. The base cases use c=0, b_v=λ_i t, a_v=λ_i and successive
times multiplied by the least power of B ≥G, starting at 1.

Here are the changes to the induction; the order of choices matters.

1. Put h=λ_(m−1). Build A with the parameters of 38jl §4
   (rank vector λ_i/h for i<m, κ_A=κh, η_A=η/100,
   G_A=max(G,1000,100/(κ_A λ₁^A))) and coset **(z/h) B^ℤ**.
   Normalize its largest time to ≤1 by dividing times and b's by the
   least B-power at least that maximum and multiplying c's by the same
   power. This preserves both locks. For port times X_i, common
   q^A(X_i)/X_i values r_i, put D_i=X_i(1+h r_i), D=D_f,
   λ_i^O=D_i/D. This is the original exact choice, not rounded.
2. Let ρ≤1 be a positive lower bound on the internal frozen score
   gaps in A. Put ω=(λ₁^O)²; this bounds below every nonvacuous
   in-versus-out difference of (λ_l^O+λ_r^O)y−y² for the cut [l,r]:
   the outside loss from the endpoint value is a product of two
   rank gaps. Put ξ=min(η,hρ)/100. Choose δ to be the **largest
   B-power** satisfying all four upper bounds in 38jl (7) and two more:

       δ ≤ min{ξ/100, 1/(100G), λ₁^O/(10000κ), ω/(1000κ),
               ξ/(100B), h min_{c^A>0} c^A / 4}.

   Omit the last bound for an empty minimum. Put K=δD. Only now
   build O with coset **(z/K) B^ℤ**, κ_O=κK,
   η_O=min(λ₁^O/1000, ξX₁/(100D), ω/1000),
   G_O=max(100/(κ_O λ₁^O), 4G/(δX₁)).
3. As in 38jl, for old port g at time t_g put H_g=δt_g and
   u_gi=H_g X_i. These new active times are B-powers. Keep inherited
   outer frozen times, multiply inner times by H_g, and put each new
   block [l,r] at t_g(1−κ_O(λ_l^O+λ_r^O)). For outer letters put
   q_v(x)=K q_v^O(x)−x, so S_v=K S_v^O−1 and the lock holds.
4. **Reuse a deadline rather than adding another.** For an inner letter
   w attached at port i in copy g, let e_w=0 if c_w^A>0; otherwise
   let e_w be the least element of z B^ℤ ≥4/t_g. Set

       Δ_w = q_v(u_gi)/u_gi − h r_i + e_w u_gi,
       q_w(x) = h H_g q_w^A(x/H_g) − e_w x² + Δ_w x,

   where v is the appended outer letter at that port. Thus
   c_w=h c_w^A/H_g+e_w. Exactly one summand is nonzero, in z B^ℤ.
   If inherited, c_w≥4/t_g by the new bound on δ; if fresh this
   holds by choice. In particular **both** kinds expire on time.
   The old unconditional addition 4/t_g would generally leave the
   multiplicative lattice.

For verification of the gap estimates, b_v/u_gi differs from
1+h r_i by ≤ξ/100 by the choice of η_O. Also |a_v−1|≤2K,
c_v u_gi≤Kη_O, and 0≤e_w H_g≤4Bδ. Thus |Δ_w|<ξ.
The new common q/t value is exact, and the errors of the three inner
parameters are ≤hη_A+ξ+4Bδ<η. The outer errors are ≤η by the same
bounds and |r_i|≤3η_A. All a's are positive. Spacing is as in
38jl §5 since only δ was decreased, before choosing G_O.

For inner rows the identity is now

    S_w(H_g X) = h S_w^A(X) − e_w H_g X + Δ_w.

The e term need not be common! Because X≤1, the member–nonmember
gap is still ≥hρ−4Bδ−2ξ ≥ hρ/2, and members score >−1/10.
For x≥0.9t_g all these inner letters score at most
2δt_g/x−4x/t_g<−3. Before their first port by a factor G, the
negative quadratic in b/x gives score <−10. At an inner frozen row
all outer letters are either in this latter regime or score
≤2/G−1<−1/2 because their a≥1. At an outer frozen row the old
within-outer gap is multiplied by K and members score ≥−1−2K.
At a new cut row the outer comparison is unchanged: in O at
x=t_g z', z'=1−κ_O τ, τ=λ_l^O+λ_r^O, subtract the port's common
q/t and divide by κ_O. For β=b^O/t_g, γ=c^O t_g the result is

    τ(β/z'+γ)−β²/(z')²,

within 30(η_O+κ_O)<ω/3 of τλ_i^O−(λ_i^O)². Other outer ports
are separated from these members in O by at least λ₁^O/4
by the two tails in 38jl (5) (z'≥0.9, G_O≥100/(κ_O λ₁^O)).
New-row members in the merged table score ≥−2. These inequalities
also exclude other copies. At active rows the port estimates and
the same two tails give strict separation. This proves the induction.

## 2. The exponent budget

Let L be the total number of letters, d the column length before
removing the active port, and choose at the root z=1,
λ_i=B^(−10(m−i)), κ=η=B^(−10m−10), G=100/(κλ₁).
There is an integer W≥10, **at most 2^poly(L+d)** with absolute
polynomial independent of B, for which M=B^W bounds

* all absolute polynomial coefficients and row coordinates;
* reciprocals of all nonzero c's, all strict incidence margins
  |y−P_v(x)| and all distances between distinct row abscissae.

Here and below W may be increased by an absolute constant. This is a
log-magnitude bound, not an estimate of the exact arithmetic bit
lengths for real B. Details to ensure that tiny cancellations do not
invalidate it:

* Use the smaller of 1 and the following certified positive gap for
  each merge (ρ_A,ρ_O are child gap certificates):

      min{1/8, hρ_A/2, Kρ_O, Kκ_O ω/3, Kλ₁^O/4}.

  This follows from §1. For singleton base frozen rows after the
  second port, the gap is ≥(t₂−t₁)/(2x) by subtracting the two
  scores, hence ≥t₂/(4x); all earlier frozen rows have gap ≥1
  against the future port. Use the last base time to bound x above.
  A vacuous gap can be 1. Times remain distinct for a chosen cut:
  distinct blocks of the same cut have strictly ordered endpoint sums,
  separated by ≥λ₁^O, and every other separation is inherited,
  scaled or protected by the port spacing. Thus one can propagate
  an absolute separation certificate using the minimum of the child
  separations (inner multiplied by min H_g), the smallest new
  within-cut gap min t_g κ_O λ₁^O, and half the smallest time for
  different replacement intervals or comparisons to outside rows.
  Use all candidate times for the extrema.
* There are polynomially many operations in L+d to maintain these
  bounds. Indeed the child letter counts (m−1)f and fg sum to ≤mfg=L,
  since the outer table has g≥2 ports. The binary call tree therefore
  has ≤L leaves. Every call has at most dL row occurrences before
  cutting, and even listing all consecutive candidate blocks and
  all letter comparisons takes polynomial work per call. In positive
  quantities keep the maximum magnitude and reciprocal bounded by
  B^E. A product, quotient, sum of positives or rounding to an
  adjacent lattice element costs at most E↦2E+O(1) (the last operation
  changes the positive target by a factor at most B). Min and max cost
  no more. Signed additions needing only an upper bound cost the same.
  No cancellation is inverted: 1+h r_i lies in [1/2,2], new cut
  fractions in [0.9,1], nonzero c's are products or freshly assigned,
  gaps use the certificates above, and base powers can be formed
  by repeated multiplication. This yields E≤2^poly(L+d).
* For row height take x² times the midpoint between the minimum
  member score and the maximum of −3 and all nonmember scores.
  Drop empty blocks. The absolute gap to every polynomial is at
  least x² times half the certified gap. Thus the last conversion
  costs only a constant number of extra exponent doublings.

In particular every nonzero c=B^e has integer |e|≤W. We may choose
W by the same uniform upper estimate for every B≥2.

## 3. Exact prescribed ratios and arbitrarily many copies

We give the transfer in some detail. A tiny perturbation of the
*finished ellipse* could swamp a still tinier incidence margin.
Instead retune the cubic coefficient **inside the local expansion**.
This is a moving-contact version of
[38jy §2](../../../notes/38jy_local_ellipses_and_exposed_convex_data.md).
Set b=1 until the final horizontal stretch. Suppose the available
ratios permit one ρ_v for each column such that, with some
0<σ≤M^(−50),

    | (ρ_v^(−2)−1)/(2σ) − p₃ | ≤ M^(−15),       p₃=−c_v.       (1)

All implicit constants in this section are absolute and M may be
assumed larger than an absolute constant.

For the geometric-offset palette take σ=w B^(−100W). If c_v=B^e,
use j=100W−e. Then ρ_v=1+σc_v, and the error in (1) is at most
2σ c_v² by Taylor's theorem. For c_v=0 take j=200W, giving error
≤B^(−100W). Hence s≥200W suffices. For the arithmetic-offset
palette run §1 with B=2, take σ=w M^(−50), and approximate σc_v by
wj/s with 1≤j≤s to within w/s. The derivative of (1+x)^(−2) has
magnitude at most 2 for x≥0. Thus s≥M^70 suffices for (1).
No lower bound on w was used.

Take k≥1 copies. For each choose a different unit vector n=(u,v)
in the first quadrant with 3/5≤u≤7/10, equally spacing u in that
interval (use its midpoint for k=1). Write F(U)=√(1−U²) and F_j
for its jth Taylor coefficient at u. In particular

    F₂=−1/(2v³),                 F₃=−u/(2v⁵).

Use t=(Mk)^(−20), r=σu/v³. In coordinates (Z,V) relative to n
(the actual location is n+(Z,V)), a row (x,y) becomes

    Z=u+t x,             V=F(Z)+r t³ y.

For a column P(x)=p₀+p₁x+p₂x²+p₃x³ let Δ=Z−u and set

    p̂₃ = (ρ_v^(−2)−1)/(2σ) + t p₂ F₃/F₂,
    H = v [t³p₀ + t²p₁Δ + t p₂Δ²
                + (p̂₃/F₃)(V−v−F₁Δ−F₂Δ²)],
    Q = Z²+V²−1−2rH.

Use Q<0. The coefficients of Z²,V² are exactly
1−2rv t p₂+2rv p̂₃ F₂/F₃=ρ_v^(−2) and 1, with no mixed term.
The geometric parameters are O(r M) from the unit circle centered
at n, by completing squares. All ellipses contain (2/3,3/4) strictly.
The notation ρ_v indexes a column, not the second component of n.

At a same-copy row, Taylor expansion with uniformly bounded fourth
derivative on this compact patch gives

    Q/(2v r t³) = y−P(x) + O(t M⁵ + r M² + M³ |p̂₃−p₃|).

Indeed Z²+F(Z)²=1, the linear y term contributes F(Z)y/v, and
the residual in H divided by v t³ uses
p̂₃(x³ + r y/F₃ + O(t x⁴)). By (1) the error is <1/(2M).
This proves the strict signs with margins Ω(r t³/M).

At a different copy n', write d'=|n'−n|≥1/(10k). Its row point
is 2n'+O(t M), so the circle test relative to n is
|2n'−n|²−1+O(t M)=2(d')²+O(t M). Here Δ=O(d') and
V−v−F₁Δ=O((d')²+t M) by the tangent identity for the two directions.
Hence H=O(M(d')²); the correction cannot reverse the positive sign.
This step is why no extra ratio levels are needed as k grows.

For exposure use the linear functional of direction m'=(Z,F(Z))
for each row, with the coordinates Z of its own copy. Within a copy
the unperturbed support gap is half the squared distance between two
unit directions, ≥t²/(2M²), and the perturbation is O(r t³ M).
Across copies the gap is (d')²+O(t M)>0. All directions have both
entries positive. A final horizontal stretch by b changes every ratio
by the desired factor and retains exposure and the common point.

## 4. From the frozen table to all real R

We recall exactly what is used from the counting and sampling arguments
in [38jn §§2–4](../../../notes/38jn_formal_proof_and_second_moment_for_full_2b.md)
and [38jo §§2–3](../../../notes/38jo_transposed_tables_and_sharp_dual_nets.md).
Write A₁(j)=2j, A_{i+1}(1)=2,
A_{i+1}(j+1)=A_i(A_{i+1}(j)), α(x)=min{i:A_i(3)≥x}.
Let q=d−1 and cut frozen rows into blocks of size p, with a possible
short last block. If there are f ports, L=mf letters and N nonempty
frozen blocks, the underlying combinatorics are unchanged:

    pN+2qp ≤ qL+2qpf,        f≤A_{q+1}(4m) for q≥1.

Discarding empty blocks can only help. Each letter meets q rows; two
letters have at most one common row (an old port co-occurrence is
replaced, not duplicated). For **primal** choose p=2^q, m=2p.
Use the N blocks as vertices and the L letters as q-edges. Average
degree ≥2^q/2, maximum ≤2^q. For **dual** choose q=2^p, m=4p².
Use all L letters as vertices and just the full blocks as p-edges.
There are at least qL/(2p) full blocks: for size i≤p,
(p+1)i≤p²+p·1_{i=p}, then sum and use the displayed bound.
Average degree ≥2^p/2, maximum ≤2^p. Both hypergraphs have pairwise
edge intersection at most one. The dual columns are distinct ellipses:
on the **full** table, before taking only full blocks, they have
q≥2 members and overlap ≤1.

In either case, with V₀ vertices and edge size l (q or p), for l≥24000
the half-sampling lemma of 38jn §3 gives a nonempty subset of the
vertices in which every choice of ≤V₀/100000 vertices misses an edge
having ≥l/4 retained vertices. Here V₀≥l. Take
k=⌊R l/(8V₀)⌋ provided R≥8V₀/l, and use §3 before restricting to
these retained rows or columns in every copy. The total threshold
is ≤kV₀/R≤l/8. Thus a net pays >kV₀/100000=Ω(Rl).
No independence of copied samples, and no weak-net assertion, is used.

**Budget inversion.** For both choices, for sufficiently large q,
L+d, N, 8V₀/l are ≤A_{q+5}(3): e.g. f≤A_{q+2}(4) as in 38jn,
m≤2^(q+2), N≤qL, and the next two levels absorb the products.
In particular the sufficient palette length 200W, or even
2^(70W) for arithmetic offsets, is ≤A_{q+C}(3) for an absolute
integer C. To see this explicitly, if X=A_i(3) for i≥3 then
A_{i+1}(3)=A_i(4)=A_{i−1}(X)≥2^X. Three extra levels therefore
absorb 2^(70·2^poly(X)) for all sufficiently large X. Enlarge C
also to cover the sample threshold and ordinary size bounds.

For the primal choose q=α(U)−C−1. For the dual choose p maximal
with 2^p≤α(U)−C−1. For sufficiently large α(U) the required l
is ≥24000 and both budgets fit strictly below U. For bounded α(U)
use the linear baseline: ⌈R⌉−1 distinct unit directions on the
arc used in §3, one disk centered at each direction, with common
radius just above 1 so that its own doubled direction is inside
and all other doubled directions are outside. They share (2/3,3/4).
Stretch to any permitted ratio. Thus the constants are uniform
even in the bounded range. This proves the claimed orders.

## 5. Polynomial integer grids and full cubics

For B=2, b=1 and w=1/J choose s=⌈log₂ R⌉. The budget argument yields
W≤s/200 for the nontrivial construction. Also α(s)≥α(R)−1
once s is large, by A_{i+1}(3)≥2^{A_i(3)}. Consequently M, 1/σ,
1/t, k and the inverse absolute margins and exposure gaps of §3
are all bounded by a fixed polynomial in RJ. In a fixed bounded region with semiaxes
bounded away from zero, the normalized ellipse tests are uniformly
Lipschitz in points, centers and semiaxes. Thus a sufficiently fine
dyadic grid of denominator 2^H=(RJ)^O(1) permits rounding points,
centers and **vertical** semiaxes. Set horizontal semiaxis equal
to the rounded vertical one times the **exact** 1+1/(J·2^j). Scaling
everything by J·2^(H+s) makes every input and query parameter integer.
The bounded-α baseline has polynomial gaps too, by equally spaced
directions and a radius excess c/⌈R⌉² for small absolute c.
Conversely any integer semiaxes A>B' with A/B'<1+1/J have
B'>J(A−B')≥J. And net size Ω(R) requires Ω(R) distinct selectable
objects. Integer points with at most h bits per coordinate number
2^O(h), likewise integer ellipses with at most h bits per parameter.
Thus h=Ω(log R+log J) even without the discrete palette. This lower
bound is for the maximum bit length in an integer geometric witness,
not for a compressed description or for the point side in isolation.

For C7 use the same exponent budget with p=2, m=16 and
q=α(⌈log₂ n⌉)−C−1, B=2. This uses only the full-block count
qL/4, not half-sampling, and yields L≤n and M≤n for sufficiently
large n. Replace zero c by 2^(−⌈10 log₂ n⌉); the change at a row
is at most n^(−7). To replicate with k=⌊n/L⌋, translate the jth
copy by T_j=100nj in x and subtract n^10(x−T_j)² from all its
translated polynomials and from its row heights. This common
quadratic preserves the within-copy comparisons and the leading
coefficients. In another copy |x−T_j|≥99n, so the penalty dominates
the local height loss ≤n^12 and every polynomial value before
penalty (absolute value O(n^7) on these rows). All parameters
are polynomially bounded with inverse-polynomial sign margins.
Round the other three coefficients on a sufficiently fine common
dyadic grid, including every leading coefficient exactly, and
multiply all functions by its denominator, a power of two.
Now all coefficients are integers and all leading coefficients
are −2^j with j≥0.

There are Ω(n a(n)) distinct depth-two pairs. Sort their rows
by abscissa; their abscissae are distinct. Independently retain
each function with probability 1/2. Two adjacent different pairs
have probability ≥1/16 of retaining just one exclusive member
of each and nothing else from their union. Then the two endpoint
winners are strict and different. Linearity of expectation and
continuity imply Ω(n a(n)) winner changes on the full line, as
in [38jp §§2–4](../../../notes/38jp_depth_two_pairs_and_real_envelopes.md).
The matching upper bound follows from the order-three sequence bound.
This is not a new proof of the unrestricted envelope result.

## Scope, literature and replay

The [Wiernik–Sharir segment paper](https://doi.org/10.1007/BF02187894)
asks about nonlinear realizations by cubics. [Nivasch](https://arxiv.org/abs/0807.0484)
gives the order-three combinatorics; the repository's 38jl–38jp notes
already supply unrestricted cubics and full-bucket ellipse lower bounds.
The [earlier public preprint](https://arxiv.org/abs/2612.15139)
is not a source for these stronger internal claims. The present changes
are the lattice-preserving recursion, exponent budget, exact ratio
retuning and precision consequences. No claim of external priority,
Lean verification of the new steps, or classification of all infinite
palettes is made; for example superlacunary offsets are not covered
merely by being infinite. The three-dimensional free-ball questions
are unchanged.

Run `python3 -B check.py` and compare [CHECK.txt](CHECK.txt).
The finite checks cover 1,564 recursive score entries and 1,024
two-patch geometric incidences across two palettes, before and after
integer rounding. All eight reused deadlines in the sample would leave
the required lattice under the old unconditional addition. Replacing
the ellipses by circles keeping centers and vertical semiaxes fixed
changes 16 signs in each geometric run. These are controls, not a lower
bound against arbitrary redesigns. See the program header for scope.
