# C5: exact one-site line motion and quantitative insertion counts

Scope: ordinary Euclidean three-dimensional ball traces, one moving site; the v5 fifteen-site stock is used only as a fixed concrete control. This does not replace the source's all-space insertion exclusion or settle unrestricted H(16,3). It gives quantitative complete-line counts rather than selected point samples.

## The one-site motion theorem

Let \(n-1\) fixed sites span \(\mathbb R^3\), and let a distinct additional site move on the full line \(p(t)=u+t v\), \(v\ne0\). For rational fixed coordinates and rational u,v, there is an exact finite catalogue decomposition of the real parameter line into open intervals with endpoints of algebraic degree at most two. The complete strict ball trace catalogue, and consequently the entire collection of safe five-sets, is constant on each open interval. One needs only the following potential event roots:
- the nonidentically-zero four-row affine determinants involving the moving site, linear polynomials in t;
- the nonidentically-zero five-row paraboloid determinants involving the moving site, polynomials of degree at most two.

In particular the number of distinct real events is at most
\[
 \binom{n-1}{3}+2\binom{n-1}{4}.
\]
This upper bound counts possible real roots, so multiple roots, coincident roots and identically zero polynomials need not saturate it. No general-position assumption is used.

Proof. By the complete affine circuit criterion (companion note), a target strict trace is forbidden exactly when it admits a signed affine circuit with positive support inside the target, negative support outside it, and nonnegative squared-norm residue. Since the original fixed stock has augmented affine rank four, the full set of circuits is obtained from the unique relations of every rank-four five-subset; signed cofactors of its four-row minors give that relation including zero coefficients. For a five-subset I, write \(w_j(t)=(-1)^j D_{I\setminus\{j\}}(t)\). Each determinant \(D\) involving the moving point is linear by multilinearity in the one moving row; the other determinants are constant. The residue is
\[
 R_I(t)=\sum_{j\in I} w_j(t)\|p_j(t)\|^2
       =\det(1,p_j(t),\|p_j(t)\|^2)_{j\in I},
\]
with rows in the same order. The coefficient \(w_j\) for the moving site omits that site's row and hence is constant. Its squared norm is quadratic in t; every other squared norm is constant and its multiplying coefficient at most linear. Therefore \(R_I\) has degree at most two. For subsets without the moving point all these data are independent of t. On every open interval between the stated distinct roots, all cofactor and residue signs (including identically zero polynomials) are constant. The complete circuit criterion then gives the identical catalogue of forbidden and feasible strict traces for every parameter in that open interval. The argument covers ranks below four in individual subsets: if all cofactors are identically zero on that interval they do not contribute a unique circuit.

At an event with distinct physical sites, any strict ball trace at that event persists for all nearby parameters, by continuity of the same ball's strict scores on finitely many sites. Hence its trace catalogue is contained in both neighboring open-interval catalogues. In particular every safe omission set of either neighbor is also safe at the event. The **minimum number of safe five-sets over the entire line** can therefore be computed using only the open intervals; event points cannot lower that minimum. If the moving site happens to coincide with a fixed site, that particular parameter is excluded from distinct-site statements; the open-interval counts are unaffected.

## Exact isolation and incremental replay

For each polynomial clear denominators and normalize primitive integer coefficients. Linear roots and rational quadratic roots are reduced rationals. For quadratics with positive nonsquare discriminant the two roots are recorded by primitive positive-leading-coefficient polynomial and choice of sign. Distinct irreducible quadratic polynomials cannot share an irrational root. Rational roots and equal irrational keys are deduplicated and their affected circuits pooled.

For \(\alpha=(-B\pm\sqrt{\Delta})/(2A)\) with \(A>0\), multiply \(\sqrt{\Delta}\) by a positive integer dyadic scale S and bound it between its integer floor square root and that floor plus one. This gives exact rational isolating bounds for each irrational root. Refine S until all distinct root intervals are strictly disjoint in their sorted order. Every finite interval then has an explicit rational interior witness between the adjacent bounds; choose sample points also in both unbounded tails. All cofactor signs and residue signs at these samples are computed with integer polynomial numerators, not approximate radical evaluations.

Maintain a count of forbidden circuits per triple mask. A triple is feasible iff its count is zero. For each five-set maintain the number of feasible triples contained in it; the five-set is safe iff this number is zero. After crossing one event only the circuits whose polynomial roots occur there can change their contribution. This gives a complete incremental exact census of safe-five counts, rather than recomputing geometry or solving a numerical linear program in each interval. For rank-deficient subsets and identically zero polynomials, signs zero are retained. In particular an identically zero residue forbids both signed circuit orientations.

## Quantitative exact lines for the v5 fifteen-site stock

Use the exact fixed stock in main's \`experiments/three_point_balls/lower.py\`, in its displayed integer coordinate units:
\[
\begin{split}
&(22,-7,-19),(-19,5,2),(-8,-26,31),(21,6,15),(15,-11,-16),\\
&(4,-16,5),(36,4,27),(2,7,4),(-9,10,1),(5,7,7),\\
&(-35,25,-16),(15,6,12),(7,-14,-4),(23,-9,-35),(8,-5,5).
\end{split}
\]
Every additional point below has the form \(t v\), with t ranging over the **entire real line**. There are at most 3185 event roots by the theorem. The exact counts are:

| v | Real events | Rational / irrational events | Minimum number of safe five-sets | Open intervals attaining minimum | Exact triple count at listed minimum witness |
|---|---:|---:|---:|---:|---:|
| (1,0,0) | 2891 | 457 / 2434 | 43 | 5 | 195 |
| (0,1,0) | 2718 | 454 / 2264 | 35 | 1 | 198 |
| (0,0,1) | 2758 | 454 / 2304 | 46 | 10 | 197 |
| (1,1,1) | 2804 | 440 / 2364 | 44 | 1 | 196 |
| (1,-1,0) | 2898 | 442 / 2456 | 41 | 1 | 202 |
| (3,-4,-2) | 2941 | 455 / 2486 | 46 | 41 | 198 |
| (13,-15,-8) | 2881 | 455 / 2426 | 45 | 26 | 197 |

These are minimum counts for the complete specified lines, including arbitrarily distant or near inserted points; they are not lower bounds for arbitrary insertion directions. For example along the y-axis the minimum 35 is attained at the rational parameter \(652277164109/3234070528\) (certificate gives its complete safe-five mask list). Every count in the table is much larger than the single guaranteed safe five from the source's all-space neighborhood exclusion, but there is no conclusion about whether such multiplicity extends off these seven lines.

## Replay

Run `node construct.js > regenerated.json` and `node audit.js certificate.json`. The constructor forms exact four-row oriented-volume polynomials, computes the circuit residue directly by cofactors, factors rational or irreducible quadratic roots, and uses dyadic isolations at 8 or 16 bits for these lines. It scans all intervals forward, maintaining forbidden triple counts and safe five-set counts. The auditor independently computes four-row polynomials from homogeneous determinant multilinearity, computes every moving five-row residue by determinant interpolation at 0,1,-1 and verifies it at 2, isolates the same roots with 32-bit dyadic intervals by exact binary integer square roots, and scans all intervals in reverse. It uses rational mediants instead of midpoints for interior samples. Both reproduce the full safe-five-count histograms (not just minima) and the auditor independently reconstructs the complete safe-five mask list and exact triple count of every listed minimum witness without incremental counts. All root and score arithmetic is exact.
