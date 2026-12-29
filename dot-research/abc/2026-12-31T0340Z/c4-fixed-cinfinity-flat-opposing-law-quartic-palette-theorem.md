# A fixed C-infinity strictly opposing-axis shape law with quartic complete palettes but linear strong nets for all stocks

We strengthen the two preceding fixed-law quartic examples. The stock carrier can vary among near-coordinate-aligned parabolas in separated scale blocks, allowing a single C-infinity law with STRICTLY OPPOSING physical axes, not only monotone-both-axes. Moreover this law can be kept within the local shape-curvature budget that ensures linear primal and dual strong nets on arbitrary planar stock.

**Theorem.** There is one fixed positive C-infinity function W on a neighborhood of [3/4,1] such that b²=W(r) strictly increases, a²=W(r)/r strictly decreases, and W is strictly convex. At r=1 its entire infinite Taylor jet equals that of the fixed analytic baseline
    W_0(r)=1/(4r)+5/2+9r/4.                                  (1)
It differs from that baseline in every left neighborhood of 1. It can be chosen arbitrarily close to W_0 in any prescribed finite C^k norm.

For every arbitrarily narrow initial allowed interval [1-delta,1] within this domain and every sufficiently large n, some rational n-point stock requires Omega(n^4) distinct actual scale parameters to reproduce all its traces (or just all traces of at least a fixed heavy fraction eta<1). This lower holds even if the reproducing palette uses the entire domain. The general upper O(n^4) makes the optimum order sharp. Yet for the same fixed law, on the entire parameter interval and arbitrary two-dimensional stocks, the strong primal and dual epsilon-net sizes have worst order Theta(R), R=1/epsilon>=2.

Thus exact complete palette complexity and actual strong-net complexity can differ dramatically even for ONE fixed smooth locally regular physical shape law, not just when restricting the data to a conic. The result concerns shape palettes, not a lower bound on point-hitting nets, and not a disproof of the earlier linear local net theorem. Both ordinary boundary conventions are supported by strict witness signs.

## 1. Tilted parabola, four distinct reference roots, and an opposing analytic baseline

Use the actual tilted parabola of the preceding C-infinity flat-law construction:
    X_e(t)=(t²-e t, e t²+t), e>0.
Its ellipse boundary quartic has leading coefficient A(r,e)=r+e² and cubic coefficient B(r,e)=2e(1-r). For four selected roots t_j the Vieta condition is
    sum_{j=1}^4 t_j=2e(r-1)/(r+e²).
Now take the FOUR DISTINCT reference roots
    T^0=(-2,-1,1,2),
whose sum is zero. One root will be chosen from a separate small stock cluster bank around each of these reference roots, using t_j=T_j^0+e z_j. Thus with T=sum_j z_j the same Vieta map as before holds:
    r=R_e(T)=(2+e² T)/(2-T).                                (2)
At e=0 its limiting map R_0(T)=2/(2-T) is nonconstant and strictly increasing near T=0, despite the vanishing tilt of the carrier.

Let s_2,s_3,s_4 denote the elementary symmetric sums of the four t_j. To construct the actual ellipse whose quartic is A times these four root factors, solve exactly
    C+eD=A s_2-(r e²+1),
    -eC+D=-A s_3,
    E=A s_4;
    h=-C/(2r), v=-D/2, W_e=r h²+v²-E.                      (3)
This is the same explicit physical coefficient match: the matrix has determinant 1+e² and the root sum condition (2) has already matched the cubic term.

At e=0 and our reference root vector, s_2=-5, s_3=0, s_4=4. Therefore
    C=-5r-1, D=0, E=4r,
    W_0(r)=(5r+1)²/(4r)-4r=1/(4r)+5/2+9r/4,
exactly (1). As e tends to zero, for z_j in any fixed bounded box and r in our fixed positive compact interval, the rational formulas (3) converge uniformly to this baseline, with error O(e). In particular W_e-W_0(r) can be made arbitrarily small while the distinct ratio-node positions in (2) stay separated uniformly for each finite bank. The required W_e remain positive for small e by the positive baseline.

The baseline is genuinely opposing: W_0'=9/4-1/(4r²)>0 on [3/4,1], whereas (W_0/r)'=-1/(2r³)-5/(2r²)<0. It is strictly convex. This differs from the earlier all-roots-near-zero construction, whose baseline was 1/(4r) and both axes decreased with r. Four distinct limiting contact roots allow us now to place the smooth flat perturbation firmly INSIDE the opposing-axis regime.

## 2. Countably many separated scale banks with ratio separation independent of the tiny tilt

For b=2,3,... use separated open scale blocks
    J_b=(1-2^(-b),1-2^(-b-1)), d_b=dist(J_b,1)=2^(-b-1),
and let m_b tend to infinity. In block b, create FOUR separate ordered banks of m_b rational root-offset centers z_(j,k), j=1,...,4, k=1,...,m_b. Choose them inside a fixed small bounded neighborhood such that every sum of one center from each of the four banks is different and has R_0 image strictly inside J_b.

