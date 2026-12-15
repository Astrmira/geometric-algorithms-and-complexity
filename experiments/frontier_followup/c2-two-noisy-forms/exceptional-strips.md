# Inverse-Ackermann nets with boundedly many exceptional strips per test

We give an extension of [the ruled-surface argument](ruled-surfaces.md)
to curved surfaces. The exception sets need **not** be small sets of
labels, even for a single test. A random choice of strips *after*
the conflict-free sample avoids a union bound over those sets.

## 1. A strip criterion

Let X(t,w) be a continuous semialgebraic five-vector of bounded
format on I × [−B,B], I an open interval, B>0. Suppose X is C¹
in w, including one-sided derivatives at the ends. Physical points
x(t,w) in ℝ⁴ are given by an invertible linear transform of X
followed by division by a positive homogeneous coordinate and
discarding it. Use affine tests of linear norm ≤1, absolute margin
≥γ on the original labels, and threshold N/R, R≥2.

Suppose the following hold with a positive width l, a fixed K, and
a fixed integer J.

* Over **every** subinterval of t of length ≤l the physical points
  lie within Kγ of a single affine 3-flat, allowed to vary.
* For each nonzero linear functional a on the five coordinates
  the following set of t is covered by J intervals of length ≤l:

      ∃ w,w' ∈ [−B,B]:    a X(t,w)=0,    a X_w(t,w')=0.              (1)

Then the strong-net cost is O(min(N,R[1+α(R)])), with constants
depending only on format, K and J and α as in
[the ruled-surface note](ruled-surfaces.md). A fixed multiple of
γ of additional displacement of the labels is allowed.

Indeed group displacements by cells of diameter <γ/4, translating
the physical surface by one representative per class. This preserves
strict signs with margin ≥3γ/4; the translation is homogeneous
linear before division. Use the theorem on each group after reducing
the absolute threshold by the bounded number of groups, omitting
groups too small. It thus suffices to treat the exact surface. Take
one test per trace. After passing to copies on the counting layer
below, perturb t to make them distinct with at least half the margin
remaining; this uses only continuity and a finite table.

