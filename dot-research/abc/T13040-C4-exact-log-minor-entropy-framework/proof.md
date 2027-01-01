# C4: exact positive log-minor relaxation for complete strict eight-site dual-metric cover

This is the geometric and arithmetic core, independent of numerical optimizers. It is a necessary relaxation, not a claimed sufficient characterization. Global numerical exclusion follows only after a separate complete exact dual cover of every orientation and axis-order case. The initial exact physical controls are three previously published strict complete rational stocks (classes 2,3,4). They verify the literal positive identities, not just an objective value.

## 1. Reduction to real signed minors and projection orders

Use the original C4 definition: two fixed coaxial ellipses, with independent translations and positive uniform scaling; relative axis-ratio contrast g>1. In principal coordinates their squared quadratic forms, up to positive scalar, are diag(1,rho_0), diag(1,rho_1), where 0<rho_0<rho_1 and g=sqrt(rho_1/rho_0). A complete pair cover has a strict witness for every pair, so it has no three collinear sites. The finitely many witnesses persist under a sufficiently small coordinate perturbation, keeping g itself unchanged. We may require all eight x coordinates and all eight y coordinates distinct.

Let A(i,j,k)=det[1,x,y], U(i,j,k,l)=det[x,y,x²,1], V(i,j,k,l)=det[x,y,y²,1], and W(i,j,k,l,m)=det[1,x,y,x²,y²], always in the stated row order. For each crossing chord pair e=(a,b), f=(c,d) with a common strict interior intersection z, write z=(1-t)a+tb=(1-s)c+sd. A quadratic-form ellipse witness has power polynomial p↦pᵀQp+linear(p)+constant. If its trace is e, interpolation on e is strictly smaller than interpolation on f; after subtracting, the affine part and the common quadratic value at z cancel. Thus
  t(1-t) Q(b-a) < s(1-s) Q(d-c).
A witness for f reverses this. Each crossing graph is therefore bipartite and, with two metrics, the two crossed edges must use opposite metrics. The rank-one difference in x² and y² has opposite signs, and the genuine crossing wall tau=-U/V=|U|/|V| lies strictly between rho_0 and rho_1. For a nonconvex quartet the interior point is a strict convex combination of the three others. Jensen for either x² or y² is strict (three noncollinear outer sites cannot all have the same coordinate); hence the common rank-one determinant sign is fixed by the triangle orientation and row permutation. This is the earlier rank-one sign theorem, here directly from real convexity.

We use the complete T6595 eight-site orientation atlas (seven classes, 1,644 admissible projection words, complete modulo relabeling and reflection), the specific chart representatives in T2260/T6150 (11259033427116627, 28099140433384273, 562937067976513, 3588788773021710, 30328992650626643, 27021617719842801, 30394929302078209), and the exact T2260 rank-one axis-order necessities. Orientation bits use triples sorted by (last label, first label), then lexicographic tie, as in those packets. Each representative's crossing graph is connected after omitting isolated edges, so the signs of U,V are forced up to exchanging the two axes. A 90-degree coordinate rotation exchanges U,V without changing the oriented atlas word (the simultaneous permutation and sign of the first two determinant columns cancel). Simultaneous x,y reversal preserves all signed minors U,V and can impose x-order X[0]<X[-1] in label value. No assertion that every remaining chart represents physical sites is needed.

The necessary axis-order enumeration is explicit in model.py. For a coordinate ordering with x_a<x_b<x_c<x_d, the second divided differences of y on the four omitted-node triples are monotone under the sign of the third divided difference. More precisely f[Q\{i}]-f[Q\{j}]=(x_j-x_i)f[Q]. Five-node third divided differences in omission order are evaluations of an affine function of the sum of the retained nodes, by polynomial interpolation through those five nodes, hence their nonzero signs change at most once. These facts apply to y order too (both oriented determinant signs reverse under exchange of x,y). For fixed x ordering, the sign of A on a triple with the middle y-value greater than both others cannot be positive, nor negative when less than both. Axis order sign filters yield exactly 119,119,119,119,221,180,180 pairs across the seven classes (1,057 total). These are the known necessary filters; the new contribution is the following coupled magnitude system.

