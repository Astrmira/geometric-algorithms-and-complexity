# How the linear constants diverge at critical curvature

This quantifies the [curvature-budget theorem](README.md) and its
[endpoint dichotomy](endpoint-dichotomy.md). Even on the **linear**
side, constants cannot in general be chosen uniformly up to criticality.
The correct worst-case loss is inverse Ackermann in the smaller of
two budgets, not a power of either budget.

## Result

Fix 0 < λ < 3, write m = 6 − 2λ²/3 and choose

    0 ≤ γ ≤ m,         0 ≤ L ≤ ∞,         R ≥ 2.

Use translates of axis-parallel ellipses with semiaxes exp(g(s)±s)
on an interval of length at most one. Assume

    |g′| ≤ λ,    |g″| ≤ m−γ,    Lip(g″) ≤ L.

For finite L take g in C^{2,1}. For L=∞ take g in C^{1,1} with
the second derivative bound almost everywhere. Optionally impose at
most S distinct aspect ratios and centers on at most T axis-parallel
lines, S,T positive integers or ∞. A primal strong net hits every
allowed ellipse containing at least 1/R of the finite point sample,
selecting input points; a dual net covers every point of the plane
of depth at least 1/R of the finite ellipse sample, selecting input
ellipses. The palette and lines, if restricted, are common within
the instance, but free in the worst case.

Put 1/0=∞ and use the inverse α of
[38jn](../../../notes/38jn_formal_proof_and_second_moment_for_full_2b.md).
With constants depending **only** on λ, the two worst-case sizes are

    B = 1 + min{1/γ, L},             V = min{B, R, S, T},
    P = Θ_λ(R [1+α(V)]),           D = Θ_λ(R log(2+α(V))).

Both allow open, closed or mixed ranges; lower witnesses have strict
signs and missed queries are strictly heavy. Even with S=T=∞:

* For γ>0 without a modulus constraint, the best uniform linear
  constants as γ→0 are Θ_λ(1+α(1/γ)) and Θ_λ(log(2+α(1/γ))).
* At γ=0 with Lip(g″)≤L the corresponding constants have exactly
  those orders in L as L→∞.
* The supremum is over laws. In fact for each **finite** B one
  C^{2,1} law depending on λ,γ,L suffices for both lower bounds for
  **all** R,S,T. No rates for a particular arbitrary law are asserted.

For **polynomial g of degree ≤d on a fixed interval** [0,b_λ],
with b_λ=min{1/2,λ/(2m)}, the exact same formulas hold with V
replaced by min{V,1+d}; see §5. Here it is the log-scale law that
is polynomial, not the semiaxes. A fixed interval matters.

We prove a stronger local estimate: if both weights of every intrinsic
secant are at least η, an ordered singleton word has length
O_λ(n[1+α(min{n,1+log(1/η)})]). Counting all the old
η-dependent position colors separately would not prove this.

## 1. Secant balance uniformly in both budgets

Assume first B finite. Use the intrinsic coordinates from
[the budget note §§1–2](README.md), after normalizing a representative
shape by a diagonal stretch. Constant shifts of s,g do not affect
the budgets, nor does swapping axes (reflect s). On the normalized
interval

    A = exp(2s−2g/3),  Z = exp(−2s−2g/3),
    U = −Z′/A′ = exp(−4s)(3+g′)/(3−g′),
    −U′ = [6U/(9−g′²)] h,  h = 6−2g′²/3−g″ ≥ γ.

Both A′ and the prefactor of h are comparable to 1 with λ-dependent
constants; the derivatives here may be read almost everywhere.
For any subinterval I of length l>0, the middle half carries at least
c_λ B^(−2) of the integral of h. Indeed h is bounded above, which
gives the claim if 1/γ is the smaller budget. For finite L write

    h = m−g″ + (2/3)(λ+|g′|)(λ−|g′|).

At a middle-half point u with h(u)<m/2 we have g″(u)>m/2.
On either side for distance r=min{l/4,m/(4(1+L))} the second
derivative stays ≥m/4. Integrating toward the nearer bound on g′
gives λ−|g′(u)|≥mr/4. Thus at **all** middle-half points
h≥c_λ l/(1+L), and h≥min_I h. The maximum is at most
min_I h + (L+4λm/3)l. This gives the claimed ratio without a mesh
depending on L.

