# Pointed substitution of strict simple quadratic lower-hull event banks; source independence ratio 3/7

A previously difficult issue was lifting a macro event to a prescribed representative inside each child bank, rather than to its extreme horizontal label. The following two-scale temporal construction solves that pointed substitution exactly for strict simple kinetic events. A new eight-label integer gadget whose unique mandatory maximum-independent-set label is internal then yields an infinite hierarchy with event independence ratio at most 3/7, improving the earlier 5/11 direct-sum family. This remains a result about the event triples of one source bank (and their simultaneous true 3+1 physical transfers), not a facet-independence ratio of the whole four-dimensional inscribed polytope.

## 1. General pointed substitution

Let a finite macro bank on distinct increasing abscissas B_i be
\[
A_i(t)=B_i^2t^2+\beta_i t+\gamma_i .
\]
Specify any finite collection of its strict simple lower-triple events \(E\) (including multiple distinct strict blocks at the same time if desired). For each i take a fixed finite child bank
\[
f_{ia}(v)=x_{ia}^2v^2+b_{ia}v+c_{ia}
\]
with distinct increasing local abscissas, a finite collection of its strict simple lower-triple events, and an **arbitrary designated child** \(d_i\), which need not be extreme in the local order.

Choose finite \(v_{0,i}\) smaller than every designated child event time in the corresponding local bank, and sufficiently negative that all its labels strictly belong to the lower hull there. This is always possible because their leading heights are \(x_{ia}^2v^2\): consecutive slopes are strictly increasing for sufficiently large |v|. Thus there is a finite slope \(s_i\) with unique strict minimizer \(d_i\) of \(f_{ia}(v_{0,i})-s_i x_{ia}\). For rational input one can choose each \(v_{0,i},s_i\) rational, even for endpoints (take a slope strictly beyond the extreme adjacent slope).

Take a fixed rational \(C>0\) sufficiently large as below. Use \(\epsilon=q^{-2}\), \(D=Cq\) with q→∞ positive integer. Define the new abscissas and rational height bank by
\[
\begin{split}
b_{ia}&=B_i+\epsilon x_{ia},\\
G_{ia}(t)&=A_i(t)+\epsilon x_{ia}(2B_i t^2-C^2s_i)
                +C^2\epsilon\, f_{ia}(v_{0,i}+t/D).
\end{split}
\]
At fixed finite input, for large q the new abscissas are distinct and blocks remain ordered. The leading coefficient of \(G_{ia}\) is exactly
\[
B_i^2+2\epsilon B_i x_{ia}+(C^2\epsilon/D^2)x_{ia}^2
=(B_i+\epsilon x_{ia})^2.
\]
The last equality uses \(D^2=C^2/\epsilon\). Thus G lies in the same canonical quadratic family. The key is that the internal child event times dilate to order q (not a shrinking time window); their coefficient extrapolation back to the finite macro time has order ε, allowing arbitrary strict representative preferences.

### 1a. Every macro event lifts to the prescribed child representatives

Fix a macro strict triple event on three indices i,j,l at time t0 with lower support slope \(s_0\). Its secant residual has a simple root, and all other macros lie strictly above the supporting line. At each of these three macro abscissas, for every local a≠d_i,
\[
\delta_{ia}=f_{ia}(v_{0,i})-f_{id_i}(v_{0,i})
              -s_i(x_{ia}-x_{id_i})>0 .
\]
Choose C sufficiently large that for every such comparison at every designated macro event
\[
C^2\delta_{ia}+
(2B_i t_0^2-s_0)(x_{ia}-x_{id_i})>0 .
\]
There are finitely many strict inequalities with positive leading term and finite constants, so some rational C works simultaneously.

