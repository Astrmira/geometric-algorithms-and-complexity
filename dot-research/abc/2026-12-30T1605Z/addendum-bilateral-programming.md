# Addendum: arbitrary simultaneous bilateral flat-triple singleton maps at one macro pair

The simple-event transfer theorem of proof.md extends to multiple disjoint-interior flat three-label blocks at either or both endpoint macros. Their transferred target singletons can be prescribed independently and arbitrarily among the other macro's strict lower-hull vertices (not a collinear middle vertex). This gives a programmable true geometric local gadget at one pair, but not simultaneous arbitrary kinetic behavior at many different macro pairs.

## 1. Bilateral complete support rule

Keep the positive distinct rational macro parameters, local heights, scaled sites, and two guards per macro as in proof.md. At the indicated macro pair u,v, suppose each local lower hull consists of ordinary strict edges and any finite number of flat three-label blocks with disjoint open index intervals. Neighboring such blocks may share an endpoint; their supporting-line slopes are strictly distinct. Assume each flat event has nonzero derivative in the other macro parameter, and every transferred slope \(s_*=-s_{\rm event}R_{\rm own}/R_{\rm other}\) avoids every lower-hull edge slope (including flat-block slopes) of the other macro. In particular each transferred singleton is uniquely defined as a strict local hull vertex.

There is no ambiguity in the complete guarded cross-macro facet inventory for small positive rational delta:

* Each source flat triple contributes exactly its one 3+1 facet with the transferred singleton at the other macro, in either directed orientation.
* Consider every pair in each macro supported by a local lower-hull line; these are the ordinary strict edges and the three endpoint pairs of each flat triple. An ordinary edge imposes no extra condition. For a pair in a flat triple at u, given other endpoint pair slope \(s_v\), keep the long pair if \(R_v(s_v-s_*)>0\) and the two short pair alternatives if \(R_v(s_v-s_*)<0\). Impose the same rule independently with source and target exchanged if the other pair lies in a v flat triple. A 2+2 facet is present exactly when both rules (when applicable) allow its pairing.

The proof already in proof.md applies independently to each event: the 3+1 contact matrix uses just its own triple and a singleton, with the other labels tested by strict residuals. Its target singleton may belong to a hull having additional flat edges, since uniqueness of the minimizer is guaranteed precisely by avoiding all lower support slopes. In the 2+2 case the correction \(L=(s_u\partial_u Q+s_v\partial_v Q)/\kappa\) is valid for any chosen pair on either local support, and the residual sign determines the chosen alternative separately at each side. There is no first-order interaction invalidating these simultaneous tests. For completeness, any guard-free facet using these two macros has, in the macroscopic limit, double-root support at both. Each contacted local pair lies on one true local supporting line, so at most three contacts per macro are possible. If a facet has at least three labels at one macro and two at the other, it contains a four-contact subset whose extra triple-label residual sign is nonzero under the transfer-slope avoidance assumption; contradiction. Thus only the 3+1, 1+3, and 2+2 patterns occur; all tests above are necessary and sufficient. Guards exclude three or more macros as in proof.md. All predicted supports are strict tetrahedral contacts.

## 2. Arbitrarily program all transfers at one pair

Here is a direct rational design, covering both macros simultaneously. Use integer local abscissas in order. Specify any collection of consecutive triple blocks \((b-1,b,b+1)\) at either macro, with non-overlapping interiors and possibly shared endpoints. Choose the target-value heights \(G_i\) in each bank as a convex piecewise-linear function on the index grid: two adjacent discrete slopes are equal exactly in each designated flat block, and elsewhere slopes strictly increase. Choose all slopes nonzero, for example all positive. This determines the local lower-hull strict vertices, i.e. all labels except each flat-middle label.

Specify arbitrarily for each flat triple in either bank a target strict hull vertex d of the other bank, with different triples allowed to transfer to the same d. For its event slope \(s\ne0\), pick a rational \(s_*\) in the open normal-slope interval of d, avoiding the forbidden value \(-s\). This interval is nonempty for any strict lower vertex; for an endpoint it is a half-line. Its open interior avoids all other lower-edge slopes. Thus the transfer gives the required unique minimizer d. Write \(t=-s_*/s\ne1\).

At the source u, put \(D_u=2u+4v\), \(D_v=4u+2v\). The residual of b² on a consecutive triple is minus one. Choose the secant residual of \(B_1\) on this triple to be
\[
X=\frac{t D_v-D_u}{3(1-t)}.
\]
The event residual equation forces the secant residual of \(B_2\) to be \((1+pX)/q\). Direct differentiation of the local h residual with the B data fixed gives
\[
R_u=-(3X+D_u)/D,\qquad
R_v=-(3X+D_v)/D.
\]
Since u≠v, \(D_u\ne D_v\); hence \(R_v\ne0\) and \(R_u/R_v=t\).

These B residual choices are independent across all flat blocks in the same bank: first choose arbitrary rational \(B_1\) at every label that is not a designated middle, then set \(B_1(b)\) equal to the mean of the values at the two consecutive endpoints plus its prescribed X. Because the interiors of the blocks are disjoint and no middle can be another block's endpoint, no equation conflicts. Define
\[
B_2(i)=(G_i-i^2+pB_1(i))/q
\]
for every label. This realizes all desired event heights and residual equations simultaneously. At the other end apply exactly this construction with u,v exchanged and with its independently prescribed target mappings. Since the desired \(G_i\) banks were fixed before choosing any derivatives, the strict support-slope intervals of their target vertices do not change. This achieves all mutual transfers and all required nonzero derivatives. The no-threshold-equality assumptions of section 1 are automatic.

Thus all prescribed transfers have actual strict sphere facets at small rational lambda with guards. The 2+2 pair inventory is then forced by the bilateral slope conditions, not an arbitrary additional set of choices. The construction permits a linear number of simultaneous flat triples per endpoint, and independent many-to-one or one-to-one singleton mappings, at one actual macro pair.

## 3. Exact physical control

The replay creates 18 rational three-macro guarded banks, with 7–9 labels in each of the two tested macros, 2–3 flat triples per side, varying adjacent-endpoint sharing, and arbitrary prescribed strict target labels in both directions. It constructs every B coefficient rationally using the residual formula above and literally verifies its event residual and transfer slope. For every possible source/target supported edge pairing it computes the bilateral threshold rule.

At common small rational delta it constructs all actual scaled lifted points and guards and tests **every main four-set using both specified macros** by exact integer affine cofactors against every vertex, not just the predicted supports. All 18 inventories match completely, with 96 prescribed genuine 3+1/1+3 contacts and 589 genuine 2+2 facets, for 685 total actual two-macro facets and 801,612 literal support comparisons. All first-order threshold and singleton checks pass.

This result is local programmability at one macro pair; the same local coefficients determine the quadratic bank at every other macro time. It does not imply that independent arbitrary incidence maps at many pairs are simultaneously realizable. The independence lower bound for disjoint flat-triple intervals in proof.md remains applicable to the abstract ordered extension with these bilateral simple events.