An explicit finite construction is as follows. Choose a rational interior r_c of J_b and z0=(2-2/r_c)/4. Give bank j the digit weights L_(j,k)=k M^(j-1) for k=1,...,m_b and M=m_b+1; then sums of one label from each of the four banks are injective by their no-carry positional digits. Choose a common suitably small positive rational xi and set z_(j,k)=z0+xi L_(j,k). All the sums remain in an arbitrarily small interval about 4z0, and hence under R_0 inside J_b. Bank offsets need not coincide across j and the resulting physical roots are in four disjoint parameter neighborhoods of the four distinct reference roots.

For the m_b^4 tuples I=(k_1,k_2,k_3,k_4), take their sum T_I. In the e=0 limit the ratio nodes R_0(T_I) are distinct with positive minimum separation and positive distance to block endpoints. Choose a rational support radius delta_b less than one tenth of those distances, also less than d_b. For every sufficiently small e>0, all actual r_I=R_e(T_I) remain near the distinct limit nodes, and the radius-delta_b supports about those actual nodes are disjoint and wholly inside J_b.

For each block fix one sufficiently tiny positive rational e_b. Besides the support requirement, choose it so all the physical width values W_I from (3) satisfy
    |W_I-W_0(r_I)| <= 2^(-b) delta_b^b d_b^b.               (4)
This is possible by (3) and the fact that delta_b,d_b are fixed before taking the tilt e_b tiny. We may simultaneously enforce any further arbitrarily small bound on amplitude times any prescribed finite negative power of delta_b, since widths still converge to the same baseline while positions of the ratio nodes do not merge. This is the crucial independent control.

## 3. One fixed smooth opposing law via flat bump interpolation

Choose a fixed smooth normalized bump psi with support [-1,1] and psi(0)=1. Define
    W(r)=W_0(r)+ sum_{b,I}(W_I-W_0(r_I)) psi((r-r_I)/delta_b).
The supports are disjoint, within their own blocks. At every prescribed ratio node the actual needed W_I is matched exactly, and the law uses no independent rescaling.

The sum is locally finite away from 1. Extend its perturbation part by zero at and past 1, and elsewhere outside its supports. The k-th derivative on a block-b support is at most
    ||psi^(k)|| 2^(-b) delta_b^(b-k) d_b^b.
For b increasing and any fixed k this tends to zero faster than every power of |1-r| exactly as in the preceding flat-law theorem, since delta_b<=1 and |1-r| in J_b lies in [d_b,2d_b]. The extended sum is C-infinity with every derivative zero at r=1. This follows either by successive derivative extension and difference quotient limits, or directly from the uniform faster-than-power estimates. At every ratio node all other bumps vanish, so W agrees exactly with the needed physical width.

In choosing the e_b also make the bump amplitudes times their radius^-j uniformly sufficiently small for j=0,1,2 (or any larger prescribed finite k). The resulting W may be made arbitrarily C²-close to the positive strictly opposing, strictly convex baseline. Hence it stays positive, strictly increasing in W, strictly decreasing in W/r, and strictly convex across the entire compact domain. The same reasoning gives arbitrary closeness in any single prescribed finite C^k norm. Near both domain endpoints one can extend W using the baseline and the smooth flat extension; the domain's physical axes stay positive. This is a SINGLE fixed smooth law for all blocks and all stock sizes.

## 4. Actual quartic palette witnesses from four distinct root banks, including heavy traces

For any block b use m_b ordered two-point clusters in each of the four root-parameter banks around the centers
    t_(j,k)=T_j^0+e_b z_(j,k).
Choose a tiny common rational half-gap in z-coordinates such that within-bank clusters are disjoint, all four-bank root-sum gap intervals are disjoint, and their images by R_e stay inside J_b. This is possible because there are finitely many distinct four-bank center sums. Multiply the gap by e_b for the actual parabola t coordinate. The four banks remain disjoint and ordered because the reference roots -2,-1,1,2 are separated and e_b is tiny. Thus the actual parabola has 8m_b distinct rational stock points.

For any choice of one cluster in each bank, the actual ellipse with quartic roots equal to those four selected cluster centers is obtained from (2),(3). By the fixed-law construction its actual W agrees exactly with the required W_I at its ratio r_I, so it is genuinely permitted. Its strict negative blocks are between the selected first/second root gaps and third/fourth root gaps. All stock signs are strict, since the roots themselves lie in the gaps.

Conversely any ellipse realizing this designated trace has one root in EACH of the four selected closed gaps by the four changes of membership along the parabola order. Its quartic leading coefficient is positive, so the four roots exhaust the degree. The root sum must therefore equal -B/A=e_b T(r), and the ratio r must be in the corresponding window determined by the sum of the four physical gap parameters. Dividing their sum by e_b removes the canceling reference root sum and gives exactly the small four-bank z-sum interval. Since the R_e map is strictly increasing, these ratio windows are pairwise disjoint across designated tuples, even if the realizing ratio comes from ANYWHERE in the whole actual W law. Thus no one ratio can reproduce two different designated traces. All m_b^4 quartets (one gap per bank) are mandatory, so the palette cost is Omega(n^4).

