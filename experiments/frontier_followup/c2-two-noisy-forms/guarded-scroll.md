# A guarded pole gives the exact cubic-scroll order and both residual transitions

This resolves the dichotomy in [the rotating-pair note](scroll.md).
Use its N labelled sites on S³, margin 0<γ≤1, threshold N/R (R≥2),
and residual δ=max ‖(F,G)‖₂, where

    F=(1+C)H+DB,     G=DH+(1−C)B,       x=(H,B,C,D).

Let α be the inverse Ackermann function of
[38jv §1](../../../notes/38jv_formal_sharp_bound_in_every_fixed_ellipse_bucket.md).
The following are **worst-case** minimum strong-net sizes, over all
finite nonempty inputs, not costs asserted for each input.

* On planar labels (t,y), the ranges

      q(t)+y l(t)<0,       deg q≤2,   deg l≤1                          (S)

  have order **Θ(R α(R))**. Thus so do affine halfspaces on the
  cubic scroll (t,t²,y,ty). This holds for the full family, not just
  the no-pole subfamily used in the lower bound.
* For the rotating pair, allow **any** fixed residual budget
  δ≤b(γ), with b:(0,1]→[0,∞). Take the supremum over margins.
  Then the exact order as a function of R is

  | As γ tends to zero | Order |
  |---|---|
  | b(γ)=O(γ³) | Θ(R) |
  | b(γ)=O(γ^(3/2)) but b(γ)≠O(γ³) | Θ(R α(R)) |
  | b(γ)≠O(γ^(3/2)) | Θ(R ln R) |

  We use “≠O” for failure of a uniform big-O bound near zero.
  Constants may depend on the budget, with no monotonicity required.
  The orders are unchanged if one imposes **F=0 exactly** and allows
  only **bounded open balls** from the one pole (−1,0,0,0).
  There is no prescribed relation between γ and R. In particular,
  the sharp exponent for linear cost for this fixed pair is **3**,
  even with that extra exact equation. No power smaller than three
  can suffice uniformly in the two-equation theorem. This improves
  the previous lower obstruction at two; it does not improve the
  current general [sufficient powers](directional.md) four for fixed
  pairs and six uniformly.

