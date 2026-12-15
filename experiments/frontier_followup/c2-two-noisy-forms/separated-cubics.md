# Seven Darboux equations: sublogarithmic overhead at power 5/3

In the [rank staircase](rank-staircase.md), for m=7 and each fixed K,

    δ ≤ K γ^(5/3)    ⇒    τ ≤ C_K R · 2^((1+α(R))^O(1)).

The overhead is o((ln R)^ε) for **every** ε>0. Thus the full
logarithm is excluded on a strictly larger band than the previous
inverse-Ackermann upper bound at power 7/4. This is not that same
sharp upper bound at 5/3, nor a resolution of the gap down to
3/2. We use α as in [the earlier note](ruled-surfaces.md).

The issue is that a small physical residual can translate into a
much larger error in one coordinate of a ruling. Instead of moving
onto the ruling we compare **pairs** of scores at well separated
parameters. Only a bounded number of alternations are possible;
we do not require a three-zero bound. Below is a packing argument
that works despite completely uncontrolled alternation at close
parameters, without re-paying a logarithmic factor in R.

## 1. A separated-alternation lemma

Order labels by a real key t (break ties arbitrarily). Suppose
a bounded VC family of actual traces has the following properties:

* On any interval of length h the restricted traces admit O(r)
  strong nets at every relative threshold 1/r, r≥1.
* In a layer of absolute sizes [k,2k), after paying O(N/k)
  labels, each remaining column i has ≥c k marked hits for some
  fixed c>0, and a color among a fixed number of colors. Within
  each color no two columns have an alternating sequence of B
  **private marks** separated by ≥h in t. A private mark of i
  is marked by i and outside the entire actual trace of j.

Here and below the same bounds hold if no preliminary payment or
no color split is needed. In the application we will also allow
O((N/k)/ε) preliminary labels for a small parameter ε chosen below.

Then the layer costs O(W · 2^((1+α(W))^O(1))), W=N/k, with the
usual convention at small arguments. Divide the t-axis into
half-open tiles of length h. Pay O(W/ε) for tile nets at absolute
threshold εk, skipping tiles too small. If εk<1 we may simply
pay all labels. Surviving columns contain <εk hits per tile.
The marks may be chosen after this payment.

Greedily choose surviving columns and delete all others whose
**actual** intersection with the chosen column has size ≥εk,
including itself. At each step the deleted columns can all be hit
at cost O((1/ε) ln(2/ε)) by the ordinary VC net theorem restricted
to the chosen column. We show there cannot be m=⌈AW⌉ choices of
one color for a sufficiently large fixed A. This suffices by the
bounded number of colors. Take ε small compared with c.

Suppose these m columns have been chosen. Delete marks at rows
carrying just one mark among them; at least c m k−N remain.
Call these occurrences. For each column independently select
every q-th occurrence, with uniform random starting residue,
q=⌈12εk⌉. Read the selected letters in row order, using a fixed
tie order, then collapse adjacent equal letters. Some realization
has length Ω(m/ε). Indeed for each occurrence having at least q
later occurrences of its letter, the probability that it and
the q-th subsequent one are selected is 1/q. Between them are
q−1 rows with at least one other occurrence each. If there are
n_j occurrences of another letter j strictly between the endpoint
rows, the probability that none is selected there is
max(0,1−n_j/q), since they are consecutive occurrences of j.
Multiplying over other letters gives probability ≤exp(−(q−1)/q)
of no separator, independently of the first selection. Thus the
expected number of selected gaps separated by another letter is
Ω((c m k−N−m q)/q)=Ω(m/ε), taking A large and ε small. Each such
gap contributes a distinct run end.

An alternation of 3B selected letters would give B separated
private marks. Split into consecutive triples i,j,i or j,i,j.
Between the two endpoint **rows** of each triple are at least
q−1 occurrences of the outside letter. Discard those shared with
the other actual trace (<εk), and those on the two endpoint tiles
or their immediate neighbors (<6εk). Choose one remaining mark.
The choices are in increasing order with gaps ≥h, alternate in
letter and are private, a contradiction. This works even with
ties, since a single letter occurs only once per row.

