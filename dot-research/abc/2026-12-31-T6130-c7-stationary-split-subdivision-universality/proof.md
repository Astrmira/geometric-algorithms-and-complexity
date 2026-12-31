# Every actual cubic middle-switch graph can occur as a subdivision of a stationary one

## 1. Statements and consequence for the marked-pair frontier

Use real cubic lower envelopes, ordinary simple strict switches of two distinct labels, and separate source/sink copies of each physical label as in the earlier affine-rate split-forest theorem. A middle switch \(H\to R\) has \(A_R>A_H\), where \(A_i\) is the cubic coefficient. Its comparison has three distinct real roots and the switch is the middle root. Let \(G\) be any finite selected actual middle-switch split graph of a true cubic bank (not an abstract word). Then there exists another true cubic bank, with one scalar stationary rate per label, whose actual ordinary stationary middle-switch split graph contains the graph obtained from \(G\) by subdividing each edge into a path of length three. If the original bank has rational coefficients, so does the enlarged bank, including its rates and designated event times. In general the original real coefficients can first be rationally approximated while preserving every selected ordinary middle switch and its actual outsider strictness.

More precisely retain all original polynomials, and add exactly two private polynomial labels per selected edge, with no other necessary labels for the stationary middle graph. All original labels have the same affine scalar-rate law \(C_i=\lambda A_i\), though the new labels' rates generally do not follow that law. An edge \(H_{\rm source}R_{\rm sink}\) is replaced in the actual stationary graph by
\[
 H_{\rm source}\ -\ V_{\rm sink}\ -\ U_{\rm source}\ -\ R_{\rm sink}.
\]
Each of the three selected comparisons is a true ordinary middle switch. Distinct subdivisions use distinct private labels.

Moreover one can add one private guard for each of these selected stationary switches to make it a retained entering endpoint of a genuine equal-width forward marked pair with a single common positive shift, with all combined marked spans disjoint. Thus even the middle-switch split graph formed from the used endpoint comparisons of actual common-shift retained-donor equal-width marks has no fixed excluded graph minor.

In particular:
* the stationary split graph itself can be nonplanar (the earlier nonplanar comparison examples without splitting label roles did not imply this);
* it can contain clique minors of arbitrarily large order, so a general bound from fixed excluded minors, bounded treewidth, genus, planarity or outerplanarity of that graph cannot resolve the linear marked-pair conjecture.
These statements concern graph minors and the impossibility of such a proof tactic. They do not provide a superlinear marked-pair lower bound: the construction uses a number of private labels proportional to the number of selected original edges.

## 2. Selecting the positive rate gap

Write \(P_i(x)=A_i x^3+\cdots\) for the original scores and, at a selected actual middle switch \(H\to R\) at \(\tau\), put \(d=P_H'(\tau)-P_R'(\tau)>0\). Since \(A_R>A_H\) and the selected set is finite, choose a positive rational \(\lambda\) so large that
\[
        C_R-C_H=\lambda(A_R-A_H)>d                       \tag{1}
\]
for all selected edges, where \(C_i=\lambda A_i\). For rational original coefficients this is a rational choice (it need not require knowing the algebraic roots exactly). The selected original switches have disjoint open neighborhoods containing only their two relevant low labels, with every other original label strictly above both, and the two comparison slopes have a strict simple switch within the neighborhood. Choose such neighborhoods with pairwise disjoint closures.

For a particular selected edge choose a small positive rational \(\varepsilon\), a rational center \(c\) with \(|c-\tau|<\varepsilon^2\), and use local coordinate \(y=x-c\). Put \(a=c-\varepsilon\), \(b=c+\varepsilon\), inside this switch neighborhood, so the original owner at \(a\) is \(H\) and at \(b\) is \(R\). Their comparison root is inside \(|y|<\varepsilon/2\) for sufficiently small \(\varepsilon\). The notation \(H(y),R(y)\) below means \(P_H(c+y),P_R(c+y)\). Derivative values have the same meaning in the local time coordinate.

