# A4: fixed hyperbolic-radius circles have an exact arithmetic gap spectrum

## Scope and new statements

Use the ordinary single-source strict progress model. The source is the origin of the hyperbolic plane and every non-source site is on ONE specified hyperbolic circle of intrinsic radius t>0 about the source. Candidate and target labels are the same finite stock, all distinct. An incidence has value 1 exactly if the candidate is strictly closer to the target than the origin is; self-incidence is 1. Let K and W denote the minimum unit-cost integral and fractional covers. Write

    cos α = cosh(t)/(cosh(t)+1),    r = π/α > 3.

Thus r is fixed by the physical circle radius; we do not rescale it in optimizing the stock. The following are proved:

1. Every finite stock has K=ceil(W). For W>1, there are coprime integers m,q with 1≤q<m, W=m/q, both primal and dual optimal supports of m labels each, and
       r(q−1) < m ≤ r(q+1).
   In particular the same exact price is realized on a substock of at most 2m physical labels. All finite gaps satisfy K/W < 1+1/r. A cover with K=1 has gap 1.
2. For a fixed integer r≥4, the circle-gap supremum equals 1+1/r and is NOT attained by a finite stock. The same formula at the formal Euclidean boundary r=3 recovers the known result.
3. For any fixed noninteger r>3, the supremum is in fact a MAXIMUM, achieved by a finite stock. There is an explicit finite angular feasibility characterization, below. For each fixed integer K≥2, K/(K−1) can be approached only if r=K−1. In that case the regular-polygon construction attains the limit (for permissible r).
4. **Exact noninteger infinite family.** Let r=k+1/j, where k≥3,j≥2 are integers. Define Q=(k+1)j, and q_* as the largest odd integer ≤Q. Then the global maximum on this fixed circle, with no restriction on the number of sites or on K, is
       G_circle(r) = (k+1)q_* / (kq_*+1).
   It is attained by m_*=kq_*+1 regularly spaced sites, with K=k+1 and W=m_*/q_*.

Examples: r=7/2 gives the exact maximum 28/22=14/11, r=10/3 gives 44/34=22/17, r=13/4 gives 60/46=30/23, and r=21/5 gives 125/101. The integer r=4 has unattained supremum 5/4, illustrating a strict difference between fixed radii. The parity correction q_* is genuinely geometric; the even-Q candidate is consistent with the coarse circular interval arithmetic but not with the shared physical sites.

Source comparison and novelty: main's chapters/15-geometry.tex, section “The exact gap on the unit circle”, and notes/07_2d_exact_gap_theorem.md already establish the Euclidean r=3 value 4/3 and its K=3 value 9/7 using cyclic intervals. Those old results are not new here. The new theorem fixes the true hyperbolic radius, gives the noninteger attainment and support-compression statements, and the explicit infinite arithmetic sequence with the even-parity geometric obstruction. This does NOT assert the unrestricted hyperbolic-plane integrality gap or a classification of arbitrary spherical stocks.

## 1. Exact physical comparison and circle normalization

In the hyperboloid model with Lorentz form diag(1,−1,−1), set c=cosh(t), s=sinh(t) and x_i=(c,s z_i) for distinct unit directions z_i∈S¹. Source is o=(1,0,0). Then

    cosh d_H(x_i,x_j) = c²−s² (z_i·z_j),
    cosh d_H(o,x_j)=c.

Since c>1, the strict comparison is z_i·z_j> (c²−c)/(c²−1)=c/(c+1)=cos α. This is exactly strict minor angular separation <α. Both closed directions are the same stock, so its incidence matrix is symmetric; each row and column is a cyclic interval of labels. Each arc has geometric angular length 2α, with open endpoints. Ties are nonincidences. Divide the angular coordinate by α, producing a cyclic coordinate of circumference 2r, and each open covering arc has half-length 1. For every r>3, cos(π/r)∈(1/2,1), so c=cos(π/r)/(1−cos(π/r)) specifies an actual unique t>0. Perturbing directions on the prescribed circle leaves radius fixed.

