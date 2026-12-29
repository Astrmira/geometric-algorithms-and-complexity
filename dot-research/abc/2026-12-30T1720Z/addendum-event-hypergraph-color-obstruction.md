# Strict quadratic kinetic event hypergraphs can require three colors and have independence below one half

This gives a new obstruction to replacing the event-triple deletion step of the true 3+1 geometric architecture by a universal weak two-coloring or a half-label guarantee. The examples are actual strict simple lower-hull events in a common rational coefficient bank; their target transfers are independently certified as actual rational four-dimensional inscribed-polytope facets. This does not assert a small independence ratio for the *full* physical facet hypergraph: each transferred facet also needs its target singleton.

For \(k\) distinct increasing abscissas \(b_i=i\) let \(H_i(v)=b_i^2v^2+\beta_i v+\gamma_i\). Define the event hypergraph on the k source labels to contain the three-set of every strict simple lower triple at some real time. Only the specified source labels (not the target singleton) form each event edge.

## 1. Exact seven-label and eleven-label obstructions

The first integer bank has k=7,
\[
\beta=(375,421,-722,103,191,-274,-423),\quad
\gamma=(-29,374,21,-11,356,-180,-230).
\]
Its complete strict simple event triple list, with zero-based labels, is
\[
012,\ 014,\ 026,\ 034,\ 035,\ 056,\ 123,\ 134,\ 234,\ 245,\ 256,\ 346,\ 356,\ 456.
\]
Each has one simple strict event, all 14 times distinct. Its only independent four-sets are 0136 and 1246. This follows from testing the displayed list against all \(\binom74=35\) four-sets. Hence no five-set is independent (each has five distinct four-subsets). Both four-set complements, 245 and 035 respectively, are event triples. Thus no weak two-coloring exists: any such partition would have one class of size at least four, and that independent four-set would have a nonindependent complement. A weak three-coloring, in label order, is (0,0,1,0,1,2,0), so the weak chromatic number is exactly three. Each maximal-size independent set contains the rightmost label 6, a potentially useful further rigidity.

A stronger integer bank has k=11,
\[
\begin{split}
\beta&=(-103,1198,45,660,-60,-250,-109,928,-198,-346,443),\\
\gamma&=(44,687,-65,60,-202,801,-307,556,-204,-26,-540).
\end{split}
\]
Its complete 32-event triple inventory is given in the exact result file. Every six-set contains one such triple (all \(\binom{11}{6}=462\) choices), whereas e.g. \{1,2,4,6,7\} is independent. Its independence number is thus exactly five, **strictly below k/2**, and exact weak chromatic number three. One three-coloring is (0,0,1,1,0,1,1,0,0,2,2). There are 39 maximum independent five-sets in the full inventory, recorded explicitly. The seven-label 14-set has a minimum non-two-colorable subinventory of ten edges; the eleven-label 32-set contains the deletion-minimal 13-edge obstruction recorded in its result file (no claim that 13 is minimum in the latter).

The replay is rigorous and finite: for any triple (a,b,c), divide its interpolation residual by \((b-a)(b-c)\) to obtain \(P(t)=t^2+B t+C\) with exact rational coefficients. Enumerate both real roots \((-B\pm\sqrt{B^2-4C})/2\) when the discriminant is positive. At each root reduce every outsider's original quadratic chord residual modulo P to a linear function \(r t+z\). Its sign is that of
\[
z-rB/2\ \pm (r/2)\sqrt{B^2-4C},
\]
checked exactly by rational comparison and squaring only when the summands have opposite signs. All strict outsider signs are directly evaluated, so non-event triples are excluded as well as true ones certified. There are no zero outsider residuals at tested real simple triple roots in either bank. Among the strict events all isolating brackets are pairwise disjoint, verified at 320 bits. We check 256 and 2,480 outsider signs, respectively, and all 128 and 2,048 labeled binary colorings/independent candidate subsets. No approximate hull test is used.

## 2. Actual physical simultaneous event realization

Use the exact local sphere-power slope-transfer construction in proof.md and addendum-max-simple-events.md. Replace the time argument by \(2048(v-2)\) and divide all heights by \(2048^2\); this keeps the leading coefficient \(b_i^2\), gives rational coefficients, and puts every event macro v_j strictly above the common source macro u=1. For each specified strict root choose its target macro and local triple of labels 1,2,3 with target height \((z-2)^2+s_*z\) at u, where \(s_*=-s_uR_u/R_v\) is the exact transfer threshold. The target's singleton 2 is the unique transferred minimizer. For fixed finite source bank take common sufficiently small δ, \(\lambda=\delta^4\), with the two guards at each macro displaced by ±δ. The proven real analytic transfer rule makes every event a genuine strict four-contact circumsphere, hence actual tetrahedral facet after inverse stereographic mapping. All prescribed facets remain under sufficiently close rational approximation after fixing that common scale.