For distinct shapes the secant Q=−ΔZ/ΔA is the A′-weighted average
of U. Each unit of drop of U in the middle half has a constant
fraction of this averaging mass on either side. Thus

    Q = w U_E + (1−w) U_F,        η ≤ w ≤ 1−η,
    η = c_λ B^(−2) ∈ (0,1/2].                                  (1)

In particular U is nonincreasing. All chart sizes and constants below
apart from η depend only on λ.

## 2. Three visits force geometric growth, then stop

In a sufficiently short common graph chart all incidences are strict
subgraph tests against upper arcs f_H. Work with a sequence of rows
ordered by abscissa on which exactly one of the n retained labels
wins (contains that point). Compress adjacent equal winners. Thus a
winner is private against **every other** retained label. Equal
abscissae cannot have two different singleton winners.

Here are the precise crossing inputs from
[the budget note §2, (2)–(4)](README.md). Their proof uses only the
normalized axis bounds, |g′|≤λ and monotonicity of U, not the size of
the balance weights. In particular the normalized derivatives of the
graphs are controlled by their axes and the chart, not by L.

* The word has no ABABA. Use the first and last occurrence abscissae
  l_H,r_H of each original letter as anchors, and d_H=r_H−l_H.
  The guards required there are automatic: in an E F E F alternation
  at x₁<x₂<x₃<x₄, an F at or before x₁ or an E at or after x₄
  would give five alternations. Use the first F and last E to locate
  the outer crossings.
* Choose a **constant** 0<θ<1/4 sufficiently small for that
  crossing estimate. When both visits of both letters are in the
  first θ-fractions of their respective spans, there is e with

      (1−θ)d_E ≤ e < x₄−l_F ≤ θ d_F,
      0 ≤ x₂−l_F ≤ θ d_E,       x₁ < l_F ≤ x₂.
                                                                  (2)
  Put κ_H=f_H′(l_H)², σ_H=−sign f_H′(l_H),
  T_H=σ_H(U_H−κ_H). The signs σ_E=σ_F=σ are nonzero and

      c e ≤ σ(Q−κ_H) ≤ C e      (H=E,F),    σ(U_F−Q) ≥ 0.

  In particular T_F≥ce. If T_E>0 also, then by (1)

      η T_F ≤ w T_E+(1−w)T_F ≤ C e.                            (3)

For clarity on the independence of constants, on a triple crossing
Q is a convex combination of the three squared chord slopes with
weights bounded below. Q stays bounded away from zero. On a short
chart the slopes consequently have the same nonzero sign; the
derivative of their squared tangent slopes has that signed direction
σ and magnitude comparable to one. The first two roots are within
O(θe) of both left anchors, the third is at l_F+e. Thus two long
chords give the positive lower bound, absorbing the short chord.
The orientation follows from the fixed sign of the third derivative
of the graph difference on such a triple crossing, as proved there.
None of these estimates requires θ to be of order η.

Decorate occurrences, giving each original letter **O(1)** pieces:

1. In the first θ-fraction distinguish T_H≤0. If T_H>0, cut once
   at distance η T_H/(4C) from l_H, into before and at-or-after.
2. In the last θ-fraction use the reflected construction.
3. Elsewhere use relative position bins of width ≤θ/2. Treat a
   zero span separately. Assign ties consistently.

Each decoration is a consecutive portion of that letter's visits.
The decorated word still has no ABABA: either the base letters
differ, or two pieces of one base letter cannot interleave.
For two letters in the same middle bin no ABAB can occur: it would
force x₂−x₁>θd_F and x₃−x₁≤θd_E/2 as well as x₄−x₃>θd_E
and x₄−x₂≤θd_F/2. In the first θ-fraction neither the nonpositive
nor the before-cut color permits an ABAB of its own color, by
T_F≥ce and (3), since x₄−l_F>e. Reflection handles the last end.

The key case is the **at-or-after** color. For any two of these
letters E,F in E F E F order, (2) and the cut give

    d_F > a d_E,   a=(1−θ)/θ>1,
    x₂−l_F ≥ η T_F/(4C) ≥ b η d_E,    b=c(1−θ)/(4C)>0.          (4)

Suppose h≥2 distinct letters of this color occur in each of three
ordered disjoint intervals of the word. Name them H₁,…,H_h in
the order of one chosen visit per letter in the **first** interval.
For any i<j, use these two first visits, H_i's second-interval visit
and H_j's third-interval visit. This is exactly the quadruple in
(4). In particular d_(h−1) ≥ a^(h−2) d₁. But the **same chosen
first visit of H_h** is at most θ d₁ beyond its left anchor by
pairing it with H₁ in (2), and at least b η d_(h−1) beyond that
anchor by pairing it with H_(h−1) in (4). Hence

    a^(h−2) ≤ θ/(b η).                                          (5)

