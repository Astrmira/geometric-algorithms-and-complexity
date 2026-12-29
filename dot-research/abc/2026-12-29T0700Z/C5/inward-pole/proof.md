# C5: the ten-site cospherical test is unstable, and its inward-pole law

Scope: ordinary finite Euclidean ball traces. Neither result changes the unrestricted \(H(16,3)\) interval. The first distinguishes the v5 ten-site sphere/plane test from its genuinely perturbation-stable eleven-site cubic theorem.

## 1. Exact instability at ten distinct angular sites

Let
\[
P=((-6,3),(-1,-2),(-1,-4),(-2,-6),(3,1),(-1,4),(-5,-5),(-3,-3),(0,-6)).
\]
This is the v5 nine-site planar obstruction. Let \(s(x,y)=(2x,2y,x^2+y^2-1)/(x^2+y^2+1)\), \(U=s(P)\) on the unit sphere, \(N=(0,0,1)\). For real \(0\le\delta\le1/124067\), put \(q_\delta=(1-\delta)N,\ S_\delta=U\cup\{q_\delta\}\).

**Theorem.** \(\tau_3(S_0)=5\), but \(\tau_3(S_\delta)=6\) for **every** \(0<\delta\le1/124067\). The points approach ten distinct original sites, and only the last point moves. The claim needs neither an uncontrolled floating-point limit nor a degenerating physical cluster.

For a disk score \(D(x,y)=ax+by+c-d(x^2+y^2)\), \(d>0\), let \(L(X,Y,Z)=aX+bY-(c+d)Z+c-d\). On the sphere, \(L(s(x,y))=(1-Z)D(x,y)\), and \(L(N)=-2d<0\). A score
\[
F_\alpha(X)=1-\|X\|^2+\alpha L(X)
\]
for \(\alpha>0\) is a Euclidean ball score. Its center is \(\alpha(a,b,-c-d)/2\), squared radius \(1+\alpha(c-d)+\alpha^2(a^2+b^2+(c+d)^2)/4\). In every use a point has strictly positive score, implying a positive squared radius.

The certificate gives eighteen strict bounded-disk pairs, collectively covering all 126 old four-sets; twenty-five strict bounded-disk triples cover all 126 old five-sets. All coefficients are integers, \(d\ge1\), and \(M=124067>1+|c+d|\) for every certified tuple.

For a certified triple take \(\alpha=1\). At \(q_\delta\), \(F_1(q_\delta)=\delta(2-\delta)-2d+(c+d)\delta<0\) throughout the interval (also at zero). Thus each old five-set contains a strict three-site ball avoiding the tenth point.
For a certified pair and positive \(\delta\), choose \(\alpha=\delta/[4(d+|c+d|+1)]\). The score at the new point satisfies
\[
F_\alpha(q_\delta)\ge\delta(2-\delta)-\alpha(2d+|c+d|)>\delta/2>0.
\]
Old signs are exactly those of the chosen disk. Every five-set containing the new point and four old points now contains an exact triple consisting of the new point and one of the certified pairs. Thus no five-set is safe; \(\tau_3(S_\delta)\ge6\).

To certify the matching safe four, use the old indices \(F=\{0,1,3,4\}\). Each triple in \(F\) has an explicit signed affine relation through the spherical directions, positive coefficients only on its triangle and negative coefficients only outside that triangle, not necessarily outside \(F\). A relation has the form \(\sum_i w_i(2x_i,2y_i,x_i^2+y_i^2-1,x_i^2+y_i^2+1)=0\); actual affine weights are \(w_i(x_i^2+y_i^2+1)\). Both signs occur, forbidding any affine score strictly positive on that triangle and negative on its complement. Every Euclidean ball restricts to an affine score on \(U\). Hence none of these triangles is an exact triple of \(U\), and consequently none is an exact triple of \(S_\delta\). Shrinking and tie-breaking a missed ball to three points shows that \(F\) is safe. This also excludes missed traces larger than three.
For \(\delta=0\), every six-set contains at least five old sites and a certified old triple avoiding \(N\). Thus \(\tau_3(S_0)\ge5\); the repository's ten-sphere local theorem gives the opposite bound. This proves the exact jump 5→6, not 5→7.

The strict disk certificates and the signed Radon certificates all have open stability in the planar input coordinates: the former by continuity; the latter by continuity of the cofactors for the specified five homogeneous vectors (all nonzero in each listed relation, with independent four-subsets). Consequently the same instability occurs in an open set of nine-direction inputs and in affine-general-position ten-direction spherical inputs. A small generic perturbation to the nine planar inverse-stereographic coordinates avoids all finitely many four-point affine determinants on the sphere, including those involving \(N\). The universal upper bound on \(\delta\) can be decreased as necessary after such a perturbation.