## 2. Exact positive cyclic basis lemma

Let A be a 0-1 matrix all of whose rows are cyclic intervals in a common column order. Consider a positive vector x on its support U, |U|=m, with m independent tight row constraints Ax=1 on this support. Restrict the rows to the cyclic order of U. They remain cyclic intervals. If m>1 no tight interval can contain all m columns: its strict subset would have smaller mass and all other tight intervals would have to coincide, violating independence.

All m nonempty proper tight intervals have distinct starts and distinct ends in the cyclic order, since if two had the same start or the same end one would properly contain the other (or be identical), again contradicting tightness or independence. Hence every start occurs exactly once and every end occurs exactly once. Extend indices periodically; write the interval starting at i as [i,e_i], with i≤e_i≤i+m−2 and e_{i+m}=e_i+m. The noncontainment of consecutive intervals implies e_{i+1}>e_i, including across the cyclic seam. The m successive positive integer increases total m, so all equal one. Therefore every interval has the same cardinality q, and the matrix is the cyclic q-consecutive matrix. Subtract consecutive equations to obtain x_i=x_{i+q}. If gcd(m,q)>1 the cyclic q-consecutive matrix is singular: a vector constant on the gcd classes with class values summing to zero lies in its kernel. Thus gcd(m,q)=1, all x_i=1/q, and total mass m/q. For m=1, q=1 and total mass 1.

For a fractional cover optimum, choose an optimal primal extreme point. Its nonzero support is positive, and there are m independent tight row restrictions: absent those, a nonzero supported null direction preserves all tights and, for sufficiently small movement of both signs, positivity and all slack inequalities, contradicting extremality. The same argument applies to an optimal dual extreme point (all columns of a shared circle are cyclic intervals, so the transpose has the same property). The primal feasible set is nonempty and cost-coercive on the nonnegative orthant; the dual is compact since every label has self-incidence 1. Both extrema exist. Thus the primal optimum is m/q in lowest terms and the dual optimum is p/q' in lowest terms. Equality of objectives implies p=m and q'=q. The union of their supports gives at most 2m real sites. On restriction to that union, both positive feasible weight vectors keep their cost (every relevant primal row and dual column was a row/column of the original). Therefore W is exactly preserved, without choosing arbitrary representatives of duplicate active rows.

## 3. Angular span and rounding

Suppose W>1. In cyclic order put the primal support coordinates at θ_i with θ_{i+m}=θ_i+2r, strictly increasing. From the m independent tight rows in §2 there is a physical cap selecting exactly the q consecutive support labels i,...,i+q−1 for every start i. It follows that

    θ_{i+q−1}−θ_i < 2,
    θ_{i+q}−θ_{i−1} ≥ 2.

Indeed the first and last included labels lie strictly inside the interval of length 2; the immediate excluded neighbors on either side bound the endpoints from outside. When q=m−1 those two excluded neighbors are periodic lifts of the same label, which is valid. Summing the m inequalities yields

    r(q−1) < m ≤ r(q+1).

The m=q=1 row/full-support case W=1 is handled separately.

To round the fractional cover, arrange its label weights as intervals of their lengths on a mass-circle of circumference W (zero-weight intervals may be ignored). Every original row is a cyclic interval of mass at least one. Place K0=ceil(W) uniformly spaced marks, with a common phase avoiding the finitely many weight endpoints. Their spacing W/K0≤1 guarantees every row contains a mark, also when equality occurs. Select the labels of the marks. At most K0 distinct sites cover all rows, while integrality and the LP bound imply K≥K0. Consequently K=ceil W, including the restricted substock of §2.

For q≥1, Kq−m≤q−1, and the strict span inequality yields

    K/W = 1+(Kq−m)/m ≤ 1+(q−1)/m < 1+1/r

when q>1. If q=1 the gap is exactly 1. In particular this is a uniform strict bound for every finite physical stock.

## 4. Resonance and finite noninteger extrema

For odd q=2h+1, the regular m-gon has exactly q consecutive incidences per row whenever

    r(q−1) < m ≤ r(q+1),   q<m.