All these spans are positive. Reflection and reversing the three
intervals handle the last-fraction color. This argument does not
bound the clique size just by counting cuts on a long label; the
shared visit in (5) is essential.

Summing over constantly many colors, the widest alphabet repeated
in three intervals is O_λ(1+log B). The lemma of
[the joint-budget note §1](../c4-joint-ratio-span-center/README.md)
now gives word length O_λ(n Φ(n)), with

    Φ(n) = 1 + α(min{n,B}).

Indeed cutting at every w-th first-or-last mark for the three-visit
bound w leaves pieces on ≤2w letters and total alphabet size O(n);
apply the ordinary [order-three bound](https://arxiv.org/abs/1204.1086)
to each piece. This first gives the stronger stated logarithmic
argument in the balance parameter. Fixed factors in α cost O(1),
and there are O(n) decorated letters. When B=∞ use the ordinary
order-three bound directly, since h≥0 in §1 still gives monotonicity
and the five-alternation exclusion. No finite η is then needed.

## 3. Passing to both net problems

Use [the budget note §4](README.md) to work on one chart at a
time: normalize the axes, divide centers and log aspects into small
fixed boxes, and each enlarged group box into a bounded number of
small squares. On each square either membership is constant or the
common graph chart applies, reflecting or swapping axes as needed.
Both the number of squares per group and the number of groups
covering a point are O_λ(1). The normalization and charts do not
depend on γ or L. Preserve finite tests by a common infinitesimal
scale change within each open or closed problem and perturb sites
as needed; adding a constant to g changes no budget. Split mixed
problems in two. The restricted S,T upper bounds can be intersected
at the end, not kept through these reductions.

Here are details of the local primal argument so the dependence
does not hide a factor from overlap or sampling. On this one chart
we have a single linear order, **no five private alternations**
between any two full traces, and the singleton-word bound above.
These properties persist on subfamilies and ordered copies of sites.
Let R₀ be the local reciprocal mass threshold. Allow R₀≥1.

* Take a finite family I of heavy traces (one per type suffices).
  Write τ for hitting number and W(J) for fractional hitting cost
  on the original sites. Put G=max_{∅≠J⊆I} τ(J)/W(J). At the maximizing
  subfamily, layer a rational optimal fractional cover by its masses
  [2^j,2^(j+1)) on traces. Some layer has τ≥G times the total
  fractional cost divided by 3·2^j, by summing otherwise. Replicate
  the fractional weights with a large common denominator as in
  [129 §2](../../../notes/129_uniform_ellipse_aspect_bound.md). For
  the chosen layer there are n copies and a multiple k of 16 with

      W=n/k ≤ R₀,       k ≤ |C_i| < 2k,       τ ≥ GW/3.

  A hitting set on copies projects to original sites. The empty
  family needs nothing.
* Let D_i be C_i trimmed by k/8 members at each end. For 0<z<1
  and any fixed E, we can hit E and all F with
  |D_E ∩ D_F|≥zk by O(1/z) sites. This is
  [129 §4.2](../../../notes/129_uniform_ellipse_aspect_bound.md)
  with one group and all members marked. To recall the argument,
  hit intersections |C_E ∩ C_F|≥k/64 by a constant-threshold VC
  net inside C_E. Also select its endpoints and every
  max(1,floor(zk))-th member. If F survives, the first and last
  common trimmed members enclose a selected nonmember of F. Outside
  the span of C_E, F has at least k/16 members on one side, else
  the k/8 guards on each end of F supply private F sites between
  the three selected E sites, a forbidden five. For the right
  extension class put J_F=C_E ∩ C_F ∩ [min D_F,∞); reflect for
  the other class. J_F contains the common trimmed members. When
  |C_F ∩ C_H|<k/64, the two J sets have no four private alternations:
  in F H F H order the last three are genuine private H,F,H;
  prepend a private F before min D_F and append one after C_E.
  On a size layer [u,2u) of J sets take a maximal subfamily with
  both full intersections <k/64 and J intersections <u/8. It has
  O(k/u) members by the four-alternation packing bound
  [129 §2.1](../../../notes/129_uniform_ellipse_aspect_bound.md).
  Constant-threshold VC nets inside their C and J sets hit all
  neighbors (use the full query traces restricted to those sets).
  Sum over u=2^j zk, j≥0.
* If G>C/z for a sufficiently large absolute constant, pick
  M=ceil(8W) columns successively, deleting after each choice all
  ranges hit by the just described repair. At each step the remaining
  τ exceeds GW/6, so its fractional cost exceeds W/6. Draw the next
  column from a normalized optimal dual solution on the original
  sites. Each copy has conditional coverage probability ≤6/W,
  so its total degree d has E[d²]≤6M/W+(6M/W)²=O(1). Fix an outcome
  with sum of squared degrees ≤C₁ n. Trimmed incidences total ≥6n;
  each trimmed pair shares <zk rows. Discard rows of degree above
  2C₁, losing ≤n/2 incidences. A constant fraction of rows now have
  at least two trimmed members (columns marking the row), by the
  constant degree cap. Specify one such pair per row. Retaining
  each column independently with probability 1/2 gives expected
  Ω(n) rows retaining their specified pair and **no other full
  member**. Thus some sample realizes Ω(W/z) distinct depth-two
  pairs.
* Choose one ordered witness for each of those distinct pairs and
  half-sample again. Adjacent different pairs have probability ≥1/16
  of giving different singleton winners. By §2 the expected number
  of transitions is O_λ(M Φ(M))=O_λ(W Φ(R₀)). Taking z a sufficiently
  small λ-dependent constant divided by Φ(R₀) gives a contradiction.
  Hence G=O_λ(Φ(R₀)), and τ(I)≤G R₀.

For the dual, on any u labels take one witness per distinct positive
depth-j pattern and order by abscissa. Each adjacent pair of patterns
has an exclusive label on each side. At retention rate 1/(2j), with
probability Ω(1/j²) just the two chosen labels survive in their
union, giving a transition in the singleton word. Its expected
length is O_λ((u/j) Φ(u)) by §2. Thus the number of patterns of
depth at most a fixed constant is O_λ(u Φ(u)), hereditarily.
Using [130 §3.1](../../../notes/130_uniform_dual_ellipse_aspect_bound.md)
as in [the joint-budget note §3](../c4-joint-ratio-span-center/README.md),
a maximal family at depth [k,2k) with pair intersections <k/4 on
n labels has size O_λ(r Φ(r)), r=n/k. Indeed the weighted unit-distance
graph argument preserves a constant fraction as distinct shallow
traces on O(r) sampled labels; repetitions can be merged there.
Each representative and its neighbors are hit with probability
≥1/2 by a round of O(r) draws by constant-threshold VC sampling
inside that representative. O_λ(1+log Φ(r)) rounds leave O(r)
expected repairs at constant cost each. Summing dyadic depth layers
gives O_λ(R₀ [1+log Φ(R₀)]).

For global threshold K=n_global/R, sum primal costs at threshold
K divided by the bounded square count per group, dual costs at K
divided by the bounded group overlap. Skip empty or too small
charts. The sum of R₀'s is O_λ(R) by the two overlap bounds, and
each is O_λ(R). Finally intersect with the fixed-span upper bounds
of [the joint-budget theorem](../c4-joint-ratio-span-center/README.md)
after a common axis stretch (span ≤e²). This gives the stated upper
orders including S,T.

## 4. A single finite-budget law, strictly subcritical if desired

We do not truncate an arbitrary infinite staircase: its scale could
be too small relative to γ. Instead use **one explicit algebraic
patch** with controlled slope of curvature. For finite B large take

    i = floor((B−1)^(1/12)),     t=i^(−8),     δ=i^(−4).

Then γ≤i^(−12), L≥i^12. On [0,b] for a small constant b=b(λ)>0
set g(0)=0, g′(0)=−λ and

    g″(s)=m−γ−δ P(s/t),
    P(r)= r/4                            for 0≤r≤1,
           1/[4(2−r)^(3/2)]             for 1≤r≤2−i^(−2),
           i³/4                          thereafter.

This is continuous, 0≤P≤i³/4 and Lip(P)≤3i⁵/8. Thus
m/2≤g″≤m−γ and Lip(g″)≤3i⁹/8≤L for large i. By shortening b
independently of i (take b=b_λ), −λ≤g′<0. This law depends on neither R nor the
two palette budgets. The join at r=1 is intentional: we require
C^{2,1}, not a continuous third derivative.

Use the quantitative hard tables of
[the dyadic note §2](endpoint-dyadic.md), after its reciprocal
transformation but **before** its mesh or geometric steps. For
primal choose integer q large, l=q; for dual use q=2^p, l=p.
These finite strict tests have the form

    Y < −β_j² X³ + β_j X² + c_j X + d_j,     0<β_j<1.

For an absolute C they admit M≤A_(q+C)(3) bounding column count,
8 times the number N of selectable vertices in the single-copy
table, absolute coordinates and lower coefficients, 1/β_j,
reciprocals of abscissa separations and reciprocal strict gaps.
Here A₁(j)=2j, A_(k+1)(1)=2, A_(k+1)(j+1)=A_k(A_(k+1)(j)).
For both orientations, N≥l and some retained subset forces any
selection of ≤N/100000 vertices to miss a query with ≥l/4 retained
vertices. These are the repository table and half-sampling inputs,
not consequences of the new curvature argument.

For sufficiently large α(V) take q=α(V)−C−6 or the largest
power of two not exceeding it in the dual case. Then

    M ≤ V,       M^100 ≤ i.

Indeed V>A_(α(V)−1)(3), B≥V and each next level in the last
displayed hierarchy at argument 3 dominates exponentiation by 2
for sufficiently high levels. Thus l has the required order.
For B=∞ take i large enough after the finite table is chosen;
alternatively use [the endpoint dichotomy](endpoint-dichotomy.md)
for the unrestricted budgets. The finite-B uniform choice of law
is the point of this construction.

### Uniform transfer with the new patch

Use [the endpoint transfer, §4](endpoint-dichotomy.md), writing
Z for its intrinsic B coordinate and C₀,H for its positive constants.
At s=t(1+u), 0≤u≤1−M^(−2), put F(u)=sqrt(1−u).
Now g′=−λ+O_λ(t), so

    h(s)=δ [−F″(u)+O_λ(i^(−4))],     |F″(u)| ≤ M³.

This follows from γ/δ≤i^(−8) and t/δ=i^(−4). We give the
error check since convergence just for each fixed table would
not suffice. At fixed slope w use

    w²=U(t)−E₀ δ t F′(0),    E₀=6U(0)/(9−λ²),
    K=A w²+Z,   G=−K^(3/2)/2,   J=w A K²/2.

The upper arc's quadratic and cubic coefficients are G,J.
In (5) of that transfer, D=(3/4)sqrt(K) A′ and E=6U/(9−g′²)
are within O_λ(t) of their values at (0,sqrt(U(0))); D_s is
bounded, w²−U(s)=O_λ(δ t M³). Thus with C₀=D₀ E₀,
H=J_s(0,sqrt(U(0)))>0,

    G_s(t,w) = C₀δ t [F′(0)+O_λ(t)],
    G_ss(s,w) = C₀δ [F″(u)+O_λ(i^(−4)+t M³)],
    J_s(s,w) = H + O_λ(t).

Integrate on the patch and use ℓ=(C₀/H)δt, W=H t ℓ³. At shape
s_j=t(2−β_j²) prescribe height W d_j and slope w+H t ℓ² c_j by
translation at zero. Map the rows to

    x=ℓ X,
    y=w x+[G(t,w)−H t ℓ]x²+[J(t,w)+H t]x³+W Y.

The resulting graph-minus-row gap divided by W is the cubic-minus-Y
gap plus

    O_λ((i^(−4)+t M³) M³ + ℓ M³ + ℓ² M⁴ + δ M⁴).

The last three terms respectively bound slope-change effects in
the two coefficients and the fourth-order Taylor remainder (the
x-derivatives are uniformly bounded near the limiting arc). This
is o(1/M) by the budget choice. The lower arcs stay strictly below
all rows. Rows remain distinct, and distinct columns needed in
the dual are already distinguished on the full table.

Take floor(R l/(8N)) copies separated by large vertical translations,
with no cross incidences. At most M distinct center abscissae and
ratios suffice, so both budgets hold. Restrict each copy to the
retained vertices. The heavy threshold is ≤l/8, so the net costs
Ω(R l). When α(V) is bounded use ceil(R)−1 disjoint translates
on one vertical center line with their centers as sites. This works
on the very same law, or with a constant law when B is small.

## 5. Polynomial complexity of the law on one fixed interval

Now take the whole interval [0,b_λ] specified above and impose
deg g ≤ d for a nonnegative integer d, possibly in addition to
the γ and L bounds. The true uniform argument is min{V,1+d}.
Taking γ=0 and L=∞ isolates the degree dependence.

For the upper bound, |g″|≤m on the fixed interval implies
Lip(g″)≤C_λ(1+d)³. Indeed rescale the variable to [−1,1] and
expand g″ in the basis cos(j arccos x). The coefficients have
magnitude ≤2m by cosine orthogonality, and the derivatives have
sup norm ≤j² since |sin(jθ)|≤j|sin θ|. Sum and rescale back.
Apply the result above; a fixed polynomial inside α changes it
by at most O_λ(1). Without fixing the interval the rescaling
factor cannot just be dropped.

For the matching lower bound use the §4 patch, changing only the
initial budget rule to

    i = floor(min{B−1,d−2}^(1/128)),      n = i^128.

Treat bounded arguments by the constant-law baseline. In the
nontrivial regime this still ensures γ≤i^(−12), L≥i^12 and
M^100≤i after replacing V by min{V,1+d} in the table choice.
Let p be the degree-n Bernstein approximation of g″ on [0,b_λ],
i.e. p(s)=E[g″(b_λ X/n)] for X binomial(n,s/b_λ). Define the
polynomial law ĝ by integrating p twice with the same initial data.
Then:

* p remains in [m/2,m−γ]. Thus −λ≤ĝ′≤−λ/2 on the whole interval.
* p′ is a convex combination of consecutive grid differences of g″
  multiplied by n/b_λ, by differentiating the binomial formula.
  Thus Lip(p)≤Lip(g″)≤L, and ĝ has degree at most n+2≤d.
* By the binomial variance and Cauchy–Schwarz,
  ‖p−g″‖∞≤Lip(g″) b_λ/(2 sqrt(n))=O_λ(i^(−55)).
  This also bounds ‖ĝ−g‖∞ up to a constant.

Use the same parameters s_j, centers and sites as in §4, changing
just the semiaxes to those prescribed by ĝ. In physical units
the gap to the upper graph is ≥W/(2M), where W is a positive
λ-dependent constant times i^(−44). The absolute implicit
quadratic residual has the same lower order since its vertical
derivative is uniformly separated from zero near the limiting
contact. Changing semiaxes by O_λ(i^(−55)) is harmless because
M^100≤i and the tests are uniformly Lipschitz in the semiaxes
there. Replicate vertically only after this change. The number of
ratios and center lines is unchanged. For each d,γ,L the same
polynomial works simultaneously for all smaller effective budgets.
This is a uniform lower bound on analytic laws of explicitly bounded
complexity; it never asserts superlinear growth for one polynomial
as R tends to infinity.

For comparison, on a **shrinking** interval even a bounded algebraic
degree of the log-scale law is enough to realize the full rate of §4
with no further degree loss. Use only 0≤s≤t(2−i^(−2)) and set

    g(s) = −λs+(m−γ)s²/2
           +δ t² [sqrt(2−s/t)−sqrt(2)+s/(2t sqrt(2))].

Its graph is on a real algebraic curve of degree ≤4, and the law
is real analytic on a neighborhood of this interval. It has the
same initial data, with P(r)=1/[4(2−r)^(3/2)] now also on [0,1].
All bounds on g″ and its Lipschitz constant hold. The transfer on
s≥t uses only the initial data, the uniform bounds and the displayed
profile on that patch, so applies unchanged with this law's own
U(t),G(t,w),J(t,w). This comparison distinguishes algebraic from
polynomial laws; it does not address polynomial laws on shrinking
intervals.

## Scope and verification

The public [Cao–Xiao–Zhao preprint](https://arxiv.org/abs/2612.15139)
is background for strong nets. The order-three input is classical;
the intrinsic crossing argument, hard tables and their quantitative
budgets are repository results. The additions here are the repeated
visit estimate (5), the sharp dependence on both regularity budgets,
and a single patch valid simultaneously at every smaller sample or
palette budget. No claim about every prescribed palette, about free
simultaneous 3D samples, or of external priority or formal verification.

From this directory with assertions enabled:

    python3 -B critical-rate-check.py | diff -u RATE-CHECK.txt -

The check exercises the actual subcritical patch by directed rational
enclosures and tests the shared-visit argument on finite order-three
words. The polynomial transfer is certified via the variance bound,
not by generating a polynomial of astronomical degree. The last,
algebraic variant is not part of the check. It does not infer the asymptotic lower bound from small examples.