Choose
\[
 A_U=A_H+(A_R-A_H)/3,\quad A_V=A_H+2(A_R-A_H)/3,\quad
 \eta=(A_R-A_H)/3,
\]
so both new leading coefficients are strictly between the old pair's. Define the difference and guard scores
\[
 Q(y)=\eta(y+\varepsilon/2)y(y-\varepsilon/2),\qquad
 U(y)=A_U y^3+K(y^2-\varepsilon^2)+L y+B,\qquad V=U+Q.
\]
The affine coefficients \(L,B\) are uniquely chosen by \(U(-\varepsilon)=H(-\varepsilon)-Q(-\varepsilon)\), \(U(\varepsilon)=R(\varepsilon)\), independent of \(K\). Thus \(V(-\varepsilon)=H(-\varepsilon)\), \(U(\varepsilon)=R(\varepsilon)\). Set
\[
 4K\varepsilon=C_R-C_H-H'(-\varepsilon)+R'(\varepsilon)
                         +Q'(-\varepsilon)-Q'(0).         \tag{2}
\]
In the limit \(\varepsilon\to0\) along these centers,
\[
 K\varepsilon\longrightarrow (C_R-C_H-d)/4>0,\quad
 L\longrightarrow \tfrac12(P_H'(\tau)+P_R'(\tau)),\quad
 B\longrightarrow P_H(\tau)=P_R(\tau).
\]
The latter two limits follow directly from the affine endpoint interpolation, using \(c-\tau=O(\varepsilon^2)\) and \(Q(\pm\varepsilon)=O(\varepsilon^3)\); for \(L\) the contribution of the old comparison score difference at \(c\), divided by \(\varepsilon\), tends to zero. In particular \(K\to+\infty\), whereas \(L,B\) and \(K\varepsilon^2\) are bounded.

## 3. The global guard inequality, not only a local word

Write \(B_H,C_H^{\rm pol},D_H\) and \(B_R,C_R^{\rm pol},D_R\) for the local quadratic, linear and constant coefficients of the two original polynomials, distinguishing these from the scalar rates. The exact factors from the endpoint equalities are
\[
\begin{aligned}
 V-H&=(y+\varepsilon)J_H(y),\\
 J_H(y)&=(A_V-A_H)(y^2-\varepsilon y+\varepsilon^2)
       +(K-B_H)(y-\varepsilon)+L-\eta\varepsilon^2/4-C_H^{\rm pol},\\
 U-R&=(y-\varepsilon)J_R(y),\\
 J_R(y)&=(A_U-A_R)(y^2+\varepsilon y+\varepsilon^2)
       +(K-B_R)(y+\varepsilon)+L-C_R^{\rm pol}.
\end{aligned}
\]
Fix any constant \(L_0>0\), say one. For all sufficiently small \(\varepsilon\),
\[
 J_H<0\quad\text{on }[-L_0,\varepsilon/2],\qquad
 J_R>0\quad\text{on }[-\varepsilon/2,L_0].                 \tag{3}
\]
For example their derivatives on the stated compact ranges are eventually strictly positive because \(K\to+\infty\) and all other coefficients stay bounded. The endpoint value \(J_H(\varepsilon/2)\) tends to \(-k_0/2-d/2<0\), where \(k_0=(C_R-C_H-d)/4>0\), while \(J_R(-\varepsilon/2)\) tends to \(k_0/2+d/2>0\). This proves the whole intervals (3). In particular on the portion of \((-\varepsilon,\varepsilon)\) before the true old root, \(V<H\) and \(H\) is the original winner; on the portion after the root, \(U<R\) and \(R\) is the original winner. At the root itself either comparison is strict. Thus \(\min(U,V)\) is strictly below the entire original bank everywhere in the open guard window.

For \(-L_0\le y<-\varepsilon\), \(V>H\) by (3) and \(U>V\) because \(Q(y)<0\). For \(\varepsilon<y\le L_0\), \(U>R\) and \(V>U\). These are **above the original minimum**, whether or not \(H,R\) remain the global base winners outside the local switch neighborhood.

For the two remaining infinite tails, compare \(V\) to \(R\) on \(y\le-L_0\), and \(U\) to \(H\) on \(y\ge L_0\). The cubic terms of the respective differences are nonnegative on their tails, since \(A_V<A_R\) and \(A_U>A_H\). Their quadratic coefficients are \(K-B_R\) and \(K-B_H\), tending to \(+\infty\), while their linear and constant coefficients stay bounded (in particular \(K\varepsilon^2=O(\varepsilon)\)). For large enough \(K\), each quadratic coefficient exceeds the respective sum of the absolute linear coefficient divided by \(L_0\) and absolute constant divided by \(L_0^2\). Thus the entire differences are strictly positive on these tails. Again \(U>V\) on the left and \(V>U\) on the right. This proves that both guard scores are strictly above the original global minimum **at every time outside their closed window**, including arbitrarily far tails. Distinct private window pairs therefore cannot interfere with one another inside any designated window. This argument is important: a local sample or a cubic-vs-one-base polynomial inequality alone would not suffice on both tails.