This follows directly from the angle of the h-th and (h+1)-st neighbors: 2πh/m<α≤2π(h+1)/m. Uniform primal and dual weights 1/q give W=m/q. The rounding lemma gives K=ceil(W); explicitly, choosing centers in steps q covers successive q-blocks with the last block closing the circle.

If r≥3 is integral, take increasing odd q and m=rq+1. The resulting K=r+1 and K/W→(r+1)/r. Strictness of §3 proves the stated nonattainment. For a fixed K≥2, suppose a sequence has K/W→K/(K−1). Then W→K−1 from above. If q remained bounded, the reduced fractions m/q in that bounded neighborhood would be a finite set, impossible. Thus q→∞, and the span inequalities imply W→r. Necessarily r=K−1. Conversely when r=K−1, the preceding regular polygons give the limit.

For noninteger r>3, write k0=floor r and K0=k0+1. Choose any odd q0>1/(r−k0), take m0=ceil(r q0)−1 and W0=m0/q0. Then k0<W0<r, the regular stock is valid (the strict lower span holds since r>1), and it gives K0/W0>K0/r. Set

    H=max{r/(r−k0), r/(K0−r), r/(r−W0)}.

If any fractional optimum has reduced denominator q>H, the span bounds imply k0<W<K0 and W>W0. Hence its gap is strictly less than the regular comparison stock. Only finitely many pairs q≤floor(H), m≤floor(r(q+1)) can compete. The finite set of possible realized gap values above the baseline has a maximum and contains the baseline itself. This proves attainment without a genericity or compactness assertion about moving coordinates. §2 moreover bounds the number of physical labels needed by 2m for each potential pair.

For completeness this provides exact finite geometry feasibility, rather than only a rational candidate list. For each bounded m,q enumerate stock sizes M≤2m and cyclic ordering, and all possible circular interval incidence rows. The compatibility of a chosen table with actual normalized coordinates 0≤θ_1<...<θ_M<2r is finitely many linear strict or weak difference constraints: for i<l, incidence means θ_l−θ_i<1 OR θ_l−θ_i>2r−1; nonincidence means 1≤θ_l−θ_i≤2r−1. Enumerate the alternative on incidence rows and check exact linear feasibility, separating strict inequalities, for example by maximizing a common positive slack. Verify the realized finite matrix's exact LP price and integral ceil value. For rational r this is a finite exact rational procedure; no complexity claim or general graph search assertion is needed. If r is an arbitrary real this is a finite family of real feasibility inequalities in its exact value. This characterization does not pretend all numerical candidate pairs are geometrically feasible.

## 5. Exact noninteger family r=k+1/j

Fix k≥3 and j≥2. Let Q=(k+1)j and q_* be the largest odd integer ≤Q. The regular m_*=k q_*+1 stock satisfies both span inequalities, strictly at the lower side:
    m_*−r(q_*−1) = (Q−q_*+1)/j >0.
The upper side is immediate since k≥3. It realizes K=k+1 and W=k+1/q_* and hence the stated lower bound.

We upper bound every other stock. Write the price W=m/q with K=ceil(W), k'=K−1, and a=m−k'q. Then 1≤a≤q. Ignore W=1 and integer-price gaps. When K≥k+2, the universal rounding bound K/W<K/(K−1)≤(k+2)/(k+1). The regular comparison gap (k+1)/(k+1/q_*) is strictly larger: it suffices that q_*\ge Q−1>k+2, because (k+1)^2−k(k+2)=1. Indeed j≥2 and k≥3 give Q−1≥2k+1>k+2.

When K≤k+1, put s=k−k'≥0. By strict angular lower span,
    (sj+1)q ≤ j(k+a),
using integrality after multiplication by j. Consequently
    a/q ≥ a(sj+1)/(j(k+a)) ≥ (sj+1)/Q.
For s≥1, the resulting gap satisfies
    K/W ≤ (k−s+1)/(k−s+(sj+1)/Q)
          < (k+1)/(k+1/(Q−1)) ≤ (k+1)/(k+1/q_*).