For any fixed eta<1, choose root clusters in the first and third banks from their first small positive fraction of indices, and in the second and fourth banks from their last small positive fraction. Then the two included blocks cover at least eta times the entire stock: the omitted points lie only in the small bank prefixes/suffixes indicated by these cuts. There are still Omega_eta(m_b^4) choices. Restrict late banks to any desired fixed number m of consecutive clusters per bank to get the same lower for n=8m, add at most seven distinct stock points if needed and restrict reproduced traces back to the original stock (or adjust the heavy fraction by a tiny margin if needed). Since the J_b tend to 1, the lower holds in every initial left subinterval. The unrestricted axis-parallel VC four upper gives O(n^4) complete palette for every shape law. Hence exact quartic order.

All stock dots, necessary ratios, and actual ellipse centers and widths of these witnesses are rational if the finite root grids and e_b are rational. Their bit lengths can be very large; no small precision requirement is asserted.

## 5. Whole-law strong primal AND dual nets remain linear under the source local shape-curvature theorem

Return to the monograph's parameterization r=e^(-4s), W(r)=e^(2g(s)-2s). Thus
    g(s)=s+(1/2)ln W(e^(-4s)).
For the analytic baseline (1), on r in [3/4,1], write eta=r W_0'(r)/W_0(r). Direct differentiation gives
    g_0'=1-2 eta,
    g_0''=8[eta(1-eta)+r² W_0''(r)/W_0(r)].
Here 1/4<eta<1/2 (substitute the explicit W_0, or use the monotone affine-power inequalities), W_0>=9/2, and r²W_0''=1/(2r)<=2/3. Therefore |g_0'|<1/2 and 0<=g_0''<=2+8(2/3)/(9/2)<4. The s-domain length is ln(4/3)/4<1.

By choosing the preceding flat perturbations sufficiently small in global C² norm, the actual converted g keeps, for example, the strict bounds
    |g'|<=3/4, |g''|<=4.
It is C-infinity on a neighborhood of this compact s interval. The local curvature theorem in the source monograph, paper/geometric-transversals/chapters/05-shape-law.tex, Theorem [Curvature and the endpoint], gives both primal and dual LINEAR strong nets for a C^{2,1} law with slope budget lambda0 and curvature budget mu <= 6-(2/3)lambda0² on a compact length-at-most-one parameter interval. With lambda0=3/4 this threshold is 45/8=5.625, strictly above our curvature bound 4. All hypotheses are met uniformly for this fixed W. Hence the entire actual law on r in [3/4,1], with arbitrary centers and arbitrary point stocks (and arbitrary dual ellipse inputs), has O(R) strong-net upper bounds on both sides. A fixed scale and separated copies give the matching Omega(R) general lower. The same linear upper applies to every subfamily of this law.

Thus we have explicit mathematical separation between complete ratio/scale palette and strong hitting costs: one fixed strictly regular class can have maximum quartic mandatory scale sampling for complete finite trace reproduction, while its strong net cost is only linear for all stocks. This is not merely a consequence of the example stocks lying on a conic with low hitting complexity. It uses the source local net theorem for the WHOLE shape-law family.

## 6. Infinite-order analytic contact and exact finite witness controls

The perturbation of W against the analytic W_0 in (1) is flat at r=1. Here rW_0(r)=1/4+(5/2)r+(9/4)r² is an exactly fixed quadratic polynomial. Thus
    rW(r) - [1/4+(5/2)r+(9/4)r²]
is a nontrivial infinitely-flat member of the analytic comparison function space (after multiplying by r). It cannot vanish on any left neighborhood of 1: otherwise the fixed analytic cubic-palette theorem would hold there for W_0, contrary to the arbitrarily large quartic mandatory stocks within that neighborhood. This is a precise failure of the C-infinity finite-type sufficient condition in the preceding analytic result. The constructed W is not analytic at r=1. No claim is made that local strong-net curvature regularity forces or precludes this flat complete-palette mechanism: here those two properties coexist.

A standard-library Fraction replay uses four separated blocks with indices 2,5,10,20, each with four actual root banks around (-2,-1,1,2). It verifies all rational ratio-node separations and support interval disjointness from their e=0 limits, checks every width perturbation against the exact baseline (1), the exact flat amplitude target (4) and extra C^1/C² smallness margins, then verifies all forced four-root-sum windows and all corresponding actual stock incidences on their true tilted-parabola stock. The finite width and center calculations are exact rational; the infinite flat-law and strong-net conclusions use the analytic proof plus the stated monograph theorem.

Replay exit 0: four rational block banks with 24,32,40,32 sites; 1,218 exact interpolation/support/amplitude nodes and mandatory disjoint sum windows, 43,328 exact strict physical stock incidence signs, and 705 designated traces of at least half-stock size. The smallest tilt used exponent 1,221 and stock-coordinate bit length reached 3,784 in block 20, deliberately permitting the extremely flat interpolation. Each actual width was checked against the baseline and the two additional bounds |amplitude|<=delta/1000 and |amplitude|<=delta²/100000. The single infinite smooth function and local linear-net property are established by the analytic construction and source theorem, not by extrapolating finite precision.
