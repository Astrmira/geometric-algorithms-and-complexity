# C2: a high-transversal dual must cluster at every patch scale

This is a necessary condition, not a construction or a resolution of C2.
It strengthens the projection test in [112](../../../notes/112_overlap_entropy.md):
a patch need not admit a diffuse **linear** projection, nor have size comparable
with the query radius. In particular the shallow part of a nearly planar
sphere patch is handled even when its points look collinear. The device is
an inversion with one of six poles, chosen **after** local normalization.

## Statement

Let P be n distinct rational points in 3-space of bit size at most
A log₂ n per coordinate, and take distinct k-point traces I of open balls,
a ln n ≤ k ≤ b ln n for fixed positive a,b. Suppose a probability μ on
these traces satisfies, for each fixed trace B and integer 1 ≤ t ≤ k,

    μ{ I : |I ∩ B| ≥ t } ≤ (ln n)^C exp(−λ t)/n,       λ > 0.

For every fixed ε in (0,1), there are an integer M and δ>0, depending
only on A,a,b,C,λ,ε, such that for all sufficiently large n, outside
μ-mass at most n^(−δ), the following holds **simultaneously** for every
Euclidean ball U of positive radius r:

    I ∩ U, up to εk missed points, is covered by at most M
    Euclidean balls of radius r n^(−δ).

Centers and covers may depend on I,U. The loss is relative to the full
trace, not the patch. The conclusion also holds for closed patches.
By [112 §1](../../../notes/112_overlap_entropy.md) such a μ is forced
if the hitting number is at least γn with fixed γ>0 (λ=γ/2). Thus a
family in which every trace has a patch resisting the above cover for
every fixed M and δ eventually (fixed ε) has hitting number o(n).
The conclusion is about the dual law, **not** uniform counting of traces.

## Proof

**Contradiction sequence.** If false, take M=j², δ=1/j, and arbitrarily
large increasing n=n_j ≥ exp(j²) with a bad batch of mass > n^(−1/j).
Choose one witness patch per bad trace; no union bound over patches.
Remove from that patch any ball of radius r n^(−1/j) holding ≥k/j
remaining hits, until impossible. There were at most j removals, so
>εk remain. Since there are at least two such hits, and one small ball
could not cover P, both r and 1/r are n^O(1) by rational spacing and
diameter. Take a dyadic grid of side L in [r,2r) and retain the most
populated half-open cell of remaining hits. There are at most 4³ cells
meeting the patch. Translate its center to 0, divide by L. Among the
≥εk/64 retained hits in [−1/2,1/2]³, every ball of radius 1/(2F)
holds <k/j hits, for F=2^ceil((log₂ n)/j); F→∞ and F=n^o(1).
Given one retained label the grid cell has O_A(log n) possibilities.

**Deep hits are rare.** In these coordinates let C₀,R be the actual
query center and radius, m=||C₀||∞, and

    g(x)=(R²−||x−C₀||²)/(1+m).

Clip its constant coefficient to [−10,10]. On the cube the nonconstant
part has absolute value ≤4, so clipping preserves positivity and the
threshold g≥F^(−6). Group by cell and coefficients rounded to step
F^(−8); all coefficients now have bounded range. There are at most
n log n · O_A(F^O(1)) such groups. Within each group the clipped
polynomials differ by ≤6 F^(−8) on the cube. Thus every retained
hit with g≥F^(−6) belongs to every query in its group. For traces with
at least εk/128 such hits, comparison to one representative in their
group and the tail bound give total mass

    n^o(1) exp(−λεk/128),

negligible against the bad batch. Discard them and forget this grouping.
For each surviving trace select all retained hits with 0<g<F^(−6);
these number at least ck for c=ε/128.

**Uniform curvature without a radius hypothesis.** Choose p among ±4eᵢ
with p·C₀=−4m. Using any selected x,

    D=||p−C₀||²−R²
     =16−||x||²+2(x−p)·C₀−(1+m)g(x) ≥ 1+m,

since ||x||₁≤3/2. With this common pole within each cell/pole group,
y=(x−p)/||x−p||² sends each query to a ball with center h=(C₀−p)/D
and radius ρ=R/D, because

    ρ²−||y−h||²=(1+m)g(x)/(D ||x−p||²).

In particular ||h||≤4, ||y||≤1/3 and the selected shell error is
in (0,F^(−6)). Distances are divided by ||x−p||·||x'−p||≤25.
Hence an iid triple of uniformly selected hits in one trace has all
pair distances ≥q=1/(50F) except with probability ≤3/(cj).

**Selecting a projection.** For any such separated triple the cross
product v of its differences has norm ≥10^(−8) F^(−3) eventually.
Indeed project the third point onto the longest side AB at W; W is
between A and B. For altitude d≥q/2 this follows immediately. Otherwise
AW,WB≥q/2. The squared distance to h at W is its linear interpolation
along AB minus AW·WB, hence at most ρ²−q²/4. At the third point it
is ≥ρ²−F^(−6), and the difference is ≤10d. Thus d≥q²/80
eventually, giving the claim.

Take X=(y₁−s y₃,y₂−t y₃), Z=y₃, with s,t independent uniform on
{0,1/F,…,(F−1)/F}. X lies in [−1,1]². The signed double area after
projection equals (s,t,1)·v. For each separated triple the probability
of absolute double area ≤32 F^(−12) is O(1/F): if either first
component has magnitude ≥||v||∞/4, count mesh points in that coordinate
with the other fixed; otherwise the last component dominates. Averaging,
choose a projection for this trace with small-area triple probability
O(1/j+1/F). A line tube of radius 2 F^(−12) holding fraction u of
the projected hits would give at least u³ such triples (expand the
determinant in tangent/normal coordinates, bounding each difference
by 2√2 and each normal difference by 4 F^(−12)). Hence every tube
has fraction o(1), uniformly over the surviving batch.

**Entropy step.** Group J now consists only of the cell, pole and
projection code, giving O_A(F² log n) options given a selected label.
Coordinates of the selected labels are rational with O_A(log n) bits,
independent of any requested dispersion tolerance. Use [112 §§2–4](../../../notes/112_overlap_entropy.md)
on this n^(−o(1))-mass batch. To specify why the nonlinear chart is
admissible: the two-sample marking uses original trace membership
and projected strips in the chart of the trace being marked; their
polynomial trace counts persist. Every separation and height comparison
is within a single group, where all selected labels use the **same**
chart and membership in each compared query is exactly membership in
its inverted ball. Strict affine separation of finite exclusive sets
follows by subtracting squared-distance slacks. A label selected for one
trace but not marked for the other still uses its original membership;
no point at the pole is ever selected in that group. The entropy
variable P in §4 is the original label with at most n choices, and
given label and group its coordinates are determined. Thus no global
affine chart or multiplication of n is needed. In particular c does
not tend to zero as the fixed tube tolerance in 112 tends to zero.
The contradiction proves the statement.

For any **fixed** depth one may iterate the conclusion: choose the
next error tolerance after the preceding branching bounds are fixed,
so the sum of losses over all nodes is ≤εk. Use the minimum exponent
across these finitely many applications, shrinking it if needed for
the union of exceptional masses. The argument gives no uniform control
as depth grows. Hierarchical clustering with successively smaller
masses is still a live obstruction; compare [103](../../../notes/103_sparse_ball_incidence.md).

Run `python3 check.py` for exact arithmetic controls, not a substitute
for the asymptotic proof. The large-radius control is a local chart
example, not a high-transversal family.
