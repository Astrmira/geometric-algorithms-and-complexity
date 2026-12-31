# Affine stationary rates force a forest, and arbitrary actual middle switches exclude a four-cycle

## 1. Exact model and statements

Let \(p_i(x)=A_i x^3+B_i x^2+C_i x+D_i\) be \(N\) real cubics or lower-degree polynomials. An ordinary strict lower-envelope switch \(H\to R\) at time \(t\) means \(p_R(t)=p_H(t)<p_k(t)\) for every other label \(k\), with \((p_R-p_H)'(t)<0\). A middle switch is such a switch with \(A_R>A_H\): its cubic difference necessarily has three distinct real roots and the switch is the middle one. Introduce separate source and sink copies of every label, and draw the edge \(H_{\rm source}R_{\rm sink}\) for every selected actual middle switch.

There are four conclusions.

1. For arbitrary real cubics, the middle-switch split bipartite graph contains no \(K_{2,2}\). This requires *no stationarity* and no offsets. It does not rule out length-six cycles; a true stationary six-cycle is included in the controls.
2. For scalar rates \(R_i\) satisfying \(R_i=\lambda A_i+c\) with fixed \(\lambda>0\), the split graph of all actual ordinary stationary switches (where \(p_R'+R_R=p_H'+R_H\)) is a forest. In particular it has at most \(2N-3\) edges when nonempty and \(N\ge2\). For \(\lambda<0\), there are at most \(2N-2\) actual ordinary stationary switches, all outer; for \(\lambda=0\) there are none.
3. For the genuine two-bank retained-donor common-forward-shift subclass of equally wide ordinary marks, if the actual offsets are affine in the leading coefficient, \(\delta_i=\kappa A_i+c\), then \(M\le N-2\) when \(\kappa/h-h^2/2>0\), and \(M\le N-1\) when that expression is negative. The zero case has no ordinary mark. Here the entire selected family uses one common positive displacement \(h\), the two endpoint donors of each mark are retained across both banks, and the combined marked spans are disjoint. No assertion is made about arbitrary shifts/donor changes. Explicit true physical banks have two marks on five labels (one repeated owner), and three on six labels. The latter can be concatenated to obtain \((3/5-o(1))N\) marks in this affine-offset, common-shift subclass.
4. For arbitrary scalar rates, define each actual stationary middle edge's positive secant slope \(s_e=(R_R-R_H)/(A_R-A_H)\). If all selected slopes lie in \([S,DS]\), \(S>0,D\ge1\), then the number of these edges is \(O(N[1+\ln D])\) with an explicit degree-charge bound \(2N(2+\frac12\log_2 D)\). In fact each repeatedly charged slot has superincreasing square-root slopes in the appropriate chronological direction. This scale dependence has genuine geometric examples for a single heavily charged slot, though not a superlinear global example.

The forest and fourth conclusion use stationarity; the four-cycle obstruction does not. The unrestricted equal-width question remains open.

## 2. The pure middle-root time-order obstruction

For a middle switch with time \(t\) write the normalized cubic difference as
\[
 q(x)=\frac{p_R(x)-p_H(x)}{A_R-A_H}
       = (x-t)(x-t+u)(x-t-v), \qquad u,v>0.
\]
It has signs negative, positive, negative, positive on the four consecutive root intervals, with left and right roots \(t-u,t+v\).

At another actual switch of the same source \(H\) to a different sink, \(p_R-p_H>0\) there by the strict outsider condition. At another actual switch of a different source to the same sink \(R\), \(p_R-p_H<0\) there. Thus an earlier same-source time lies strictly between the left root and \(t\), while a later same-source time lies strictly after the right root. An earlier same-sink time lies strictly before the left root, while a later same-sink time lies strictly between \(t\) and the right root.

If both a same-source neighbor time and a same-sink neighbor time precede \(t\), their order must be sink before source. If both follow \(t\), their order must again be sink before source, by the same root signs.

Suppose there were four distinct edges \(H_i\to R_j\), \(i,j\in\{1,2\}\), with distinct sources and distinct sinks. Their times \(t_{ij}\) are pairwise distinct (ordinary strictly two-label switches). Relabel the rows and columns so that \(t_{11}\) is earliest. Its later sink neighbor \(t_{21}\) must precede its later source neighbor \(t_{12}\). The latest time is not \(t_{21}\), by this inequality. If latest were \(t_{12}\), its earlier sink neighbor \(t_{22}\) would have to precede its earlier source neighbor \(t_{11}\), contradicting earliest. If latest were \(t_{22}\), its earlier sink neighbor \(t_{12}\) would have to precede its earlier source neighbor \(t_{21}\), contradicting the first inequality. These are all possible latest times. Thus the four-cycle is impossible, even without rates. Source and sink copies prevent any ambiguity when a physical label plays the two roles at different switches. A pair of distinct polynomials has at most one downward middle crossing with increasing leading coefficient, so no repeated split edge occurs.

For later use the same source-sink root arguments give, for increasing switch times \(t_1<t_2\) of two distinct edges,
\[
\begin{array}{ll}
v_1<t_2-t_1<u_2 &\text{if their source agrees},\\
u_2<t_2-t_1<v_1 &\text{if their sink agrees}.
\end{array}                                                    \tag{1}
\]
All inequalities are strict, because the competing endpoint is an actual strict outsider at the other event.

## 3. Fixed affine rates: all alternating cycles impossible

Stationarity and the signed derivative give
\[
 R_R-R_H=-(p_R-p_H)'(t)>0.
\]
If \(R_i=\lambda A_i+c\), the sign of \(\lambda\) determines the sign of \(A_R-A_H\). In the positive case every ordinary stationary switch is a middle switch, and the above normalized derivative is \(-u_ev_e\), so
\[
                           u_e v_e=\lambda.                    \tag{2}
\]
By (1), for two edges with common source, \(v_1v_2<\lambda\); for two edges with common sink, \(v_1v_2>\lambda\). These statements no longer depend on which edge came first.

If there is any simple bipartite cycle of length \(2k\), multiply the \(k\) source-vertex inequalities along the cycle. Every cycle edge occurs once, giving \(\prod_e v_e<\lambda^k\). Multiply the \(k\) sink-vertex inequalities: the same product is \(>\lambda^k\). Contradiction. Thus every component is a tree (or isolated vertex), regardless of the parameter magnitude or time separation. With \(N\ge2\), a minimum-leading label cannot have an incoming middle edge and a maximum-leading label cannot have an outgoing middle edge. Thus at most \(2N-2\) vertices of the split graph are non-isolated, and any nonempty forest has at most \(2N-3\) edges.

In the negative case every ordinary stationary switch has \(A_R<A_H\). A simple downward crossing of a negative-leading cubic is an outer crossing: either its comparison is nonnegative at every earlier time, or it is nonpositive at every later time. This follows from the real root sign possibilities, also when one of the other real roots is double or the other two roots are nonreal. In the first case the successor cannot have had an earlier strict win, so charge its first strict run; in the second case the predecessor cannot have any later strict win, so charge its last strict run. Each such slot is charged at most once. If switches exist, the earliest strict winning label has no first-in charge, and the latest strict winning label has no last-out charge. Hence at most \(2N-2\) charges. If \(\lambda=0\), stationarity would give zero derivative difference, contradicting ordinary simplicity. Equal leading pairs cannot be stationary ordinary switches in any of these affine-rate cases.

## 4. Physical equal-width common-shift consequence and explicit examples

Write the actual old scores as \(f_i(x)\) and new scores as \(f_i(x)+\delta_i\), with the same cubic leading coefficient \(A_i\). For a retained switch at old time \(a\) and new time \(a+h\), its midpoint \(t=a+h/2\) is an actual simple ordinary switch of the midpoint bank
\[
 p_i(x)=\tfrac12(f_i(x-h/2)+f_i(x+h/2)+\delta_i).
\]
Indeed, at \(t\) the old and new strict outsider inequalities average to strict outsiders and their two signed derivative jumps average to the correct nonzero derivative sign. Both endpoint ties subtract to give
\[
       p'_R(t)+R_R=p'_H(t)+R_H,\qquad
       R_i=\delta_i/h-\tfrac12 h^2 A_i .
\]
This follows from the exact cubic finite-difference identity. Hence affine offsets yield the fixed affine rate coefficient \(\lambda=\kappa/h-h^2/2\). Each genuine marked pair supplies two distinct retained midpoint switches, at the ends of its midpoint run. The aligned midpoint endpoints are distinct across marks because the actual combined marked spans are disjoint. So \(2M\le2N-3\) in the positive case and \(2M\le2N-2\) in the negative case, giving the claimed integer bounds.

Conversely, given a stationary midpoint bank \(p_i\) with rates \(R_i=\lambda A_i+c\), use
\[
 f_i(x)=p_i(x)-\tfrac12h(p_i'(x)+R_i),\qquad
 \delta_i=hR_i+\tfrac12h^3 A_i .
\]
Then \(f_i(x+h)+\delta_i=p_i(x)+\tfrac12h(p_i'(x)+R_i)\) identically. At each designated stationary switch both comparison polynomials vanish; with sufficiently small \(h>0\) the neighboring signed derivative and all outsider values remain strict in both banks. For a whole selected run, the competitor comparison at an endpoint with designated tie factors by its fixed endpoint linear factor, and both its quotient and all untied comparisons retain their positive margins on the closed run. Thus finitely many original entire strict runs with simple ends and disjoint closure remain exact equal-width old/new pairs for rational small \(h\).

Bank A in check.py has five literal integer cubic scores with \(\lambda=1\), and owner index 2 wins exactly the two bounded marked runs \((-2,-1)\) and \((0,1)\), with retained donors \((0,3)\), \((1,4)\), in that order. This exhibits repetition, not only independent one-mark owners. Bank B has six literal integer cubic scores with \(\lambda=100\) and three disjoint marked runs \((-11,-5),(-1,1),(3,9)\) whose respective (predecessor, owner, successor) triples are \((2,4,5),(1,3,5),(0,1,2)\). The replay verifies every one of these complete intervals against all rivals by exact rational Bernstein coefficients, independently chooses a verified dyadic positive \(h\), and checks the actual two banks with their true offsets, not solely the midpoint comparisons.

For the asymptotic lower bound, use translated copies of Bank B separated far enough in time. Its leading coefficients are distinct; the maximum-leading polynomial is the strict left-tail winner and the minimum-leading polynomial the strict right-tail winner. Shift the next copy in time and add one common cubic to it so that its left-tail winner is exactly the preceding copy's right-tail winner. Time translations and common cubic additions preserve all internal comparisons, and the affine rate law with the same \(\lambda\) can be assigned globally. Choose separation so there are ordered disjoint core intervals containing the selected runs, with left and right strict-tail dominance of each copy outside its core. At the core of a particular copy, every subsequent copy (which is in its left-tail region) has all its labels above its left-tail representative, and these representatives form a chain back to this copy's right-tail representative. The latter is in the current bank and hence unable to undercut its actual winner. Similarly earlier copies are dominated by the chained right-tail representatives back to this copy's left-tail representative. All inequalities for nonidentified labels are strict at the required events and marked intervals. At the junction the shared polynomial is a single label, not a duplicate; all other labels have strictly ordered disjoint ranges of leading coefficients between copy junctions. Thus \(m\) copies use \(5m+1\) physical labels and give \(3m\) stationary marked runs. One sufficiently small positive rational common \(h\) converts the entire finite bank to true marked pairs. Pad unused labels by strictly dominated constant translates if desired. The resulting asymptotic lower coefficient is \(3/5\); no sharpness of the upper \(N-2\) is claimed.

## 5. Arbitrary rates: the charged slot slope-growth law

For each stationary middle edge, stationarity gives the actual positive secant slope \(s_e=u_ev_e\). Charge it to its source when \(v_e\ge u_e\), and otherwise to its sink.

For repeatedly charged outgoing edges of one source, list the times \(t_1<\cdots<t_k\). By (1) on adjacent events, \((t_j-t_{j-1})>v_{j-1}\); on the first and the \(j\)-th, \(t_j-t_1<u_j\). Since they are all source charges, \(v_j\ge \sqrt{s_j}\ge u_j\). Summing the adjacent inequalities yields for every \(j\ge2\),
\[
             \sqrt{s_j}>\sum_{i<j}\sqrt{s_i}.              \tag{3}
\]
For sink charges reverse chronology and interchange \(u,v\) in (1), obtaining exactly the same result in reverse. Hence if all slopes are within a factor \(D\), either a slot contains one edge, or (3) gives \(2^{k-2}<\sqrt D\) for \(k\ge2\) (strictness holds at \(k=2\) too). In particular \(k\le 2+\frac12\log_2 D\). Two slots per label give the asserted bound.

The replay includes true stationary source stars with \(k\) edges: take the source polynomial zero, times \(t_j=3\cdot2^j-2\), \(u_j=t_j+1\), \(v_j=u_j+1/2\), and the other polynomial \(q_j=(x-t_j)(x-t_j+u_j)(x-t_j-v_j)\), with its rate \(u_jv_j\). At each time the strict outsiders follow directly from \(v_i<t_j-t_i<u_j\) for \(i<j\). All edges charge the source, and the overall slope ratio is \(O(4^k)\), so logarithmic slope dependence in a *single slot* cannot be eliminated. Reflect time and negate rates to get the corresponding repeatedly charged sink bank. This is not a lower bound of \(N\ln D\) for the whole edge count.

For completeness, the same pure root-gap and product argument applies to the actual old/new retained middle-aligned forward edges with offsets \(\delta_i=\kappa A_i+c\), \(\kappa>0\), even when shifts \(h_e\) differ across marks, provided their old and new event orders agree. Their normalized old comparison has root parameters \(u_e,v_e\), and the new central root is \(t_e+h_e\). The strict relation is
\[
     h_e(u_e+h_e)(v_e-h_e)=\kappa,\qquad 0<h_e<v_e .
\]
Its outer roots move strictly left when adding the positive constant \(\kappa\), because both outer slopes are positive and the old/new middle roots persist. Therefore its new root distances \(u'_e,v'_e\) satisfy \(u'_e>u_e+h_e=:U_e\) and \(v'_e<v_e-h_e=:V_e\). The strict source inequality in the old bank implies \(V_1<U_2\), while the strict sink inequality in the new bank implies \(U_2<V_1\), in common chronological order. Thus classifying by \(V_e\ge U_e\) again gives a charge forest when all \(\kappa/h_e\) agree. For varying shifts, the stronger temporal estimates in (1) from each bank can instead be used directly; the universal forest argument based on a common product does not apply. No variable-shift linear bound is asserted here.

## 6. Replay and scope

Run python check.py. It uses Python exact rational arithmetic, checks all 24 time permutations of the pure four-cycle necessary order condition, verifies the actual previously published six-label stationary central-inflection six-cycle as a non-forest control when the affine-rate law is dropped, verifies the complete old/new marks of both affine-rate physical banks, and checks source/sink stars with many different slopes. In particular it verifies exact stationarity, ordinary two-label outsider strictness, actual complete marked intervals and exact offset affine law. Positive, negative, and zero rate sign cases are exercised on literal polynomials. The general forest and gap-growth proofs do not rely on finite checking.
