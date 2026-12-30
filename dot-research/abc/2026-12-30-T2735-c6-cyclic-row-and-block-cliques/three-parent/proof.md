# Complete repeated-parent pair cliques inside one three-parent tangent chart

## Result and precise scope

For any integers \(w,G\ge2\), there exists a full-dimensional inscribed four-polytope with
\[
N=Gw+2w(w-1)+4
\]
vertices, partitioned into \(G w\) labels in a single parent cloud B, two clouds A,C containing \(w(w-1)+1\) labels each, and two fixed guards. The B labels can be grouped into G blocks of w such that every pair within every block occurs in an actual strictly exposed tetrahedral facet with exactly one A and one C label. All \(G\binom w2\) designated facets are distinct. Consequently the graph on B labels projecting these designated facets onto their two B vertices is exactly a disjoint union of G complete graphs. Its independent number is G. The actual projection graph may contain additional edges; this can only lower its independent number.

Taking G=w gives \(N=3w^2-2w+4\), \(\Theta(N^{3/2})\) designated tetrahedra, and projected independent number \(w=\sqrt{|B|}\). This genuinely exceeds the earlier consecutive-pair construction within the repeated-parent cloud. It does **not** bound the independent number of the entire facet hypergraph: deleting the A vertices, for example, meets every designated facet. It is a local geometric incidence theorem and does not resolve unrestricted C6.

The witness uses three nearby parent clouds with two sequential small parameters. Every claim concerns real supporting hyperplanes of a rational inscribed polytope, not a prescribed abstract hypergraph.

## 1. All-pair strict lower chords at distinct times

Choose \(T_i=i/(w+1)\) for i=1,...,w, \(\Delta=1/(w+1)\), \(d=\Delta/4\), \(M=128(w+1)^2\), and \(b_i=M^{i-1}\). Let
\[
h_i(t)=b_i^2(t-T_i)^2.
\]
For any i<j, consider the interval [T_j-d,T_j]. For every k other than j, \(A b_k^2\le h_k(t)\le b_k^2\), where \(A=(3\Delta/4)^2\). Consider the affine line in the b coordinate
\[
L_i(b)=h_i(t)+4b_i(b-b_i).
\]
If k<i, its value at \(b_k\) is at most \(b_i^2-4b_i^2(1-1/M)<0\); if k>i and k≠j, it is at most \(4b_i b_k\le(4/M)b_k^2<A b_k^2\). Thus this line is strictly below every other nonactive label on the whole interval. At \(t=T_j-d\), the active height \(h_j=b_j^2d^2>4b_i b_j\ge L_i(b_j)\), since \(M d^2=8\). At \(t=T_j\), \(h_j=0<L_i(b_j)\). By continuity there is an interior root \(h_j=L_i(b_j)\), at which the chord through i,j is a strict lower supporting chord. The slope of that chord and every other strict comparison vary continuously in t, so a rational time in an open interval about this root also works using the actual chord slope. Choose all \(\binom w2\) rational times \(\tau_{ij}\) distinct; avoiding finitely many previously chosen times is possible in an open interval. This construction does not require solving any irrational root exactly.

## 2. Arbitrarily many simultaneous shifted copies

Set \(R=3 b_w\). For blocks \(g=0,\ldots,G-1\), define \(\beta_{g,i}=gR+b_i\). Choose breakpoints strictly between neighboring blocks, for instance the midpoints of their last and first labels, and let \(\phi(\beta)=\sum_{h=1}^{G-1}(\beta-r_h)_+\). Its restriction to block g is affine with slope g; the extension of this affine segment is strictly below \(\phi\) at every label in every other block.