We use the branch's [38jr §6](../../../notes/38jr_marked_alternations_and_one_sided_repairs.md):
an ordered table with no pair alternating on five increasing rows
of its private differences has strong nets of size O(R α(R)), and
strict full-axis cubic subgraphs have a matching worst-case lower
bound. The latter is the cubic table **before** the ellipse substitution
in [38jn](../../../notes/38jn_formal_proof_and_second_moment_for_full_2b.md).
These are inputs from the research branch, **not** claims of the
[public unrestricted-ball paper](https://arxiv.org/abs/2612.15139v2).
The new steps are the guard reduction, the exact-equation lift of all
cubic signs, and the resulting classification of arbitrary budgets.

## 1. One shared set of guards removes an extra alternation

Take one test per trace. Make all signs strict by a tiny shift of the
constant term, including for closed tests if desired. Perturb to make
the slope of l nonzero, avoid its zero on every row, and give the rows
distinct t coordinates. These finitely many changes preserve the
whole table. Order the labels by t. Write k=N/R and select every
ceil(k/4)-th row as a guard. There are at most 4R selected labels,
and every gap including either end gap has <k/4 rows. Keep only tests
missed by these guards.

For each remaining test erase from its trace the gap containing
the unique zero of l (the pole). Split what is left into the two sides
of the pole. A heavy original trace has one piece of size ≥3k/8.
Classify the pieces by side and slope sign. We claim that within
each of the four classes the **pieces themselves** are ABABA-free.
We compare pieces, not the untrimmed traces. The latter need not
satisfy that claim.

Reflect t and y as appropriate: it suffices to consider right pieces
with increasing l, positive to the right of its zero. A nonempty
piece i agrees with the original test P_i=q_i+l_i y<0 strictly
to the right of the first guard g_i after the pole, and is empty
on and to the left of g_i. If there is no such guard the piece is
empty. Use g_i for the guard's t coordinate too.

For a pair i,j put

    D(t)=l_i(t) P_j(t,y)−l_j(t) P_i(t,y)
        =l_i(t) q_j(t)−l_j(t) q_i(t).

On rows strictly after both guards, D>0 for a private i and D<0
for a private j. Hence five alternating such rows are impossible:
D has degree at most three. If only one piece has started, all
private rows there belong to it. Thus the sole remaining possibility,
after relabelling, has g_i<g_j and a private i row at or before g_j,
followed by j,i,j,i strictly after g_j.

Now **g_i itself lies strictly between the two poles**: it is a guard
before g_j, the first guard after the j pole. At g_i both original
tests have positive score, since both survived guard selection.
But l_i>0>l_j, so D(g_i)>0. This supplies the missing first sign:
g_i and the final four rows give +,−,+,−,+, again impossible.
This is why clipping at the poles without first paying for guards
would not prove the result.

Use 38jr §6 on each class with parameter 8R/3 and unite the nets with
the guards. Increasing the argument of α by a constant factor changes
it by at most a constant, as recalled in 38jr §5. This proves the
upper bound, including arbitrary labelled multiplicities.

**Check on the pitfall.** Use scores t(y−f(t)) and (t−1)(y−g(t)),
where f(t)=t−8+24/t, g(t)=6/(t−1). At t=1/2 take y=−13; at
t=3/2,5/2,7/2,9/2 take y=(f(t)+g(t))/2. The two right pieces
without guards are 10101 and 01010. Indeed

    t(t−1)(f(t)−g(t))=(t−2)(t−3)(t−4).

A guard between the poles necessarily hits one of the two tests.
If their first guard is shared, clipping the common gap removes
the troublesome prefix instead.

## 2. Cubics transfer without sacrificing a sign class, with F exactly zero

Start with any finite strict cubic subgraph table

    z−p₂(t)−a t³ < 0,      deg p₂≤2.

Subtract the same sufficiently large multiple of t³ from all z values
and all cubic polynomials, so every new a is negative. For one small
η>0 put y=t²+ηz and use

    q(t)=−t²−ηp₂(t),       l(t)=1−ηa t.

Then q+l y=η(z−p₂−a t³)−η²a t z, preserving all signs for sufficiently
small η. This proves the lower bound for (S). In particular l has
**positive slope** l₁ for every column.

To transfer further put b₀=σy, h=−t b₀, Q=t²+b₀²+h² and take

    (H,B,C,D)=(2h,2b₀,1−Q,2t)/(1+Q).

Direct substitution gives F=0 and
G=4b₀³(1+t²)/(1+Q)². For q=q₀+q₁t+q₂t², l=l₀+l₁t, use

    P=−l₁H+l₀B+σ[(q₀−q₂)C+q₁D+q₀+q₂].
    (1+Q)P=2σ[q+l y+q₂(1+t²)b₀²].

This preserves the table for all sufficiently small σ>0. All scores
are positive at the fixed pole since l₁+σ(q₀+q₂)>0, so each nonempty
negative trace comes from a bounded open ball in the same chart.
After constant normalization the margin is ≥c_table σ while δ≤C_table σ³.
Labels of an initially distinct table remain distinct, by the explicit
stereographic coordinates and injective height changes. All the choices
can be rational after first rationally perturbing a finite strict table.
No bound on the required bit length as a function of R is asserted.

## 3. The budget trichotomy

For upper bounds, any margin bounded below by a positive constant
costs O(1) labels by a fixed mesh: no two labels in the same cell of
diameter <2γ can disagree on a tested sign. Thus consider only small γ.

A useful constant-factor observation is that displacement up to Kγ
rather than γ/2 is enough when K is fixed. Partition the error vectors
in ℝ⁴ into O((1+K)⁴) cells of diameter <γ/2 and add a representative
error vector back to the approximants of each group. These **translated**
approximants have the original signs. Translation only changes the
constant term of an affine test. For J groups take local parameter
JR in each: any trace of size ≥N/R has ≥N/(JR) rows in some group,
hence is heavy there. Return original labels.

As in [scroll §1](scroll.md), write z=(H,B), r=‖(C,D)‖.
We have ‖z‖³≤2δ. At δ=O(γ³) move to the affine 3-flat H=0
with O(γ) displacement and use
[linear 3D halfspace nets](https://arxiv.org/abs/1410.3154).
At δ=O(γ^(3/2)), moving (C,D) to the unit circle costs ≤(2δ)^(2/3)
and projecting z onto the small-eigenvalue line costs ≤δ. The
resulting auxiliary points are

    (−ty,y,1−t²,2t)/(1+t²)

or lie on one exceptional line. Multiplying the scores by 1+t²
gives (S), so §1 and the displacement observation give O(R α(R)).
The unrestricted O(R ln R) upper bound is the ordinary VC bound.

For the lower bounds, a circle with H=B=0 supplies floor(R) distinct
labels, each isolatable by a sufficiently small bounded ball. All
residuals vanish and the finite table has positive margin.

If b(γ) is not O(γ³), for each fixed hard cubic table choose γ
arbitrarily small with b(γ)/γ³≥C_table/c_table³ and set
σ=γ/c_table in §2. This gives the required margin and budget,
proving the middle lower bound without any regularity of b.

If b(γ) is not O(γ^(3/2)), use instead the strict common-horizontal-axis
ellipse tables from [C4](../c4-tangent-grid-window/README.md), with
unbounded vertical scale and worst cost Ω(R ln R) for every R.
The **F=0** construction of [scroll §2](scroll.md) realizes those
tables with margin ≥c_table σ², δ≤C_table σ³ and the same omitted
pole. Take γ arbitrarily small with
b(γ)/γ^(3/2)≥C_table/c_table^(3/2), set σ=√(γ/c_table), and conclude.
All upper and lower bounds are for a single threshold; none assumes
one witness table is simultaneously extremal at several thresholds.

## Reproduction

Run `python3 -B guarded_scroll.py | diff -u GUARDED-CHECK.txt -`
here. It checks a five-row obstruction, actual clipped private differences
on finite score grids, and the two transfers with rational arithmetic.
These checks do not replace the asymptotic arguments or rerun the
earlier inverse-Ackermann proof.
