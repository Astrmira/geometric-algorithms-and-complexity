# Scale-free centered/virtual disk counting using min-side dyadic pair weight

This genuinely removes the old nearest-bank vs trace-size comparison rho_p>=D_A N^{-delta_s}. Good hits may each be selected from a tiny microcloud whose nearest-bank radius is arbitrarily small compared with the good trace's own diameter.

**Theorem.** Fix c,C>0 and any requested excess epsilon0>0. There are fixed small positive exponents delta',delta=4delta', and overlap/dispersion constants zeta,mu>0. In the actual centered or admissible virtual-disk model of the two previous packets, let xi=N^{-delta}, omega=N^{-delta'}. Consider k-uniform true ball traces with k=Theta(ln N) and pairwise intersection <=zeta k. In every trace choose admissible good labels G_A of size >=ck with diameter D_A>0, and assume just
\[
 \Pr_{p,q\sim {\rm Uniform}(G_A)}
       (||p-q||<\omega D_A)\le\mu .                    \tag{1}
\]
Then their number is O(N^{1+epsilon0}), independent of all absolute precision and spread. There is **no lower bound on rho_p/D_A**; the only local scale prerequisite remains the original geometric disk condition r_p/(alpha_p rho_p)<=xi and, for virtual disks, their near-contact/curvature-compatible (or one-sided) admissibility.

For point-pair codegree lambda, greedily color into O((1+lambda)k^2) overlap-one classes as before. Furthermore in an overlap-one class the same proof works if G_A has just sufficiently large **constant** cardinality g0 rather than a constant fraction of k, and satisfies (1); choose g0 depending on the desired exponent and all fixed constants. This follows because the order sample requires small *relative overlap on the chosen marks*, not proportionality of G_A to the full trace. The deep/shallow auxiliary halfspace subtrace count still uses the original k=Theta(ln N).

Thus single good labels in arbitrarily tiny, far-separated neighbor clouds are covered if their chosen hits are dispersed at their own scale and possess the admissible disks. The remaining cases include truly scale-concentrated chosen good hits with no large-enough dispersed subset, and the nonadmissible displaced/nonplanar local geometry. No unrestricted free C2 conclusion is made.

## 1. A bit-free minimum-side weight pair cover

We give the new combinatorial-geometric lemma independently. In fixed dimension d, use standard aligned dyadic cubes of side L=2^j for all integer j, assigning boundary points consistently. For every distinct point pair p,q, take the **largest** dyadic side L at which their occupied cubes A_box,B_box have
\[
 \operatorname{dist}(A_{\rm box},B_{\rm box})\ge s L
\]
with a fixed separation s>=1 (e.g. s=4). Such a level exists since distinct points separate eventually, and very large levels fail. Separation is monotone with refinement since subcubes' distance cannot decrease while side decreases. At the chosen level their parent cubes of side 2L fail the criterion. In particular every cross-pair distance of the corresponding occupied label sets A,B obeys
\[
 sL\ \le\ ||p-q||\ <\ (2s+4\sqrt d)L .                 \tag{2}
\]
The upper bound follows from parent-box distance <2sL and the two parent diameters each <=2 sqrt(d)L. If two labels belong to this same pair of occupied cubes, their parent cubes are also the same, so they have exactly this first separation level. Thus these occupied cube pairs are a disjoint biclique cover of all point pairs, even when many unary geometric scales occur.

**Lemma.** The sum of the smaller cardinality sides of this pair cover is O_{d,s}(N(1+ln N)), independent of the spread.

Proof: first prove a hereditary cardinality bound. For any subset S of the labels, the number of original dyadic pairs with both sides meeting S is O_{d,s}(|S|). Use a standard Euclidean well-separated pair decomposition of S at a **fixed** separation constant (Callahan--Kosaraju, e.g. the usual theorem of O_d(|S|) pairs with maximum diameters <= min cross-distance). For one such WSPD pair X,Y put D0=dist(X,Y)>0, and suppose max diameters <=D0. All its cross distances are in [D0,3D0]. By (2), every original first-separated pair containing any of these cross-pairs has its dyadic side in
\[
 [D0/(2s+4\sqrt d),\ 3D0/s].
\]
This is a constant length range of dyadic levels (depending only on d,s). At any of these levels each of X,Y meets at most O_{d,s}(1) dyadic cubes, since each has diameter <=D0 and the side is >= a fixed constant times D0. Thus a single standard sample WSPD pair can touch only O_{d,s}(1) original first-separated dyadic pairs. Every original pair whose two sides meet S contains a cross-pair of S in some sample WSPD pair. Summing proves the hereditary bound. This argument does not assume that an arbitrary WSPD restricted to a subset stays small; it proves precisely the needed property for the *first-separated dyadic cover*. The standard WSPD theorem is the sole cited input here (P. Callahan and S.R. Kosaraju, *A decomposition of multidimensional point sets with applications to k-nearest-neighbors and n-body potential fields*, JACM 42(1), 1995).

For any integer t>=1, independently sample each original label with probability 1/t. For an original pair whose two disjoint sides each have at least t labels the probability that both sides survive is at least (1-e^{-1})^2 (at t=1 it is one). Expected total surviving original pairs is O(N/t) by the hereditary bound. Therefore the number of original pairs with min(|A|,|B|)>=t is O(N/t). Sum over t=1,...,N to obtain
\[
                   \sum_{(A,B)}\min(|A|,|B|)
                           =O(N(1+\ln N)).             \tag{3}
\]
In particular this is a *smaller cardinality side* weight. The sum of both side sizes may be quadratic (and the replay deliberately includes exponential-spread stocks exposing the imbalance). No claim that a full-weight well-separated decomposition is always near-linear is made.

We orient each pair from its smaller cardinality side to larger, breaking ties canonically. This orients every unordered stock label pair once, according to its disjoint biclique.

## 2. Recovering the local-size code without any rho_p/D comparison

Call a pair of marks in G_A far if its physical distance is >=omega D_A. A mark p is chargeable if it is the smaller-side endpoint of at least one such far pair to another chosen mark of this trace, in the above fixed stock cover. The nonchargeable subset has no far pair inside it: for any such pair one endpoint would be in the smaller side. Uniform independent draws in that subset are all close, including repetitions. By (1), the number of nonchargeable labels is <=sqrt(mu)|G_A|. Thus retain a new good subset G'_A of chargeable marks, of size >=(1-sqrt(mu))|G_A|>=|G_A|/2 for small mu. The original diameter D_A is kept. The close-pair probability on the retained subset is <=4mu.

As in the prior scale-comparable proof, choose a dyadic D with D<=D_A<2D, and a common grid-corner origin x0 within O(D) of all marks (take the lower grid corner containing any good mark). The normalized coordinates u=(p-x0)/D lie in a fixed bounded box. For a retained p there exists some far pair to q in G_A with p on the smaller side of its original dyadic pair of side L. By (2),
\[
  sL\le ||p-q|| \le D_A\le \omega^{-1}||p-q||
           <\omega^{-1}(2s+4\sqrt d)L.
\]
Therefore for this fixed original pair membership the exponent of D has at most O(1+ln(1/omega)) possibilities. For each exponent, the grid origin x0 is among O(1) lattice corners within O(D) of p. Charge the possible (D,x0) group memberships at p to all original pairs which contain p on their smaller side. Summing over **all labels**, by (3),
\[
 \sum_p \#\{(D,x_0)\text{ usable at chargeable }p\}
      =O(N(1+\ln N)(1+\ln(1/\omega)))=O(N\ln^2 N)       \tag{4}
\]
for omega=N^{-delta'}. This amortized code bound is sufficient for summing the later marked-stock groups; no per-point bound in terms of its individual rho_p is needed. Importantly every old use of rho_p<=D_A still holds: an uncharged good p has every other good hit outside its fixed nearest bank, at distance at least rho_p. The new proof removes the *opposite* bound rho_p>=D_A N^{-delta_s}.

We do not give every conceivable (D,x0) code for every good mark; only the chargeable marks used by the final count need codes. The discarded nonchargeable mass is controlled by the exact close-pair probability.

## 3. True ball parameter comparison is unchanged

For explicit hypotheses and derivations of the local geometry, use the earlier `c2_centered_disk_parameter_group_and_spherical_dispersion`, `c2_neighbor_scale_comparable_trace_dispersion`, and `c2_virtual_disk_near_contact_and_deep_shallow_grouping` packets. Recall their key exact inequalities:
- fixed actual p has bank-miss radius rho_p, a virtual center o_p within r_p, disk spread alpha_p, and r_p/(alpha_p rho_p)<=xi;
- for each admissible incoming ball, L=||c-o_p||>=rho_p/4, the signed virtual power has ||g(o_p)|| (absolute value) <=C' r_p^2 and tangential inward normal component <=C' r_p/(alpha_p L);
- for equal k-uniform distinct traces at one fixed actual p and same virtual normal sign, all L's have relative spread O_C(xi), by the exact nesting proof; these bounds do not require rho_p/D_A comparable.

These hold for the genuine centered disk (o_p=p) and for the admissible virtual near-contact/curvature-matched or one-sided geometry. Their proofs use actual bank misses and actual query powers. In particular for fixed p and radius dyadic exponent, the center/radius mesh at relative scale xi has O_C(1) options per p, two signs included.

When R_A<=100 D_A (macrospherical), apply that earlier common sphere-shell grouping and finite-projection count directly. Actual p margins in the virtual version satisfy g(p)=O_C(r_p^2+Rr_p), giving fixed shell error O_C(xi); the centered case is easier. The relative-distance criterion (1) is adequate for separated triple estimates on the shell, since distances >=omega D_A are >=(omega/100)R_A. The proof needs only a high probability of separated triples and a chosen mark-set size with small relative overlap, not a bound on individual nearest banks. Thus its O(N^{1+epsilon0}) count holds in this regime, with constants adjusted for the factor 100.

For R_A>100 D_A (arbitrarily flat), use the local D,x0 group of Section 2 and choose the coordinate axis/ sign of maximum center coordinate c'_z>0. The common coordinates u=(p-x0)/D put all good labels in a fixed box and all normalized virtual centers within O(xi) of those labels. The true ball test is
\[
 f_A(u)=z-\alpha_A x-\beta_A y-\lambda_A||u||^2-\tau_A>0,
 \qquad \lambda_A=1/(2c'_z)>0 .
\]
The preceding virtual/centered comparison gives for two admissible queries at fixed mark p in the same local-size, axis, and normal-sign group
\[
 c'_B=q c'_A+O_C(\xi),\quad q=1+O_C(\xi),
\]
relative change O_C(xi) in lambda, and absolute changes O_C(xi lambda_A) in slopes and offset. The actual vertex of the comparison is the fixed virtual o_p, not a substituted mark. The critical error bound uses only r_p/alpha_p<=xi rho_p<=xi D_A and ||o_p-p||<=r_p, not any lower comparison with D_A. Hence defining common query groups by the dyadic curvature lambda0 and grid meshes xi lambda0 on these four coefficients allows O_C(1) options per fixed p and local-size code. Six axis choices and two normal signs cost constant factors. Consequently if P_J is the stock of chargeable good marks belonging to group J, (4) gives
\[
                       \sum_J|P_J|=O_C(N\ln^2N).       \tag{5}
\]
There is no loss from arbitrary scale spread across groups. Match the constants in the group proxy (lambda_hat>0 and comparable to lambda0), exactly as in the earlier proof.

## 4. Virtual deep labels and dispersed shallow triples

In the flat case, let lambda_plus be the upper curvature endpoint of the common mesh. The common 3D lift u -> (x,y,z-lambda_plus||u||^2) turns each query's stricter halfspace
\[
 z-\lambda_+||u||^2-\alpha_Ax-\beta_Ay-\tau_A>0
\]
into an actual subset of ball hits. Its containment property holds on all of P_J, not only the current query's marks. All actual good marks with f_A(u)>C_0 xi lambda0 are included, where C_0 dominates ||u||² in the bounded box. Call them deep. If at least half of G'_A is deep, this supplies a true subset halfspace trace of size >=c k/4 and <=k (or >=g0/4 in the constant-subset variant). Distinct columns have distinct such subtraces by our small pair overlap (choose zeta<c/4, or overlap one and g0>4). The standard shallow halfspace trace count in 3D is O(|P_J| k²), see main note 44 Equation (3). By (5), all deep-heavy columns contribute only O_C(N k² ln² N), near-linear for critical k=Theta(ln N). This treatment is essential in the virtual model, since an actual p can be deep despite its virtual anchor being essentially on the sphere.

Otherwise retain at least half of G'_A shallow labels. Compared to original G_A this retains at least 1/4 of the labels, so their close-pair probability relative to the *same original D_A* is at most 16mu. The common affine transform from the preceding proof uses
\[
 V=(z-\widehat\alpha x-\widehat\beta y-\widehat\tau)/\widehat\lambda,
       \qquad Y=(x,y,V).
\]
On these actual shallow labels, the true power margin and mesh ensure V=||u||²+O_C(xi). Its inverse u=(x,y,alpha_hat x+beta_hat y+tau_hat+lambda_hat V) has uniformly bounded Lipschitz norm in differences. On bounded marked stock the forward metric inequality is ||Y_i-Y_j||<=C||u_i-u_j||+O_C(xi).
 
For any triple of labels whose physical pair distances are all >=omega D_A, its original normalized pair distances are >=omega, and the transformed pair distances are at least a constant times omega. The exact variance argument of the earlier scale-comparable proof now applies to **such separated triples**: take the longest transformed edge of length l, with the third analogue interpolated at parameter a and height deviation h. Either h is already >=c omega or both a l,(1-a)l >=c omega. The forward inequality with xi=o(omega) gives ||u_1-u_3||>=c'l. Subtract interpolated V scores to get
\[
 a(1-a)||u_1-u_3||^2\le C(h+\xi)
\]
by the squared-norm variance identity and bounded inverse Lipschitz norm. Its left side is >=c''omega², so h>=c'''omega² for xi=o(omega²); the area is >=c omega³. The fraction of bad triples on the retained shallow subset is at most 3*16mu. This supplies the same projection argument as before; all-triple separation was never necessary. It is the chosen **good hits' own mutual dispersion**, not an artificial comparison to rho_p, that matters.

Choose eta sufficiently small for a=1/(1-h_2(20eta))<1+epsilon0/4, and mu so small that 50mu<(\eta/4)^3. A fixed finite list of projection directions, using the belt probability on the sphere for each triangle's normal, gives one direction per trace in which no strip of radius h=c_mu omega³ contains eta/4 of its shallow marks. Sample K=K(eta) actual marks by constant-error VC approximation to all other actual ball traces and such strips. Quantization into color-coordinate bins of mesh h/100 then has O(omega^{-6K}) choices. The overlap fraction on the shallow sample is small by taking zeta <=c eta/16 in the proportional theorem, or taking g0 large in the overlap-one constant-subset theorem. Apply the earlier bit-free rank-balanced projected order lemma on each common affine group and color code; the strict affine separability is for actual ball labels, unchanged by this affine coordinate map. Summing via (5) gives
\[
 M_{\rm shallow}
 \le O(\omega^{-6K}) \sum_J O(|P_J|^a)
 \le O\big(N^{a+6K\delta'}\ln^{2a}N\big).
\]
Choose delta' sufficiently small that 6K delta'<=epsilon0/4 and delta=4delta'. All error/dispersion inequalities are satisfied. Together with the deep and macro counts this is O(N^{1+epsilon0}) for the stated constants. For the constant-subset version the same proofs require only enough marks for the constant-error approximation and enough deep marks to distinguish halfspace subsets; choose g0 accordingly. The pair-codegree coloring uses the actual original k-size trace and does not alter nesting or the disk geometry.

## 5. Controls and scope

The exact companion replay implements first-separated dyadic pairs on arbitrary-precision rational stocks. It verifies pair-label uniqueness, actual biclique product identities and minimum-side weights, including stocks with exponential spread where the large-side weights are much larger, and two far separated dense clouds with a nontrivial heavy pair (min-side >=8). It includes deterministic surviving subset counts as controls of the hereditary argument; the proof of that bound itself uses the standard sample WSPD theorem above.

The two most informative real controls are radius lengths 2^180 and 2^500 with ten actual good marks separated across a cap of diameter about 9 while each nearest-eight bank has scale rho>=2^-240 and virtual disk scale r=2^-290. The first is centered at the actual hit, the second uses a displaced center with the actual hit inward by r/4, so all actual marks are deep at the latter enormous radius. The replay computes actual nearest bank membership (no other stock marks in those banks), actual strict ball powers, tangent-plane disk witness radius and far-pair smaller-side labels. The relative nearest-bank scale here is arbitrarily tiny given increasing exponents, so the previous rho_p>=D_A N^-delta_s premise fails dramatically. All distinct good pairs are dispersed at the tested trace-relative scale, 9/10 good labels are chargeable, and their common D code is independently checked from the far-pair separation length. The exact flat graph identity and stricter-halfspace subset are also checked; the centered marks have zero deep count, while the displaced stock has all ten deep. These are physical ingredient controls, not a finite family claiming to meet all asymptotic error constants.

The new smaller-cardinality weight mechanism directly addresses the outstanding local-size code cost for the one-selected-hit-per-tiny-cloud regime. For a family of polynomially large average degree it now yields the necessary alternative that most columns cannot have even a sufficiently large constant-size dispersed subset of admissible good labels, or they have nonadmissible disk geometry, after the overlap-one coloring as stated. It does not exclude scale-lacunary hit chains with no such subset, as a set of exponentially separated radii can indeed be concentrated relative to the diameter of every large subset. Nor does it establish invisible-neighbor-disk admissibility for generic free stock. Those remaining regimes are distinct and must not be claimed resolved.