Define
\[
H_{g,i}(t,Y)=\beta_{g,i}^2Y-2b_i^2T_i t+b_i^2T_i^2+K\phi(\beta_{g,i}).
\]
At \(Y=t^2\), within block g, H differs from h by the same affine function of \(\beta\):
\[
(2gR\beta-g^2R^2)t^2+K\phi(\beta).
\]
Consequently, at each \(\tau_{ij}\), the local chord i,j is strictly lower supporting relative to its block. Take K>0 rational sufficiently large that every such chord extended to every other block is strictly below all of its labels. This holds because the difference between \(\phi\) and the affine segment extension is positive there, whereas all other finitely many differences are fixed. Equivalently take K larger than each finite ratio of the adverse height difference to this positive convexity gap. No constraint within the supporting block is altered.

## 3. One sweep per pair, not one sweep per block

Let \(P=\binom w2\). Around each distinct \(\tau_p\) choose disjoint rational closed windows \([l_p,r_p]\subset(0,1)\), ordered by time. Choose them small enough that every block's chord for the pair p remains strictly lower supporting at both endpoints, using \(Y=t^2\). This follows by continuity and finitely many strict gaps.

Let \(Y_0(t)\) be the continuous piecewise-linear interpolation of t² at the 2P window endpoints and 0,1. It is strictly convex in the sense of strictly increasing successive affine slopes. In a window, H(t,Y_0(t)) is affine in t label by label, hence so is every chord slope, and all chord residuals are affine in t. Strict lower supporting comparisons at both endpoints therefore hold throughout the corresponding window.

Choose rational L,U strictly below and above, respectively, all block chord slopes at all window endpoints. Define \(X(t)\) on the same interpolation knots, with X(l_p)=L, X(r_p)=U and X(0)=X(1)=L. Each selected chord slope lies strictly between L,U on its window. Thus the affine difference between X and that slope changes strictly from negative to positive, with exactly one interior zero \(t_{p,g}\). All outsider B comparisons are strict at the zero. Distinct block zeros within a window cannot coincide: the two simultaneous strict lower chords would both be strict global supports at the same slope, contradicting strictness off their own pairs. All zeros are rational.

Set s=3/5, c=4/5. For small positive \(\lambda\),
\[
f_A(t)=2(1-c)Y_0(t)+s\lambda X(t),\qquad
f_C(t)=2(1-c)Y_0(t)-s\lambda X(t).
\]
Both piecewise-affine functions have strictly increasing slopes, because finitely many positive slope jumps of \(2(1-c)Y_0\) dominate the perturbation. Each function is the maximum of its \(2P+1\) affine segment extensions. Denote their coefficient pairs by \((a_{A,e},d_{A,e}), (a_{C,e},d_{C,e})\), respectively. Inside window p only its own affine extension wins, strictly. At each zero \(t_{p,g}\), these gaps have positive limits as \(\lambda\to0\) because at \(\lambda=0\) both banks are exactly the strictly convex Y0 bank. This positive limit will matter below.

## 4. Actual sphere charts and strict tetrahedron contacts

Use orthonormal coordinates x,y,z,u in \(\mathbb R^4\). Old parent points are
\[
A=(-s,c,0,0),\ B=(0,1,0,0),\ C=(s,c,0,0),\
D=(0,0,-1,0),\ E=(0,0,-4/5,3/5).
\]
The last two are the guards. For \(0<t<1\), the normal (0,0,1,t) ties A,B,C at zero and gives strictly negative values to D,E. For a unit U and v perpendicular to U, the rational sphere chart is
\[
S_U(v)=\frac{(1-\|v\|^2)U+2v}{1+\|v\|^2}.
\]
Take \(\epsilon=\lambda^2\). The A label e is \(S_A(\epsilon(a_{A,e}e_z+d_{A,e}e_u)/2)\); the C labels analogously. For B let
\[
z_{g,i}=-b_i^2T_i^2-K\phi(\beta_{g,i}),\quad
u_{g,i}=2b_i^2T_i,
\quad
B_{g,i}'=S_B\left(\lambda\beta_{g,i}e_x/2+
\epsilon\lambda^2(z_{g,i}e_z+u_{g,i}e_u)/2\right).
\]
All these points are rational for rational \(\lambda\). Distinctness follows from injectivity of each chart and distinct B x-chart coordinates; A,C segment coefficient pairs remain distinct by strict increasing slopes; separate parent neighborhoods stay disjoint for sufficiently small \(\lambda\).