## 2. Logarithmic magnitude variables

Use unrestricted real variables for logs of all 28 absolute nonzero x-gaps and y-gaps, 56 area minors A, 70 each U,V, 56 W, and 70 auxiliary chord-cross determinants R (only the convex quartet coordinates are used). Three more variables are gamma,L,H. On a physical stock set L=log rho_0, H=log rho_1, gamma=log g. Then for each crossing quartet
  L <= log|U|-log|V| <= H, and H-L <= 2 gamma.
No negative wall is subjected to this positive-root cap. Any feasible stock gives these variables literally. The signed minors themselves are never guessed by an optimizer.

All W are nonzero with forced signs, by the T6150 Schur identity
  A(S) W(S,a,b) = U(S,a)V(S,b) - U(S,b)V(S,a)
for each ordered triple S and complementary a,b. Eliminate affine columns in the five-row matrix. The U,V conventions both differ from [1,x,y,x²] and [1,x,y,y²] by the same sign, so it cancels. For each five-set across each atlas representative at least one such difference has opposite product signs, forcing the W sign, and all such choices agree (direct finite replay). Thus no log of zero is taken. All remaining signs follow row permutation.

## 3. The new simultaneous family of positive three-term identities

Every term below is a signed Laurent monomial in the actual strictly positive magnitudes. Every identity is signed T1+T2+T3=0; signs are known. The unique sign minority term equals the sum of the other two magnitudes. If all signs were equal, the chart would itself be impossible. For each axis-order case model.py regenerates every identity without numerical geometry.

(a) Gap and area: for a<b<c in a coordinate order, gap_ac=gap_ab+gap_bc. For each anchor a of each triangle, A(a,b,c)=(x_b-x_a)(y_c-y_a)-(x_c-x_a)(y_b-y_a). Use all three anchors; signs are determined by axis orders.

(b) Full second divided-difference magnitude relation: in any x-ordered quartet Q=(a,b,c,d), put Vand_J(x)=product of the positive x gaps within its ordered row subset. For any omitted index i<j,
   A(Q without i)/Vand_(Q without i)(x)
     - A(Q without j)/Vand_(Q without j)(x)
      = (x_j-x_i) U(Q)/Vand_Q(x).
Indeed A/Vand is the second divided difference of y, and U/Vand is the third (the column permutation [x,y,x²,1] relative to [1,x,x²,y] is even). The difference identity follows directly from the unique cubic interpolant on the quartet: its second divided difference has linear dependence on the retained-node sum, with slope its cubic coefficient. The same displayed relation with y and V holds: for y-sorted rows the second divided difference of x equals -A/Vand(y) and the third equals -V/Vand(y); the signs cancel. Use all six omitted-node pairs in every quartet, not just consecutive comparisons, and both axes. This is a genuine magnitude strengthening of the prior axis-order sign filter.

(c) Full rank-5 mixed Schur identities as above, all ten triples for each five-set.

(d) All three-term Plücker identities separately for A,U,V,W of ranks 3,4,4,5. For any ordered common prefix S of length rank-2 and distinct a,b,c,d outside it,
  P(S,a,b)P(S,c,d)-P(S,a,c)P(S,b,d)+P(S,a,d)P(S,b,c)=0.
These are literal maximal minors of a real rank-r column matrix. The uniform determinant signs from U,V conventions appear twice and cancel.

(e) All nested column-space incidence identities for A⊂U, A⊂V, U⊂W, V⊂W. For rank r of P, rank r+1 of Q, common prefix S of length r-1 and distinct a,b,c,
  P(S,a) Q(S,b,c)-P(S,b) Q(S,a,c)+P(S,c) Q(S,a,b)=0.