## 2. General inward-pole exact trace law

Let \(U\) be a finite set of \(m\ge4\) distinct points on the unit sphere, with \(N\notin U\), and suppose all four-point affine determinants of \(U\cup\{N\}\) are nonzero. Take \(N\) as north pole by rotating, and let \(P=s^{-1}(U)\). Denote by \(D\) the bounded Euclidean disk traces on \(P\), by \(C\) the unrestricted affine cap traces on \(U\) (including empty and full), and by \(\alpha_r(\mathcal H)\) the maximum cardinality of a subset containing no trace of size at least \(r\), equivalently every exact \(r\)-trace in this setting.

**General theorem.** For sufficiently small positive \(\delta\), the trace catalogue of \(S_\delta\) is exactly:
* old-only traces \(T\subset U\) with \(T\in D\);
* traces \(T\cup\{q_\delta\}\) with \(T\in C\).

For \(r\ge2\) it follows that
\[
 (m+1)-\tau_r(S_\delta)=\max\{\alpha_r(D),1+\alpha_{r-1}(C)\}.
\]
This finite first-order insertion law has no asserted uniform quantitative radius without configuration margins.

Proof. For an old-only trace at positive \(\delta\), write the ball score as \(1-\|X\|^2+L(X)\), where \(L\) is affine. Since \(q_\delta\) is strictly inside the reference sphere, exclusion implies \(L(q_\delta)<0\). On the old points the signs of \(L\) are exactly the ball signs. Thus an affine hyperplane separates the old target strictly from the old complement and the perturbed pole. The full affine trace catalogue of \(U\cup\{q_\delta\}\) for small perturbations is identical to the catalogue on \(U\cup\{N\}\). To see this without presuming a classification theorem: a forbidden strict separation admits a convex-hull intersection and a nonzero signed affine dependence between the two classes. A minimal support can be chosen with at most five indices, by a basic feasible solution of the normalized convex-hull intersection equations (three coordinate equations and two coefficient sums). All four-point determinants nonzero imply no support below five. Its signed cofactors are nonzero and retain their signs under small perturbations. Every allowed strict separation retains a fixed strict witness by continuity. There are finitely many subsets and relevant cofactors. Therefore the cap for the old target can be chosen to avoid \(N\); inverse stereographic projection identifies such strict caps with finite planar disks. Conversely every disk trace has a strict affine witness with \(L(N)<0\); the score \(1-\|X\|^2+L(X)\) excludes \(q_\delta\) for sufficiently small \(\delta\). Take the minimum positive radius over the finite catalogue. For a trace containing \(q_\delta\), restriction to the old sphere must be a cap trace. Conversely use a ball score \(1-\|X\|^2+\alpha L(X)\), with strict witnessing affine \(L\) and sufficiently small positive \(\alpha\), to include the inward pole simultaneously; this works for every positive \(\delta<1\). For a safe omission set not containing the pole, the only relevant traces are those of \(D\). If it contains the pole, its old portion must avoid all cap traces of size at least \(r-1\); this also excludes old-only traces of size at least \(r\). The maximum is exactly the displayed formula.

The affine-general-position hypothesis is used only to prevent new affine traces under the perturbation. No universal catalogue equality is claimed in degenerate cases. The explicit ten-point instability in section 1 does not require that hypothesis.

## Replay
Run the JavaScript generator construct.js and save its stdout as regenerated.json. Run audit.js with certificate.json (or the regenerated file) as command-line argument. The generator builds bounded-disk witnesses by triple contacts and strict perturbations. The audit checks certified scores on the homogeneous spherical coordinates, the bound \(M\), all omitted-set coverage, signed affine relations, and actual rational ball power signs at four very different inward distances (including denominator \(M\cdot10^{100}\)). The audit never relies on completeness of the witness generator; lower coverage uses only explicit witnesses and upper uses four independent Radon certificates. Universal positive-delta validity is analytic, not extrapolation from those probes. Counts: 43 disk certificates, 387 strict lifted signs, 126+126 four/five coverage checks, all 252 ten-point five-sets, 1720 actual rational power signs, 16 zero affine-coordinate checks.

The only externally inherited theorem used is the v5 ten-site cospherical bound, needed for the unperturbed value 5; all positive-delta bounds and general trace law are independent here.