The strict cross-product difference (left numerator times right denominator minus right numerator times left denominator) equals
    −s/Q + (k−s+1)/(Q(Q−1)) < 0.
For s=0, so K=k+1, if a≥2 then
    a/q ≥ 2/(j(k+2)) > 1/(Q−1)
(the last inequality is jk>2). If a=1, then q≤Q. If Q is odd, this proves W≥k+1/q_* immediately. If Q is even, the only arithmetic candidate better than the lower construction is a=1, q=Q, m=kQ+1. The next lemma rules out precisely that candidate even if every other angular LP condition holds.

### Even parity: a genuinely physical obstruction

Assume q=Q=2h is even and m=kq+1. Its reduced fraction implies m odd. Each primal support label itself is a target in the original stock. Since each positive weight equals 1/q, its strict unit-half-angle neighborhood must contain at least q=2h support labels, including itself. Define the start set

    S={i mod m : θ_{i+h}−θ_i<1}.

For every i, either i∈S or i−h∈S. Otherwise the h-th support label on either side is at distance at least 1 along that side, leaving at most 2h−1 support labels in the open unit-half-angle interval. This counting is valid even near the circular seam by periodic lifts; each side arc is of length one and the circle circumference is >6, so the two side arcs are disjoint. It follows that 2|S|≥m; since m is odd, |S|>m/2. Thus S and its translate by −h intersect. Choose i for which both i and i+h are in S. The q-step angular advance starting at i is strictly less than 2.

For every start the (q−1)-step advance is strictly less than 2 by §3. From i first advance q steps and then jk times advance q−1 steps, always along positive cyclic lifts. The arithmetic identity

    q+jk(q−1)=j(kq+1)=jm

shows the path goes exactly j times around the circle. The strict angular sum is therefore

    2rj < 2+2jk,

contradicting r=k+1/j. This uses only the actual shared-site target constraint and the exact strict span, not an assumption that the optimum support is regular. It also covers the case j odd and k+1 even. Thus q=Q is impossible when Q is even. All stocks have W≥k+1/q_* if K=k+1, completing the exact global fixed-radius theorem.

## 6. Independent replay

Run:
    node A4-fixed-hyperbolic-circle-replay.js A4-fixed-hyperbolic-circle-witnesses-{1,2,3}.json

The proof is analytic; code is a separate arithmetic/physical control. The supplied exact integer half-angle pairs define rational directions z=((p²−u²),2pu)/(p²+u²) on the unit circle; actual hyperboloid sites are (c,s z) with c=cos(π/r)/(1−cos(π/r)), s=sqrt(c²−1). Thus these are real points on the specified circle, not abstract circular intervals. For every chosen stock the regular table has a strictly positive angular margin; rational proposed directions have the same complete table, certified by exact BigInt comparisons. The checker obtains a 20-decimal rational π enclosure via the alternating Machin formula (pi=16 arctan(1/5)−4 arctan(1/239)), then bounds cos on the exact endpoint interval by decreasing alternating Taylor terms. All actual pair signs are certified strictly; no transcendental floating comparison is used. The three optional integer witness files avoids depending on floating proposals at replay time.

There are 930 arithmetic banks, k=3..32 and j=2..32, with 7,716,325 coprime candidate pairs under the finite denominator cutoff. Exactly 705 even-Q candidates exceed the stated formula and are the single analytically forbidden pair in each even case; 225 odd cases have none, and exactly 930 candidate pairs tie the true optimum. This verifies the arithmetic classification on the bank independently of the proof's cross-product simplification.

There are 30 actual fixed-radius stocks (k=3..8,j=2..6), 4,541 sites, 1,002,423 ordered Lorentz-equivalent strict comparisons (148,369 successes and 854,054 failures), uniform primal/dual witnesses and explicit integer covers. The proof concerns all k,j and all finite distinct physical site sets, not merely those exact banks. The global noninteger result outside this special family is finite attainment/feasibility, not a simpler numerical formula. The full-plane and three-dimensional A4 problems are separate.