By the [fixed-order Davenport–Schinzel bound of Pettie](https://arxiv.org/abs/1204.1086)
the collapsed length is ≤m·2^((1+α(m))^O_B(1)).
Choosing 1/ε a sufficiently large constant times that overhead
(with an upper envelope at m=⌈AW⌉) yields a contradiction.
The extra ln(2/ε) in the repair fits the claimed bound. Summing
over doubling layers starting at ⌈N/R⌉ costs O(R) times the same
overhead at R by the geometric series.

## 2. A tube with one additional residual

Let η=γ^(2/3) and h=√γ. Consider chart rows

    (1,t,L,Y),     Y∈ℝ²,      L=t²+|Y|²,
    |Y|≤Cη,       |t|≤C√η.

Use affine tests in these five homogeneous coordinates with bounded
coefficients and margin ≥c₀γ. Assume a common additional equation

    F=A(t)+(c+d t)L + P(t)·Y,      |F|≤C γη,                         (1)

where A is affine and P is an affine two-vector, all coefficients
bounded. Assume also **either** |d|≥c₀ **or** |P(t)|≥η at every
row, and that P is not identically zero. Then the bound of the
theorem holds. All constants may depend on the displayed bounds.

First group labels by the values of F and |Y|² into finitely many
intervals of lengths ε₀ γη and ε₀ η² respectively; ε₀>0 is a
sufficiently small fixed constant. On each group subtract the
representative of |Y|² from L and the representative of F
from F, adjusting A and the test constants accordingly. Thus

    L=t²+ρ,     |ρ|≤ε₀ η²,     |F|≤ε₀ γη.

The grouping does not affect P,c,d. Divide the threshold among
the groups. Every t-tile of length h admits linear nets: replacing
t² by its tangent at the tile center costs O(γ) in L including ρ,
so group errors and take 3D halfspace nets. Parameter endpoints
or repeated t values cause no problem.

Choose one test for each trace. Write it as

    S_i=a_i+b_i t+c_i L+v_i·Y,

negative for a hit. Perturb v_i slightly, retaining at least half
the original margin, so any two are independent and
det(v_i,P(t)) is nonzero at every row where P(t)≠0. Rows with
P(t)=0 have just one possible t since P is not identically zero;
pay by the tile nets. Specifically, in §1 pay the two extreme-t
rows and the tile nets at threshold εk before marking. Any
survivor with ≥k hits has

    |b_i| ≤ C₁ (√η + η/h).

Indeed if larger, a_i+b_i t+c_i t² is monotone with derivative
of magnitude >|b_i|/2 throughout, while the remaining terms are
O(η). Since the extreme row at the smaller polynomial value is
missed, all hits lie within distance h of that end for C₁ large,
impossible by the tile payment. Mark the majority of hits with
the same sign of det(v_i,P(t)), excluding the at most one tile
at a zero of P. Use that sign as color. This gives ≥k/3 marks
for small ε.

We show no two columns in a color can alternate on 50 private
marks separated by h. For a pair i,j take the unique affine
scalar functions R_i,R_j satisfying

    P(t) = R_i(t) v_i + R_j(t) v_j.

On a private mark of **either** column we need both determinants
to have the same sign. In an alleged alternation each determinant
has the desired sign between the first and last marks of its own
letter, by affinity. Thus discard the first and last letter.
On the remaining span R_i,R_j have opposite signs and fixed
orientations. Discard also nodes at distance <h from a real root
of either nonconstant R. This removes at most four more nodes;
at the remaining nodes |R'_l|≤|R_l|/h. Put M=|R_i|+|R_j|.

Define the cubic polynomial D and affine B by

    D=A+(c+d t)t²−Σ R_l(a_l+b_l t+c_l t²),
    B=c+d t−Σ R_l c_l,     D=F−Σ R_l S_l−Bρ.

Writing D_j for its coefficients, B₁=D₃ and
B₀=D₂+Σ R'_l b_l. Consequently on the retained nodes,

    |Bρ| ≤ ε₀ [ η² (|D₂|+C√η |D₃|) + C₂ γ M ].                     (2)

Indeed η²(√η+η/h)/h=O(γ), precisely the balance used here.
Also

    |F| ≤ C₃ ε₀ [γ M + γ^(3/2) |D₃|].                               (3)

For |P(t)|≥η use boundedness of v_l. Otherwise |d|≥c₀ and
if M≥η there is nothing to prove. If M<η, then
|Σ R'_l c_l|=O(η/h)=o(1), hence |D₃|≥c₀/2 and γη≤γ^(3/2).
As usual margins bounded away from zero can be handled separately.

At each such node −Σ R_l S_l has magnitude ≥c₀γ M/2 and sign
determined by which private letter occurs. Thus for ε₀ small the
sign of D agrees unless

    |D(t)| ≤ C₄ ε₀ [η² |D₂| + γ^(3/2) |D₃|].                        (4)

Here η^(5/2)≤γ^(3/2). A nonzero right-hand bracket permits at
most three separated nodes satisfying (4). Otherwise interpolation
at four nodes of modulus ≤C√η and gaps ≥h gives

    |D₃|≤4 h^(−3) max |D(t)|,    |D₂|≤12 C√η h^(−3) max |D(t)|.

Insert these estimates in (4), using η^(5/2)≤h³, a contradiction.
If the bracket is zero there are no sign disagreements, directly
from (2)–(3) and M>0. In either case deleting at most nine nodes
from the original alternation leaves a consecutive run of at
least five nodes of agreement. This is impossible for a cubic.
The lemma of §1 now proves the tube assertion.

## 3. Why seven restrictions give these tubes

Use [rank-staircase §1](rank-staircase.md) with its bounded basis,
allowing as extra covering pieces the tubes of §2 after a chart
rotation and a bounded translation of the last two Cartesian
coordinates. A translation changes the L row by an affine function
of those coordinates and 1. The inverse change is bounded, and
division by the original positive chart denominator preserves
signs; we restrict to the bounded chart of that argument. These
are fixed-format first-order pieces. It is enough to allow
nonconstant traces in applying §2: their affine constants on the
sphere are bounded, and constant traces cost at most one label.
The hypotheses on P may be imposed on the part of the tube used.

For an escaping point write s,u,v,w as there. If u≥η, exactly the
12-monomial argument of §4 there works, since δ/(uw)=O(γ/w).
Otherwise the bounded basis expresses all of L,y,z as k-affine
functions of t up to O(η). Rotate the three Cartesian coordinates
over k to align that affine line's direction with the first axis.
Explicitly y,z have the form a+b t+O(η) with a=o(s), b=o(1):
the eliminated coefficients on 1,t have these sizes since the
original y,z were o(s), and subsequent bounded elimination preserves
them. The new first coordinate is still t+o(s); reuse t for it.
Translate the remaining two Cartesian coordinates by the fixed
transverse offset, now calling them Y. Thus |Y|=O(η) and
L=t²+|Y|² is still affine in the new chart rows, and is a k-affine
function of t up to O(η). In particular s²=O(η): otherwise no
affine function over k can approximate t² to o(s²), since
1,t,t² have distinct leading classes. This also gives |t|=O(√η).

Among the 15 homogeneous monomials keep the eight

    1, t, L, Y₁, Y₂, t L, t Y₁, t Y₂.

The eight-dimensional equation space (including the chart relation)
intersects them in at least one dimension. Choose a unit row there
over k; this is (1) with residual O(γη). If |P(t)|≥η we have the
second alternative in §2. Otherwise P has constant term O(η)
and slope O(η/s) by the distinct leading classes of 1,t.
We must then have |d| bounded below by a standard positive constant.
Indeed if d were infinitesimal, (1) would imply
A(t)+c t²=o(s²), since η²≪γ≪s². The three distinct classes
would force all coefficients of A and c infinitesimal as well,
contradicting normalization. Moreover P cannot vanish identically
as a polynomial: in that case
A(t)+c t²+d t³=O(γη+η²(|c|+s|d|)).
The four leading classes are distinct; if the maximum of the
four monomial sizes is M, the last error term is o(M) since
η²≪s². Thus M=O(γη)=o(s³), impossible for unit coefficients.

This gives a forbidden tube over k, completing the argument.
The use of seven hypotheses is in the dimension count and the
large-u progression case, not in the separated-alternation lemma.

Run `python3 -B separated_cubics.py | diff -u SEPARATED-CHECK.txt -`
here. These finite exact checks complement the proof, not a formal
verification.