Seek a normal
\[
n=(\epsilon\lambda X',\, 2\epsilon Y,\,1,\,t).
\]
Uniformly on bounded X',Y,t and for the fixed finite bank, the scaled support values are
\[
n\cdot A_e'/\epsilon=-s\lambda X'+2cY+a_{A,e}+d_{A,e}t+O(\epsilon^2),
\]
\[
n\cdot C_e'/\epsilon=+s\lambda X'+2cY+a_{C,e}+d_{C,e}t+O(\epsilon^2),
\]
\[
n\cdot B_{g,i}'/\epsilon
=2Y+\lambda^2(\beta_{g,i}X'-\beta_{g,i}^2Y+z_{g,i}+u_{g,i}t)+O(\lambda^4).
\]
These expansions follow directly from the displayed rational chart: for B, the chart norm squared is \(\lambda^2\beta^2/4+\epsilon^2\lambda^4(z^2+u^2)/4\). All error terms and coefficients are affine in X',Y,t where appropriate, and their quotients tend uniformly to zero. The constants may depend on the fixed stock, which is harmless.

Fix one window p and a block g. Take its own A and C labels e plus its selected B pair i,j. Impose equality of these four true support values. This is a three-by-three linear system in X',Y,t; scale the difference equations A-C, A-B_i, B_i-B_j by \(\epsilon\lambda,\epsilon,\epsilon\lambda^2\), respectively. As \(\lambda\to0\), the limiting system is
\[
X'=X_e(t),\quad Y=Y_{0,e}(t),\quad
(\beta_i-\beta_j)X'-(\beta_i^2-\beta_j^2)Y+(z_i-z_j)+(u_i-u_j)t=0.
\]
The first equation follows from the two opposite \(\lambda X\) terms; the A–C error divided by lambda tends to zero because \(\epsilon^2/\lambda=\lambda^3\). The second follows from \(c\ne1\). Substitution reduces the final equation to the strict signed linear crossing in Section 3, multiplied by a nonzero coefficient. Therefore the limiting matrix is invertible, and the exact contact solution for small \(\lambda\) converges to \((X(t_{p,g}),Y_0(t_{p,g}),t_{p,g})\).

Now check **every outsider**. For other A and C labels, divide their height differences by \(\epsilon\): the limits are the positive gaps of the uniquely winning segment. For other B labels, compare to the selected B label and divide by \(\epsilon\lambda^2\): the limits are the positive lower-chord residuals of Sections 2–3. Guards have negative limits, bounded away from zero since t stays interior to (0,1), while the common support tends to zero. Hence all outsider inequalities are strict for sufficiently small \(\lambda\). Invertibility of the actual equation matrix also proves affine rank three for the selected four labels. With an outsider below the support, the stock has affine rank four, and this exposed face is a genuine tetrahedral facet. Finitely many contacts allow one common sufficiently small positive rational \(\lambda\), regardless of how large G,w are. The parameter order is fixed finite G,w first, then the finite exact design, then \(\lambda\to0\) with \(\epsilon=\lambda^2\).

The total count follows from \(2P+1=w(w-1)+1\) affine labels in each A,C bank, plus \(Gw\) B labels and the guards. Different selected B pairs give distinct tetrahedra. This finishes the theorem.

## 5. Independent literal rational control

The accompanying check.py constructs the local chords, convex baseline, interval sweep, and rational sphere points independently using exact fractions. For every designated tetrahedron it directly solves contact hyperplanes in the original four coordinates with the z coefficient fixed to 1, checks equality of the four selected point evaluations and **all excluded actual vertices**, verifies all point norms exactly one, and checks the group-pair catalogue. The script does not use the limiting equations to certify actual support. In the five banks G=w=2,...,6 all contacts succeed. See results.txt for exact counts and positive gap numerator/denominator bit lengths; no numerical tolerances are used.