The independent physical replay explicitly uses rational midpoint approximations of all algebraic event times with disjoint 484-bit brackets and δ=2^{-24}, \(\lambda=2^{-96}\). It solves each rational target height bank and uses integer affine cofactors on the actual rational lifted site stock, verifying all predicted supports against every site (guards, other targets, all source labels). The seven-label bank has 79 total actual sites, all 14 strict 3+1 facets and 1,106 exact support comparisons; the eleven-label bank has 173 total sites, all 32 strict 3+1 facets and 5,536 comparisons. Thus the event obstruction really occurs among source triples of simultaneous physical facets, not merely an abstract candidate event inventory. The rational approximants are only claimed at the tested fixed scale: their exact collinearity event equations need not persist in a limit with the approximants fixed.

## 3. An infinite replicated family with alpha at most 5/11 of its source labels

The following general replication lemma provides unbounded-size counterexamples to even the half-label source independence guarantee. Fix any finite rational quadratic bank \(H_x(v)\) with x in [0,L_0], and finitely many supported strict simple event triples at distinct times. Choose sufficiently small distinct rational time shifts \(\eta_j\) for j=0,...,m−1, so that all shifted event times remain distinct. Put disjoint local abscissa copies at \(b=X_j+x\), where \(X_j=M j\) and \(M>2L_0\). Define
\[
G_{j,x}(v)=b^2v^2+(\beta_x-2x^2\eta_j)v+
\gamma_x-\beta_x\eta_j+x^2\eta_j^2
+K(X_j^2+2X_jx).
\]
Equivalently
\[
G_{j,x}(v)=H_x(v-\eta_j)+(v^2+K)(X_j^2+2X_jx).
\]
It is of the same canonical form, with rational coefficients.

Within copy j the extra term \((v^2+K)(X_j^2+2X_jx)\) is affine in x. Thus its local triple residuals are *exactly* the originals shifted by \(\eta_j\), with the same strict supporting signs and nonzero derivatives. To verify support against every other copy l, let \(\ell_v(x)=a_v+s_v x\) be the original local supporting line at the shifted local time in j. The global residual at the label \(X_l+x\), with D=\(X_l-X_j\), is exactly
\[
H_x(v-\eta_l)-\ell_v(x)+(v^2+K)(D^2+2Dx)-s_v D.
\]
All specified times and shifts lie in a fixed compact interval independently of m; the finitely many original bank event line slopes and their values on [0,L_0] are bounded. Therefore the first term has a fixed finite lower bound −C, and \(|s_v|\le C'\). Since \(D^2+2Dx\ge |D|(|D|-2L_0)\) and |D|≥M, a sufficiently large rational K independent of m makes the entire residual strictly positive for every l≠j. Local support lines thus remain actual strict global lower supports at every copied root; new cross-block events are possible but irrelevant. By a shift-and-rescaling of the kinetic time one may make the source and distinct target macro coordinates positive and apply the previous 3+1 transfer result simultaneously to all finitely many designated events of each m.

Apply this lemma to the eleven-label bank. With k=11m source labels, every independent set of its full simple event hypergraph restricts to at most five labels in each of the m copies. Therefore \(\alpha\le5m=(5/11)k\) for arbitrarily large k (and a bounded remainder may be added for general k). Weak chromatic number is at least three. Neither property needs a gigantic enumeration or an asymptotic assumption about unknown event times.

Literal rational replication controls use M=32, K=10^8, and \(\eta_j=2^{-20}j/(m+1)\), with m=2,3,4,6. All base event brackets have gaps above \(2^{-20}\). For every one of the 480 copied strict events the exact quadratic field signs verify all outsider labels of the entire replicated bank, including all other copies, and the shifted brackets are all disjoint; 165 source labels total and 21,440 support signs. There is no claim that these copied events exhaust the new full event inventory.

**Scope and remaining question.** The result rules out universally eliminating outgoing 3+1 source triples by a weak two-coloring or by retaining at least half the labels. It does not disprove a universal smaller constant color-class bound, does not prove a sublinear independence upper for strict event hypergraphs, and does not yield this ratio for the true four-dimensional polytope containing dedicated target singletons. It gives a new physical obstruction to those particular simplifications of the reciprocal event model.