Tile I by intervals of length l, truncating at endpoints. Each
test has at most H=3J exceptional tiles meeting (1). The tiles can
contain arbitrarily many rows. On **each** tile the first hypothesis
allows linear nets for *all* the tests at any absolute threshold:
project to the flat after grouping the displacement errors in cells
of diameter <γ/8 and translating by representatives, then use
[3D halfspace nets](https://arxiv.org/abs/1410.3154). All selections
are copies of original labels.

## 2. Guards, marks and conflict repair

Use [38jq §§1–2](../../../notes/38jq_mixed_cover_sampling_and_linear_repairs.md)
with both supports the actual traces. For the maximum integral to
fractional ratio G over nonempty subfamilies of nonempty traces,
take the counting layer with n copies, k≤|C_i|<2k, W=n/k≤τ* and
integral cost ≥GW/3. Here τ* is the initial fractional cost, and k
can be arbitrarily divisible. The actual VC dimension is bounded
by the five features.

For each test subdivide I at a bounded number of points so on
each open piece it is exceptional throughout in (1), has constant
strict sign on all fibers, or has a unique zero on each fiber
and is strictly monotone there with a fixed direction. This
follows by continuity, the definition of (1), and uniform
semialgebraic finiteness. In the last case let H_i(t) be X at
the zero. Further subdivide so every a H_i is identically zero
or has at most three distinct zeros per open piece. Indeed H_i
is in a fixed four-dimensional linear space and the
[division and Rolle argument](ruled-surfaces.md#1-outer-intervals-and-inner-exceptions)
applies unchanged. Take M≥1 bounding both the number of pieces
and the number of division points per column.

Fix a large integer D and choose guards every k/D rows in t
order. Also take the tile nets above at absolute threshold k/D,
a total cost O(DW). Remove all columns hit by these selections.
Each remaining column has <k/D hits **on each tile**. Its endpoint
exceptions T_i are the union of

* its at most H exceptional tiles, and
* at most L=2M+2 guard gaps, namely end gaps and gaps whose
  closed guard span contains one of its division points.

Only the second part has size bounded by Lk/D. Nevertheless, for
every surviving pair, including self-pairs,

    |C_i ∩ T_j| ≤ (H+L) k/D.                                         (2)

Thus some monotone piece of i contributes ≥ρk hits in good gaps
with both guards inside that piece, ρ=1/(2M), for D large. In
fact (1) pieces only hit on exceptional tiles and constant pieces
cannot contribute hits in good gaps. Take B_i to be C_i restricted
to the interval spanned by the gaps with both guards inside the
chosen monotone piece, with intervening guards. In particular
B_i need not avoid all exceptional **tiles** of i. Group by
direction of monotonicity on the chosen piece.

The five-letter endpoint rule of [the ruled-surface proof §1](ruled-surfaces.md)
holds with these T_i. For alternating private marks i,j,i,j,i
in one group (each mark outside the other actual trace) suppose
the first and last are outside T_j. Evaluate the score of j at
H_i along the outer interval. At the middle three rows its signs
are −,+,−: the zeros are ordered by the actual private signs and
the common direction. At the first and last rows the comparison
is positive if j is everywhere positive on that fiber or has the
same direction as i. If the directions oppose, use respectively
the preceding and following guards, where both actual scores are
positive. The j piece continues to the guard by gap goodness,
and both roots exist there; the sign of j at the i root is
positive by opposite monotonicity. A negative constant piece is
impossible, as is (1) at those two endpoint rows. Thus we have
four distinct zeros of a nonzero comparison, impossible.

For clarity, in [the conflict repair of §2](ruled-surfaces.md#2-repair-despite-endpoint-exceptions)
take t₀=ρk/16, q=2t₀, μ=ρ/64 and (H+L)/D<μ. Trim q hits from
both ends of B_i to obtain D_i. For 0<δ<1 the conflict relation

    |C_i ∩ C_j|≥μk,   or   same group and |D_i ∩ D_j|≥δk

still has repair cost O(1/δ). The only extra care is in choosing
flanks. After the constant VC net on C_E for the first condition
and every max(1,⌊δk⌋)-th row of B_E, select H+L+1 representatives
at **each** end of B_E within its q end marks, in pairwise
distinct tiles and pairwise distinct guard gaps at that end.
Greedy selection works since each chosen representative excludes
<2k/D marks; enlarge D so 2(H+L+1)k/D<q. Thus at each end one
selected representative avoids T_F for any surviving F.

In detail, for still missed F conflicting on the trimmed marks,
between the first and last shared trimmed marks u,w there is a
selected reference mark z missing F. Use flanks a,b outside T_F,
so a<u<z<w<b. Unless F has t₀ marked rows before a or after b,
there are private F marks in (a,u) and (w,b) by |C_E∩C_F|<μk,
contradicting the endpoint rule with a,z,b. Split by flanks and
side. Reflect to take the extending side right. On Y=B_E∩[a,b],
the sets R_F=Y∩C_F∩[min D_F,∞) are in B_F and include the shared
trimmed marks. For private alternation F,G,F,G of these sets,
the last three are actually private. If |C_F∩C_G|<μk add private
F marks before min D_F and after b outside T_G using (2) and
μk+(H+L)k/D<t₀. This violates the endpoint rule again. Thus the
[local lemma of 38jq §4](../../../notes/38jq_mixed_cover_sampling_and_linear_repairs.md)
applies exactly as for ruled surfaces: bounded VC dimension for
suffix restrictions, neighbor repair by the VC net on C_F, and
fractional weights 1/(δk) on Y, of cost ≤2/δ. This proves repair.

## 3. Random strip selection after column sampling

Fix A large depending only on H and ρ, then take D sufficiently
large depending also on A,M. Unless G=O(D+A/δ), the preceding
one-time selections and ⌈AW⌉ repairs leave integral cost ≥GW/12.
The [second-moment sampling step](ruled-surfaces.md#3-restrict-to-sampled-bad-gaps-not-all-bad-gaps)
gives m=⌈AW⌉≤2AW mutually nonconflicting columns whose actual
degrees satisfy ∑ d_x² ≤ 640 A² n. Delete from D_i all marks in
the bad **gaps** of any sampled column. As in that step their
total loss is ≤√(640 A² n · 2AL n/D), at most ρ A n/8 by choice
of D. Delete also marks of i on its **own** exceptional tiles,
losing at most 2AH n/D in total. Starting with ≥ρ A n/2 we
retain ≥ρ A n/4.

Do **not** delete the union of the sampled exceptional tiles.
Independently keep each occupied tile with probability 1/2.
Retain a mark of i if its tile is kept and **none** of i's
exceptional tiles is kept. Its probability of retention is at
least p=2^(-H−1), because its own tile is not exceptional for i.
Choose a realization with at least pρ A n/4 retained marks. Now
a retained mark of any column lies outside T_j for **every**
column j having any retained mark. This is exactly what is
needed at the two endpoints. All actual traces and degrees are
left unchanged.

The first mark of each group at a row consumes at most 2n marks,
so there are at least pρ A n/8 repeated marks for A≥16/(pρ).
The full five-letter exclusion holds for retained marks against
actual traces, and within-group mark intersections are <δk.
Apply [38jq §3, Lemmas 3–4](../../../notes/38jq_mixed_cover_sampling_and_linear_repairs.md)
as in the ruled-surface proof, with b=pρ/8, moment constant 640
and s=3. Empty mark lists cause no issue: they contribute no
letters. This gives

    c W/δ ≤ C m [1+α(m)] ≤ C' W [1+α(τ*)].

Taking δ a sufficiently small fixed multiple of 1/[1+α(τ*)]
forces the earlier alternative for G. Give each label weight
R/N on heavy traces, or take all labels if cheaper. This proves
the criterion.

## 4. A differential sufficient condition

Write U(t)=X(t,0), V(t)=X_w(t,0). Suppose these are C³ and

    sup ‖X_ww‖ ≤ κ,         B≥1,
    max_{0≤j≤3} max(|a U^(j)|,|a V^(j)|) ≥ σ

at each t for every unit row a, with σ>0. If κ B²/σ ≤ l³ /100
and 0<l≤1, condition (1) has the required bounded cover (J may
depend on format). In fact (1) implies |aV|≤κ B and |aU|≤2κ B²
by Taylor's theorem. Partition its semialgebraic components into
boundedly many intervals or points where one signed derivative
has value ≥σ. Order zero is impossible. On an interval of length
d use j+1 equally spaced points and the order-j finite difference:
σ (d/j)^j ≤ 2^(j+1) κ B² for 1≤j≤3, by the mean value theorem,
taking limits for open ends. Thus d=O(l), as required.

The [two-equation application](uniform-strips.md) uses this test
on two different spatial scales. For finite regressions run
`python3 -B uniform_strips.py | diff -u STRIPS-CHECK.txt -` here.
