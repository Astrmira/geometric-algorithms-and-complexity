# Sharp halfspace nets on arbitrary semialgebraic ruled surfaces in four dimensions

Take finite labelled rows of the form

    X(t,y) = U(t) + y V(t) ∈ ℝ⁵,

where U,V are five-vectors of univariate semialgebraic functions of
bounded format. The interval(s) of t, the functions and their real
coefficients may vary with the data. Use strict homogeneous tests
a·X<0 with nonzero scores on all rows. For threshold N/R, R≥2, the
minimum hitting set of original labels has size

    O(min(N, R [1+α(R)]))

with a constant depending only on format. Here α is the inverse
Ackermann function used in [38jr](../../../notes/38jr_marked_alternations_and_one_sided_repairs.md).
In particular this holds for affine halfspaces on **any** bounded-format
one-parameter family of affine lines in ℝ⁴ (append coordinates 1,0 to
the two vectors). For affine tests one may make the scores strict by
a constant shift on a finite table. No boundedness, injectivity,
transversality, height or margin condition is imposed. Bounded unions
and restrictions to arbitrary subsets are allowed.

The worst order over this class is sharp, already for the fixed
[cubic scroll](guarded-scroll.md#2-cubics-transfer-without-sacrificing-a-sign-class-with-f-exactly-zero)
(t,t²,y,ty), by that note and [38jr §6](../../../notes/38jr_marked_alternations_and_one_sided_repairs.md).
We do not assert that each surface has the same lower bound.

The earlier [quadratic pencil](quadratic-scroll.md) used degree four
and a special pole argument. Both features disappear here. On a
marked outer interval the comparison is a linear functional on a
curve in a four-dimensional vector space. The remaining obstacle is
that **the inner trace can reverse its vertical direction many times**.
We use guard gaps as small exceptional sets for the two outermost
letters only. After sampling columns we discard the union of their
exceptional sets using the second-moment bound. Discarding this union
over all columns before sampling would have no useful cost estimate.

## 1. Outer intervals and inner exceptions

Use one test per trace. By univariate semialgebraic cell decomposition
split the domain into boundedly many points and open intervals of
continuity of U,V. At a single parameter two extreme y rows suffice.
Work on one open interval. The proof uses the counting lemma of
[38jq](../../../notes/38jq_mixed_cover_sampling_and_linear_repairs.md)
with both supports equal to the actual trace. On its counting layer,
copies may be given distinct t coordinates by arbitrarily small
perturbations within the interval: finitely many nonzero scores are
preserved by continuity. All sets and choices below concern **copies**
until selected rows are projected back. Use increasing t order.

Write a score as P_i(t,y)=q_i(t)+l_i(t)y. Where l_i≠0 set

    H_i(t) = U(t) − [q_i(t)/l_i(t)] V(t).

It takes values in a_i^⊥ of dimension four. Divide the parameter
interval into at most M open subintervals and at most M boundary
points per test, M depending only on the format. On each subinterval
either l_i vanishes and q_i has constant sign, or l_i has a fixed
nonzero sign and **each** a_j·H_i is identically zero or has at most
three distinct zeros. This division only depends on i.

Here is a direct proof of the last property. On an interval the
functions a·H_i span dimension at most four. Take a basis f₁,…,f_d,
and subdivide into C¹ pieces where f₁ is zero or nowhere zero,
using semialgebraic finiteness. On zero pieces use the remaining
functions. Otherwise divide by f₁ and apply induction to the at most
d−1 functions (f_r/f₁)' for r≥2. On each resulting open interval,
a combination divided by f₁ either has identically zero derivative
(hence is constant), or its derivative has ≤d−2 distinct zeros.
Rolle gives the claim. Start at dimension one by subdivision at the
boundary of the zero set. Zero-dimensional spans need no subdivision.
Format is uniform: parameterized linear combinations, ratios,
derivatives and one-variable subdivisions have bounded format by
real quantifier elimination at this bounded recursion depth.

Write k≤|C_i|<2k for the common layer sizes of the actual traces.
Choose an integer D, large depending only on M as specified below;
k can be taken arbitrarily divisible. Pay every k/D-th row as a guard
and remove all hit columns. Thus every remaining score is strictly
positive on every guard, and there are ≤DW guards, W=n/k for n copies.
A gap means the rows strictly between consecutive guards or the
initial/final rows beyond the guards. For i call a gap bad if it is
an end gap or if the closed t span of its bounding guards contains
a boundary point of i's subdivision. Their union T_i has

    |T_i| ≤ L k/D,       L=2M+2.

All good gaps have their two guards in one open subinterval. Gaps
of identically zero l_i there cannot contribute a hit since q_i has
constant sign. Thus if D≥2L, some subinterval with fixed nonzero sign
contains at least k/(2M) hits in good gaps. The gaps with both guards
inside this subinterval form a consecutive string. Let J_i be their
row span, including intervening guards, and put B_i=C_i∩J_i. Group
by the two choices of sign of l_i there. We have |B_i|≥ρk with
ρ=1/(2M), and B_i avoids T_i.

**Endpoint rule.** For two surviving columns in the same group
there cannot be five increasing rows alternating

    B_i ∖ C_j,    B_j ∖ C_i,    B_i ∖ C_j,    B_j ∖ C_i,    B_i ∖ C_j,

provided the first and last rows are outside T_j. No condition on
the other three rows is needed. Indeed on the interval of i use

    a_j·H_i = P_j − (l_j/l_i) P_i.

On the middle three rows the two vertical coefficients have the
same sign because the middle row is between two marked j rows;
the comparison has signs −,+,−. At the first row it is positive
if the signs agree. Otherwise use the preceding guard: both scores
are positive there and the ratio is negative, by goodness of the
gap for both columns. The guard still lies inside i's subinterval.
At the last row use the following guard in the same way. This gives
four distinct zeros of a nonzero comparison, a contradiction. The
rule is unchanged under order reversal. In particular, no extra
endpoint is silently assumed for an unguarded pole.

## 2. Repair despite endpoint exceptions

Here and below we spell out the changes to the sampling proof, since
the five-letter hypothesis of [38jr §§1–4](../../../notes/38jr_marked_alternations_and_one_sided_repairs.md)
does **not** hold as stated. Fix t₀=ρk/16, q=2t₀ and μ=ρ/64, choosing
k divisible accordingly. Take L/D<μ. Trim the first and last q
members of each B_i to obtain D_i of size ≥ρk/2. For 0<δ<1 define
a conflict by

* |C_i∩C_j|≥μk, or
* same group and |D_i∩D_j|≥δk.

For any reference E we can hit E and every conflicting **actual**
trace using O_M(1/δ) copies. First use a constant-size relative μ/2
VC net on C_E (VC dimension bounded by the five features). Select
every max(1,⌊δk⌋)-th row of B_E. In each of the first and last q
members of B_E also select representatives of L+1 distinct guard
gaps. They exist since each gap contains <k/D rows and q>Lk/D;
guards never hit E. This is the extra endpoint expense.

Let F still missed conflict with E. Put u,w the first and last
members of D_E∩D_F. Some selected B_E member z is strictly between
them, since any run of ≥δk members contains a selection and its
endpoints here belong to F. Choose selected flanking representatives
a,b for E, one at each end, **outside T_F**; there are at most L
bad gaps. Thus a<u<z<w<b and all of a,z,b miss F.

Either B_F has ≥t₀ members before a or ≥t₀ after b. Otherwise among
the q members before u and q after w we can find x∈(a,u), y∈(w,b)
in B_F outside C_E, since the actual intersection has size <μk<t₀.
Then a,x,z,y,b violate the endpoint rule. Assign F to one available
side and its chosen pair a,b. There are only constantly many classes.

By reversing order consider a class extending beyond b, with a,b now
common to the class. On Y=B_E∩[a,b] use s_F=min D_F and

    R_F = Y ∩ C_F ∩ [s_F,∞).

This contains D_E∩D_F and lies in B_F since F's marked interval
continues past b. For F,G in this class with |C_F∩C_G|<μk there
is no four-letter alternation in the private differences of R_F,R_G.
Indeed, for p₁<p₂<p₃<p₄ alternating F,G,F,G, the last three are
actually private, since both starts are reached by p₂. Take x<s_F
and y>b in B_F outside C_G **and** T_G; there are at least t₀
choices at each end before the exclusions and μk+Lk/D<t₀.
Then x,p₂,p₃,p₄,y violate the endpoint rule.

Apply the [local linear lemma, 38jq §4](../../../notes/38jq_mixed_cover_sampling_and_linear_repairs.md)
with fractional supports R_F, targets C_F and neighbors defined by
actual intersection ≥μk. Neighbors admit constant VC-net repair as
above, R_F have bounded VC dimension as suffix restrictions on Y,
and the four-letter exclusion holds for non-neighbors. Uniform
weights 1/(δk) on Y cost ≤2/δ. This proves the conflict repair
bound. All selections project to original labels. The proof never
uses a hit in T_F as a substitute for an actual hit of F.

## 3. Restrict to sampled bad gaps, not all bad gaps

For a nonempty finite family of nonempty actual traces use the maximum
ratio G of integral to fractional hitting number over nonempty
subfamilies. By [38jq §1](../../../notes/38jq_mixed_cover_sampling_and_linear_repairs.md)
the counting layer above can be taken with W≤τ* (original fractional
hitting number) and integral cost ≥GW/3. Unless G≤6D, deleting
columns hit by the guards leaves integral cost ≥GW/6. The sequential
sampling argument of **38jq §2** therefore gives, for any fixed
integer A≥2 and unless G≤24A times the repair budget, a sample of
m=⌈AW⌉≤2AW mutually nonconflicting columns with

    ∑ d_x² ≤ 640 A² n,

where d_x counts actual sample hits. Indeed after <m selections the
remaining integral cost is >GW/12, so the conditional inclusion
probability of any copy in the next chosen column is ≤12/W by
fractional duality and maximality of G. Summing first and second
moments gives the stated bound. The factor-two loss in this step
allows the one-time guard payment.

Take A≥16/ρ. Now, **only for this sample**, delete from the D_i
marks all rows in T=⋃ T_j over the sample. Its size is ≤2ALn/D,
so the total number of lost marks is at most

    ∑_{x∈T} d_x ≤ √(640 A² n · 2AL n/D) ≤ ρ A n/8

by choosing D sufficiently large depending only on M. This fixes the
earlier choice of D without dependence on δ. At least ρ A n/2
marks existed originally; the first mark of each group at each
row consumes at most 2n. Thus repeated marks in groups number
≥ρ A n/8. Within a group any two mark sets still intersect in
<δk rows. And now the five-letter exclusion against actual traces
holds everywhere on the retained marks by §1.

Use [38jq §§3, Lemmas 3–4](../../../notes/38jq_mixed_cover_sampling_and_linear_repairs.md)
with b=ρ/8, second moment constant 640 instead of 160 (increase H
accordingly), and s=3. They require only these retained marks, not
that they remain intervals. They give

    c_M W/δ ≤ C m [1+α(m)] ≤ C_M W [1+α(τ*)].

Taking δ a sufficiently small fixed multiple of 1/[1+α(τ*)]
contradicts this inequality. The alternatives for G therefore imply
G=O_M(1+α(τ*)). This proves the theorem by giving each label weight
R/N on the heavy traces, or by taking all labels if cheaper. For the
initial bounded domain split divide the absolute threshold by the
number of pieces, omitting those too small to qualify.

Run `python3 -B ruled_surfaces.py | diff -u RULED-CHECK.txt -`
for exact finite checks of multiple sign reversals, endpoint guards
and the moment constants. The asymptotic proof uses the indicated
branch lemmas, not the finite test.