Inside the window, the strict winner among \(U,V\) alternates according to the three roots of \(Q\), in the order \(V,U,V,U\). In particular \(H\to V\) at \(y=-\varepsilon\), \(U\to V\) at \(y=0\), and \(U\to R\) at \(y=\varepsilon\) are true ordinary switches. At each end its unselected private label is strictly above by the nonzero sign of \(Q\); at the central tie both guards strictly beat all original and all other private labels. The endpoint derivative drops are \(d_{HV}=H'(-\varepsilon)-V'(-\varepsilon)>0\) and \(d_{UR}=U'(\varepsilon)-R'(\varepsilon)>0\) by the factors (3). The central drop is \(d_{UV}=-Q'(0)>0\). Because the respective successor-leading coefficients strictly exceed the predecessor's, each of these three actual downward crossings is a simple middle-root switch.

## 4. Stationary rates by exact telescoping

Give the private guards scalar rates
\[
                      C_V=C_H+d_{HV},\qquad C_U=C_R-d_{UR}.
\]
They make the entering and exiting comparisons stationary. The identity
\[
 U'(\varepsilon)-U'(-\varepsilon)=4K\varepsilon
\]
holds because the pure cubic derivative has equal values at the two symmetric endpoints and the affine derivative is constant. Hence by (2)
\[
 d_{HV}+d_{UR}-d_{UV}
   =H'(-\varepsilon)-R'(\varepsilon)+4K\varepsilon
                      -Q'(-\varepsilon)+Q'(0)
   =C_R-C_H.
\]
Rearranging gives \(C_V-C_U=d_{UV}\), so the central comparison is stationary as well. All coefficients, times, scalar rates and strict witnesses are rational whenever the original bank is rational (the old algebraic root has only been used to choose rational nearby centers). All added private labels are distinct because they are strict winners in their own windows and strictly above the old minimum at the other ones.

Doing this independently for every designated old edge gives its length-three path in the actual stationary middle split graph, with the paths internally disjoint as physical labels. No claim that other actual edges all become stationary is needed. The selected original edge itself need no longer be an actual switch in the enlarged bank.

## 5. Making every edge a genuine used marked endpoint

For each of the finitely many designated stationary switches in the enlarged bank, say \(S\to T\) at rational time \(w\), choose a sufficiently small positive rational \(\ell\) so \(T\) strictly wins throughout \((w,w+2\ell]\) before any other switch and all these small intervals have disjoint closures. Introduce one further private guard
\[
                   D(x)=P_T(x)+(x-w-\ell)(x-w-2\ell).
\]
The extra score beats \(T\) precisely in its small window \((w+\ell,w+2\ell)\), and is strictly above it outside that closed window. Thus it does not interfere with any other selected switch. At \(w+\ell\) the ordinary transition \(T\to D\) has derivative drop exactly \(\ell\). Set \(C_D=C_T+\ell\) to make this switch stationary. Each \((w,w+\ell)\) is now a full bounded ordinary strict run with both designated ends stationary. All these runs have disjoint closures and all old subdivided edge comparisons are their entering endpoints.

The exact physical old/new conversion is the same as in the earlier stationary common-shift results: with midpoint bank \(P_i\), rates \(C_i\), and a single sufficiently small positive rational \(h\), set
\[
 F_i=P_i-\tfrac h2(P_i'+C_i),\qquad
 \delta_i=h C_i+\tfrac12h^3 A_i .
\]
Then \(F_i(x+h)+\delta_i=P_i(x)+\frac h2(P_i'+C_i)\) identically. At the two stationary endpoints both comparison differences are zero, while all endpoint and entire open-run strict signs persist for sufficiently small \(h>0\). For full-run persistence, divide the tied comparison by the corresponding linear endpoint factor; the quotient has strict positive margin on the whole closed run, and all other comparisons also have strict closed margins. The factor persists because of exact stationarity. Taking \(h\) below the minimum width and gap gives actual forward overlaps, equal widths, retained donors, disjoint combined spans, and every intended original-subdivision edge is now a genuine used midpoint endpoint comparison. Its geometry in the actual old/new bank is a true simple ordinary switch; middle crossing persists as the leading coefficient differences remain unchanged.

## 6. Unbounded clique minors

For completeness, the implication from known unbounded-envelope ratio does not require a deep minor theorem. A finite simple graph with at least \(2^{r-3}n\) edges on \(n\) vertices contains a \(K_r\) minor for \(r\ge3\). For \(r=3\), \(m\ge n\) ensures a cycle, which contracts to a triangle. Inductively choose a minor with the fewest vertices still satisfying \(m\ge c n\), \(c=2^{r-3}\). If an edge has fewer than \(c\) common neighbors, its contraction loses at most \(c\) edges and one vertex, preserving the density threshold, contradiction. Thus each edge has at least \(c\) common neighbors. For any nonisolated vertex the neighbor-induced subgraph has minimum degree at least \(c\), hence density at least \(c/2=2^{r-4}\); by induction it has a \(K_{r-1}\) minor. The original vertex is adjacent to every vertex of its neighborhood, yielding the \(K_r\) minor. This gives a self-contained, though weak, unbounded-average-degree implication.

The monograph's C7 cubic envelope theorem provides real banks with strict sampled winner length \(\Omega(N\alpha(N))\) and hence unbounded length-to-label ratio; see its current chapter 04-lattice and the published construction cited there. Perturb coefficients generically and rationally, preserving every finite strict witness, to get at least that many literal ordinary runs, with no triple ties, distinct leading coefficients and simple roots. At a downward switch with negative leading difference, its outer root nature gives a first-in or last-out charge, as in the affine-rate forest theorem. Thus at most \(2N-2\) switches are outer; the remaining \(\Omega(N\alpha(N))\) middle switches form a simple split graph on at most \(2N\) vertices. Its average degree is unbounded, giving arbitrary clique minors by the preceding elementary argument. The stationary construction of Sections 2–4 merely subdivides edges by internally disjoint paths and preserves every graph minor. Section 5 makes those paths used by genuine equal-width marked pairs. This establishes the stated obstruction to all fixed-excluded-minor proofs for that class.

## 7. Independent physical control from the archived 30/156 bank

The supplied data.json is a nine-label subbank of the exact rational 30-label whole-axis 156-run upper-envelope witness (negated to use lower envelopes), published at dot-research/abc/2026-12-30-T5030-c7-whole-axis-30-156/data.json in the repository. Its chosen 15 actual middle switches have the unordered directed-upper labels CA, CB, DA, DC, EA, ED, LB, LC, LD, MB, ML, QC, QL, TD, TL (the same direction when negating the scores and using lower-envelope transitions). The split graph already contains the following explicitly disjoint K3,3 subdivision: left branch copies \(A_{\rm sink},L_{\rm source},L_{\rm sink}\), right \(B_{\rm sink},C_{\rm sink},D_{\rm sink}\). The paths from \(A_{\rm sink}\) use \(C,D,E\) source copies to the three respective right vertices; those from \(L_{\rm source}\) are the three direct edges; those from \(L_{\rm sink}\) use \(M,Q,T\) source copies. All internal split vertices are mutually distinct and distinct from these branch copies. Having two left branches that share physical label L presents no problem because source/sink copies are, by definition, distinct graph vertices.

The check.py script independently brackets each of the 15 actual old switches, with strict signed derivative and strict original outsider margins, and verifies all exact coefficient inequalities used in the global proof (3) and both infinite-tail conditions. It creates two literal rational private guards per edge by the explicit formula (2), checks all three designated switches against **all** enlarged-bank scores at their exact rational times, and checks their stationary and middle derivative conditions. It verifies the fully subdivided K3,3 paths, then uses the additional private guard construction to obtain 45 fully strict ordinary marks in one true pair of cubic banks on 84 labels. Whole marked intervals and the physical old/new offsets are verified by rational Bernstein margins and identities, not by sampled winners or numerical LP. This finite control is one concrete nonplanar example, independent of the general unbounded-minor argument.

The subdivision architecture does not itself yield unbounded marked-pair density: it introduces two private labels per original selected edge and then one guard per new stationary edge. Its purpose is to establish the precise combinatorial obstruction to graph-minor tactics, and a reusable exact local stationary replacement mechanism.
