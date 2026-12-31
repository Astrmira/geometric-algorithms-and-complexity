# Unrestricted exact uniform phases at every fraction m/(m+1)

**This resolves the actual unrestricted leading A5 value in closed form at infinitely many nontrivial additional ratios and falsifies the bold arithmetic-defect strictness conjecture.** It does not assume any pure integer rows, bounded column margin spread, residual fragmentation degree, finite graph architecture or type PSD dominance in the upper argument.

It extends the independently proved price dual of pure-residual-uniform-phases-fragment-price-dual.md to FULL columns with arbitrary nonuniform margins, including arbitrarily high integer parts. The original exact variational value `lim C=μ/D(μ)` and physical uniform upper are already proved.

## 1. The theorem

Fix integers q≥1, m≥2, a=m/(m+1), b=1/(m+1), μ=q+a. Put

    A=a−b, K=a²+b², e0=a K,
    E(μ)=q+e0=q+a³ E(1/a),
    β=2b−3K<0.

Then the TRUE unrestricted finite-type transport invariant satisfies

    D(q+a)=q+a(a²+b²)=E(q+a),

and hence for EVERY fixed h≥1 and EVERY integer sequence r/K_geom→1/(q+a) (where K_geom is the original smaller part size),

    lim c_min(K_geom,h,r) h²/(4 K_geom r)
      = (q+a)/(q+a(a²+b²)).

Examples: at μ=5/3 the exact normalized limit is 45/37; at μ=7/4 it is 56/47. These were previously not single-column-cap equality ratios, because

    f(μ)−E(μ)=a²−e0=a b A>0.

Thus this exact unrestricted equality supplies infinitely many genuine counterexamples to arithmetic-defect-strictness-conjecture.md, which predicted D>E whenever E<f. The spectral purity conjecture is consistent with these now-closed ratios: the uniform pure pattern actually suffices, but purity at other ratios remains unproved.

The same upper argument is an abstract fair-energy theorem for q=0, mean a<1; the original geometric invariant D is used only for μ>1 here. The case m=1,a=1/2 was already exact by the independent single-column cap (E=f), not a new nontrivial phase.

## 2. Import precisely the independent price dual, NOT a pure-core assumption

Use the fragment price from pure-residual-uniform-phases-fragment-price-dual.md:

    p_s(t)=t³+A t²−a²t,  0≤t≤1/2,
    p(t)=p_s(t) for t≤1/2, p(t)=−p_s(1−t) for t>1/2.

It obeys Σ_row p≤0 for EVERY nonnegative row-one partition, arbitrary number of pieces, including pure rows. The small branch is nonpositive, strictly negative for positive t≤1/2, and is superadditive on its interval; the large branch cancels the sum of all complementary small pieces. This row inequality never assumed residual columns or a pure integer core.

The independent analytic column-dual lemma proved there says that for any residual-sized number r∈(sqrt(e0),1], writing x=r−a, Γ=r²−e0, J=2bA+(2+b)x−x²,

    c(r)=[p(r)−β x]/Γ=1−xJ/Γ >0,
    L(c)=min_{0≤s≤1/2}[s²+(A−c)s−a²],
    r L(c) ≥ β x−c e0,
    p(r)−c r²=β x−c e0.                               (DualData)

All sign ranges and piecewise small minimum cases are verified in that independent proof. For this extension the key imported facts are c>0, the small lower envelope, and the displayed supporting-point inequality. We now derive a FULL-column inequality for any margin M_col≥q+sqrt(e0), without assuming the column contains pure entries.

## 3. Margins between q+sqrt(e0) and q+1: concavity forces a price-extremal integer core

Take ANY full column partition with total margin M_col=q+r, where sqrt(e0)<r≤1. Use c=c(r) and L=L(c) from DualData. Write g(s)=p(s)−c s². For every small piece s≤1/2, g(s)≥L s by the definition of L.

For large pieces s>1/2 define the continuous large-branch function on the CLOSED interval [1/2,1]:

    h(s)=−p_s(1−s)−c s²−L s.

At s=1/2 this is the large-branch limiting value, not the actual p(1/2). It satisfies

    h(1/2)≥0,