To verify, project the evaluation rows modulo the shared r-1 row constraints on each nested column space. On the smaller column space only a one-dimensional quotient remains, while on the larger a two-dimensional quotient remains; the three-term 1×2 incidence determinant is identically zero. Alternatively apply ordinary Laplace expansion after an invertible basis change making the prefix rows canonical in the common columns. Its proof is homogeneous, and the constant column permutation signs cancel. Matrices of ranks hold by the actual nonzero minors above.

(f) Actual crossing-chord power identities. For e=(a,b) in the lower-rho color and f=(c,d) in the higher-rho color, let R=|(b-a)×(d-c)|>0. It equals both |A(a,b,c)|+|A(a,b,d)| and |A(c,d,a)|+|A(c,d,b)|. This follows by opposite sides of the two crossing lines. Write p=|A(c,d,a)A(c,d,b)|, q=|A(a,b,c)A(a,b,d)|. Then, in terms of the chord gaps e and f,
    R |U| = q (x_f gap)^2 - p (x_e gap)^2,
    R |V| = p (y_e gap)^2 - q (y_f gap)^2.
The first difference positive follows from low-rho choice; the second follows from high-rho choice. In detail, t(1-t)=p/R², s(1-s)=q/R². The affine-dependence row vector giving the signed 4×4 determinant has normalization R, so the determinant is (up to sign) R times the difference of the two chord quadratic interpolates. Multiplying by R yields the displayed absolute pure-coordinate difference. Both R area-sum identities and the two difference identities are included for each crossing quartet. The actual true determinant signs and all these products are independently checked on the published rational stocks.

## 4. Universal exact entropy rows and certified duals

If positive A=B+C, logs a,b,c satisfy a=log(exp b+exp c). Weighted AM-GM, with lambda=p/q in (0,1), gives
   p b + (q-p)c - q a <= -q H(p/q),
where H(lambda)=-lambda log lambda-(1-lambda)log(1-lambda). Also b-a<=0, c-a<=0. Use p/q=1/2,1/4,3/4. Exact rational sufficient constants are 2H(1/2)>1386294/10^6 and 4H(1/4)=4H(3/4)>2249340/10^6. The first follows from ln2, the second from ln(256/27); the checker uses the positive atanh expansion ln x=2Σ r^(2k+1)/(2k+1), r=(x-1)/(x+1), plus its exact geometric remainder bound. No interval or boundedness assumption on any log variable is needed. Every row has integer coefficient vector and rational right side (denominator 10^6). The optimizer is untrusted and can only propose positive rational weights.

A certified lower bound is a finite list of nonnegative row coefficients lambda_i whose exact weighted sum of left-hand vectors is -e_gamma on ALL 381 variable coordinates, not merely on a floating subset. Then
   gamma >= -sum lambda_i b_i.
Because the original variables are genuinely unbounded logs, zero coefficient on all nuisance coordinates is checked exactly, with no interval patch or implicit an extra constraint. A common positive integer denominator encodes rational weights, and all numerator signs and row indices are checked. If the right side is strictly above an independently upper-bounded log G, no physical stock of that case can have g<=G. The same certificate covers another necessary axis order exactly when every selected affine row is literally in that case's regenerated row bank. Thus a full finite cover of the 1,057 axis-order pairs would yield a global C4 lower bound, not a fixed-stock bound. If such a full certificate list is absent, no numeric global claim follows from this framework alone.

## 5. Native controls

The standalone model.py contains the exact row-generation and positive identities, with the original T2260 axis-order enumeration logic. It uses Python standard library only. Run with the archived three actual rational stocks final-exact-witnesses.json:
   python3 -B model.py final-exact-witnesses.json
It computes actual determinants directly by permutation expansion on the rational coordinates and checks signs, then evaluates each full signed Laurent monomial identity from exact fractions and compares every positive wall to the actual chosen endpoint coefficients. A separate final certificate reader can independently replay all order-pair cover records after they are frozen.

The new method uses no angle-grid approximation or coordinate optimization in its proof. The combination of rank-one divided-difference magnitudes, real crossing powers, pure and mixed Grassmann–Plücker laws, and finite entropy tangents is the new structure. Numerical LP objectives and potential stronger bounds are exploratory until complete exact rational dual coverage.