The chord residual of the three prescribed child labels (one per macro) is a quadratic whose coefficients tend to the original macro triple residual as ε→0. The limiting root is simple, so a nearby simple real root \(t_\epsilon\to t_0\) exists. At this root the actual supporting slope between the two endpoint prescribed children tends to \(s_0\), by their distinct limiting macro abscissas. For a nonprescribed child within one of these three macros, subtract the actual supporting line from its height, and subtract the zero residual at the prescribed child of that macro. Dividing by ε and taking the limit gives precisely the positive displayed expression: the common macro height cancels, \(v_{0,i}+t_\epsilon/D\to v_{0,i}\), and the horizontal displacement is \(\epsilon(x_{ia}-x_{id_i})\). For any child in another macro the residual tends to the original strictly positive macro support residual. All comparisons thus remain strict for sufficiently large q. The lifted triple is an actual strict simple lower event on the designated representatives.

### 1b. Every designated internal child event survives simultaneously

Fix a strict child triple event at local time \(v_e>v_{0,i}\) with local lower supporting slope \(s_e\). Put \(t_e=D(v_e-v_{0,i})\), which tends to positive infinity as q→∞. Inside block i the first two terms of G are affine in local x, while the last term is exactly a positive common multiple of the child bank at \(v_e\). Hence the same three child labels are collinear and the internal outsider signs remain strict. Its secant residual has nonzero derivative in physical t because the original derivative is nonzero and \(C^2\epsilon/D>0\). The actual support line slope in the global b coordinate is
\[
w_e=2B_i t_e^2-C^2 s_i+C^2s_e .
\]
For any other block j, the difference between its macro height and the supporting line extrapolated to its macro abscissa has leading term
\[
(B_j-B_i)^2\,t_e^2+O(|t_e|+1)>0 .
\]
In more detail, the intercept at B_i is \(A_i(t_e)+O(\epsilon)\), because the local support intercept has fixed coefficients multiplied by \(C^2\epsilon\). The slope formula differs from \(2B_i t_e^2\) by a finite constant. On a noncontacted block j the new label's displacement and tangent term contribute at most O(\(\epsilon t_e^2+1\))=O(1) for fixed finite bank, since \(t_e=D(v_e-v_{0,i})\), \(\epsilon D²=C²\); the term \(f_{ja}(v_{0,j}+t_e/D)\) is evaluated at a fixed finite v. The positive macro quadratic term dominates every lower-order term, proving strict support against all other labels. Therefore the internal triple is also an actual strict simple event of the global bank.

Choose q after all finite input, slopes and C; the finitely many strict inequalities hold for a single q. This proves pointed substitution with no assumptions about prescribed representative's position in its local order. Distinct event times can be arranged: choose the \(v_{0,i}\) in small rational intervals avoiding finitely many differences so the inflated internal times are all distinct if the child events themselves have distinct times. Macro events at originally distinct times remain distinct by their distinct finite limits. More generally events of different triples that happen to share times can be separated by arbitrarily small rational perturbation of the height coefficients, preserving each simple strict event by the root and support argument. Distinct triple second-divided-difference functionals are distinct: the coefficient vector support is exactly its three labels. Consequently a common root of two different monic quadratics is a proper algebraic restriction on the free coefficient bank, as witnessed by varying the coefficient of a label unique to one triple (or by their distinct divided-difference functionals). A finite generic perturbation avoids all their resultants; no simple prescribed root is lost. Two roots of any one simple triple are already distinct.

A useful extension of the macro clause allows the selected representative at each macro event to be determined by an affine slope schedule \(s_i(t)\) rather than one fixed label: assume for each designated macro event at t0 the desired child uniquely minimizes \(f_{ia}(v_{0,i})-s_i(t_0)x_{ia}\). Replace constant s_i in G by s_i(t). This changes only linear/constant coefficients, and the macro comparison is unchanged with the value at that event. At the inflated internal event the support slope differs from \(2B_i t_e^2\) by O(|t_e|+1) rather than O(1), still lower order than the macro quadratic gap. No arbitrary time-varying representative table is claimed: this only permits those compatible with the shown strict affine schedule.

## 2. Eight-label pointed gadget