because p_s(1/2)<0 and p_s(1/2)−c/4≥L/2. Also

    h(r)=p(r)−c r²−rL ≤0

by DualData. The function h is strictly concave: h''(s)=−p_s''(1−s)−2c=−6(1−s)−2A−2c<0. It follows

    h(1)≤0 and h(1)≤h(r).

Indeed if h(1)>0 as well as h(1/2)≥0, the interpolated value at r>1/2 would be positive, contradiction. Once h(1)≤0, it is the smaller endpoint, so h(r)≥h(1). This includes r=1 directly (h(r)=h(1)). At r=a the small gap is zero, h(r)=0 and h(1)<0 since c=1,L=−K and K<1; strictness is not needed for the upper.

Let s_1,...,s_k be all the actual pieces in this column strictly >1/2, and let other pieces be small, including actual half entries. Their total is M_col. The price-energy sum is at least

    Σ_all g(s) ≥ L M_col + Σ_{j=1}^k h(s_j).           (LargeSum)

For any fixed k with such a feasible choice, minimize the concave function Σ h over the compact polytope

    1/2≤s_j≤1,     Σ s_j≤q+r.

A concave function attains a minimum at an extreme point (write any point as convex mixture of finite vertices and use concavity). Every extreme point has all coordinates equal to 1/2 or 1, except possibly ONE strictly fractional coordinate p∈(1/2,1): if the sum inequality slack, any fractional coordinate could vary both ways; if tight, two fractional coordinates could vary oppositely in a nontrivial segment. This proves the asserted vertex structure without assuming integral margins. The artificial half coordinates at vertices have h(1/2)≥0 and may be dropped when deriving a lower bound.

Let n count the pure ones at such a vertex and possibly one remaining fractional p. We claim

    Σ h(s_j) ≥ q h(1)+h(r).                             (ExtremeBound)

Check all integer cases:

- If n≤q−1, each remaining fractional term is at least h(1) by concavity between endpoints and h(1)≤0≤h(1/2). Thus whether or not that term exists, the sum is ≥(n+1)h(1)≥q h(1). Because h(r)≤0 this is at least qh(1)+h(r). If there is no fractional term this bound is still valid since adding another nonpositive h(1) only weakens.
- If n=q, a fractional coordinate, if present, is ≤r because sum of q unit entries and it cannot exceed q+r. Concavity on [1/2,r] gives h(p)≥min{h(1/2),h(r)}=h(r); if absent the sum≥q h(1)≥q h(1)+h(r).
- n=q+1 is possible only r=1 and then no other positive coordinates can occur, yielding exactly (q+1) h(1)=q h(1)+h(r).
- n>q+1 impossible. The case k=0 is also immediate because the empty h sum zero is ≥ qh(1)+h(r).

Thus ExtremeBound holds for every extreme and hence every original large-piece list. This is a LOCAL COLUMN minimization in the price-energy dual, not a physical row purification or an assumption of q actual pure rows.

Combine LargeSum and ExtremeBound with g(1)=p(1)−c=−c, and h(r)=p(r)−c r²−L r:

    Σ_all [p(s)−c s²]
       ≥ L(q+r)+q h(1)+h(r)
       = q g(1)+p(r)−c r²
       = β(r−a) − c(q+e0).                         (FullLow)

Since M_col−μ=r−a, this is exactly the desired FULL column price inequality. It handles r=1 and q=0 as well. The actual column may contain NO pure entries; the proof only compares a scalar column-partition potential to its extreme-point lower bound.

## 4. ALL higher margins M_col≥q+1: one positive constant coefficient suffices

The preceding argument only covered margins with integer part q. Unrestricted geometry permits some column types with arbitrarily large margins, so this step is essential.

Choose the positive coefficient at residual r=1 from DualData,

    c_* = c(1) = (−β)b/(1−e0)
        = (3−8b+6b²)/(3−4b+2b²).

The denominator>0. The numerator=−β>0, so c_*>0. Also c_*<−β because e0=aK<a (K<1), hence 1−e0>b. We will prove the stronger per-fragment inequality

    p(s)−c_* s² ≥ −c_* s   for EVERY s∈[0,1].       (UnitPrice)

For s>1/2, p(s)≥0 and c_* s(1−s)≥0, immediate. For 0≤s≤1/2, after dividing by s if positive, UnitPrice is equivalent to

    s²+(A−c_*)s+c_*−a² ≥0.

Set t=c_*−A. Exact algebra gives

    t=2bK/(3−4b+2b²)>0,
    c_*−a²=t−b²    (since a²−A=b²).

Completing square, the displayed quadratic equals

    (s−t/2)²+t−t²/4−b².

It is nonnegative by simple uniform rational bounds valid for EVERY b∈(0,1/3]:

    17/9 ≤ 3−4b+2b² ≤3,
    5/9 ≤ K≤1,
    10b/27 ≤ t ≤ 18b/17 ≤6/17.

Consequently

    t(1−t/4) ≥ (10b/27)(31/34)=155 b/459
              >153 b/459 = b/3 ≥ b².

Thus UnitPrice is actually strict at any positive small fragment; at large s<1 it is also strict. These are analytic bounds over the whole infinite m range, not a sample.

Now sum UnitPrice over ANY column of margin M_col≥q+1 to get

    Σ p(s)−c_* Σ s² ≥ −c_* M_col.

Since c_*≤−β, and the defining coefficient at r=1 satisfies `−c_*=β(1−a)−c_* e0` (p(1)=0),

    −c_* M_col
       ≥ −c_*(q+1)+β(M_col−q−1)
       = β(M_col−μ)−c_*(q+e0).                     (FullHigh)

This holds without any upper bound at all on the column margin, and without a specified integer part beyond being ≥q+1. At M_col=q+1 both branches agree with the same coefficient c(1).

## 5. Apply the full dual to the unrestricted fair invariant

Consider any legitimate finite singleton dominated-fair pattern defining D(μ) with common FULL raw energy e. We will not use its PSD condition: the full dual bounds the larger fair-only class as well. Suppose for contradiction e>q+e0. Average row mass bound gives e≤μ=q+a<q+1. For every limiting type margin m_i the exact single-column cap f(m_i)≥e. Because f is strictly increasing and its floor-q branch is q+(m−q)², this forces

    m_i ≥ q+sqrt(e−q) > q+sqrt(e0).

Thus all actual fixed type margins are eventually in the covered range. For each type use coefficient c_i=c(m_i−q) from FullLow when its actual margin≤q+1, and fixed c_* from FullHigh otherwise. This coefficient is positive, continuous across q+1, and converges finite along each of the finitely many fixed limiting margin types (strictly away from lower sqrt(e0) boundary because e>target).

For EACH actual column, in EACH actual row-one table,

    Σ_col p(s) ≥ β(m_i−μ)+c_i(E_col,i−[q+e0]),

using exact FULL row/column entries; no pure rows assumed. Sum over all columns and compare with RowPrice summed over all full rows. Average over the actual table bank and divide by T:

    0 ≥ β(M/T−μ)
         + Σ_types (T_a/T) c_a (avg raw column energy of type a−[q+e0]).

The first tends zero, and the second tends

    (e−q−e0) Σ_a π_a c_a >0

by true fixed type-average fairness. Contradiction. Hence ALL legitimate finite-type dominated-fair energies satisfy e≤q+e0, without a bound on count/margins or type covariance beyond actual table feasibility. Taking their supremum gives D(μ)≤q+e0.

The uniform Euclidean actual pattern has exactly this energy and a legitimate type PSD cap (single equal-margin type after symmetry), so D(μ)≥E(μ)=q+e0. The exact geometric theorem `lim C=μ/D(μ)` then yields the stated closed form for the true original unrestricted geometric problem on every integer sequence. This uses the already proved two-way variational closure; the dual itself is a new upper on the invariant and does not rely on assuming an unknown physical pure-core reduction.

Finally a²−e0=a b A>0 for m≥2, so f(μ)>E(μ)=D(μ) at all these ratios. This gives genuine unrestricted uniform-optimal arithmetic phases beyond integer/reciprocal-column-saturation cases, directly refuting the earlier bold arithmetic-defect strictness conjecture. It identifies a nontrivial hidden uniform dual rigidity and leaves determination of the complete equality set, and global spectral purity at other fractions, as distinct questions.