For k=8, x_a=a, take
\[
\beta=(-3,-51,42,12,-5,308,412,-113),\qquad
\gamma=(-29,142,-135,-102,-97,80,131,-22).
\]
The exact strict simple event inventory has 22 events on the following 20 distinct triples:
\[
012,\ 013,\ 023,\ 025,\ 026,\ 034,\ 037,\ 047,\ 056,\ 123,
\ 134,\ 147,\ 235,\ 237,\ 246,\ 247,\ 345,\ 457,\ 467,\ 567.
\]
Its independence number is four. The complete list of its 12 maximum independent sets is in the paired exact result file. **Every one contains source label 1**, which is strictly internal (not either extreme). There is a weak three-coloring (0,0,1,1,0,0,1,2), but no weak two-coloring since any partition would have to split into two independent four-sets and both would require label 1. The replay uses exact quadratic-field residual signs as in addendum-event-hypergraph-color-obstruction.md, with 530 checked outsider signs, all 256 subset/color candidates, pairwise disjoint root brackets, and no zero outsider residual at tested real simple triple roots.

## 3. Iteration and improved independence ratio

Start with this eight-label bank, with all its strict simple events. At each level take one fresh copy of the eight-label pointed gadget per macro label, and designate its interior label 1 in every copy. Apply the proved substitution with every designated old event (not necessarily all possible extra events). Let \(a_\ell\) be the independence number of the designated event hypergraph at depth ℓ (there are \(8^\ell\) labels). Each of the \(8^{\ell-1}\) local copies contributes at most four labels. Every copy contributing four includes its designated representative. Thus the set of saturated copies is independent in the preceding designated macro hypergraph, since every macro event on three saturated copies would lift to the three selected representatives and be a selected event. Therefore
\[
a_\ell\le 3\cdot 8^{\ell-1}+a_{\ell-1},\qquad a_1=4,
\]
so
\[
a_\ell\le\frac{3\cdot8^\ell+4}{7}.
\]
The actual full event inventory can only lower this independence. Hence for arbitrarily large source banks the strict simple event independence ratio is at most \(3/7+o(1)\), strictly better than the previous 5/11 isolated-block construction. After choosing any fixed finite hierarchy all coefficients can be rational; no uniform bit-growth bound is asserted. This does not produce o(k) independence, and the lower bound \(3/7\) is not claimed optimal. The substitution is pointed (one representative chosen per macro event), not all-child triple substitution.

## 4. Literal independent controls and physical scope

The two-level replay constructs actual rational 64-label quadratic banks twice. One uses interior representative label 1 everywhere, the other uses the varied representatives 0,1,...,7 across the eight macro labels (including both extremes and arbitrary interior choices). In each case there are 176 designated internal events and 22 designated lifted macro events, all 198 times distinct. Exact quadratic-field support tests check every designated root against every label, 12,078 strict outsider signs per bank; root brackets are mutually disjoint. The successful micro ε exponents are 24 and 32, respectively. There is no inference from a numeric optimization or a reduced support check.

The separate actual rational guard/facet replay reproduces the base pointed eight-label bank's 22 events as simultaneous physical 3+1 facets: 120 sites, 2,640 integer cofactor support comparisons, all strict, root brackets at 484 bits with δ=2^{-24}. For any fixed finite substituted bank, first separate its specified strict event times as described above, then normalize the kinetic time to positive target coordinates (positive affine change and division by the squared scale preserves canonical b² coefficient), apply the true 3+1 slope-transfer theorem, and finally approximate the algebraic parameters by rational site coordinates at fixed small guard/micro scale. This produces actual strict physical facets for the entire prescribed hierarchy by the earlier analytic realization proof. The two-level literal replay tests the *kinetic* support stock; the physical replay listed here tests the base eight-label actual polytope, not a numeric full two-level physical hull.

These results do not establish a 3/7 ratio for the full facet independence of the source+target inscribed four-polytope, because each 3+1 facet also requires its target singleton and there can be many target sites. They identify a genuine new mechanism and an obstruction to treating the source event triples as having a universal independent half.
