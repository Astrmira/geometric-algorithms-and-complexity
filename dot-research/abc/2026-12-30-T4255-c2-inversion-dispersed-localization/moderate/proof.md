# Two precision-free localizations: wide three-dimensional stocks and arbitrary dispersed stocks of polynomial normalized radius

These extend the new projected-order and global light-edge scale-ownership theorems to actual free ball rows **without any common anchor**. The first result covers locally wide marker stocks with arbitrary ball radius. The second covers even thin-line-concentrated markers if the physical radius relative to their local cube is bounded by a fixed power of the coding parameter F. Neither demands coordinate bit bounds. Rows without a dispersed local cube, and thin shallow local stocks of extremely large normalized radius, remain genuine gaps.

Throughout N≤n labels, M≤n^C distinct actual open-ball rows, true point-pair codegree fixed λ; one may use the standard polylog-loss greedy thinning when original row sizes are polylogarithmic to obtain row intersections at most one. The common projected-order theorem uses fixed overlap fraction η and a sufficiently large fixed number of distinct marks. We allow marker counts within a fixed finite interval of sufficiently large integers, adding their count to each group code. All constants, including this interval, may depend on a fixed target ε>0. Let \(F\) be comparable to \(n^\delta\), with δ chosen sufficiently small after all those constants and other fixed exponents.

We use global light-edge ownership from `c2_precision_free_dyadic_scale_ownership`: if the initial local stock is contained in a cube of physical side D, and each cube of side \(D/F^A\) contains at most β times its markers (β small fixed), then choose one of 27 globally nested adjacent grids and cell C with side S between 3D and 6D containing them. Remove at most β fraction of the marks on the global heavy depth-\(O_A(\log F)\) descendant. Every retained physical label determines only \(O_A(\log F\log n)\) possible cell codes C, including position and metric scale. Normalize C affinely to \([0,1)^3\). Any further selection among retained marks preserves this coding bound.

## 1. Wide local stocks need no ball-curvature coding

Suppose an original row has sufficiently many fixed local marks in a cube of side D with at most an \(\alpha\)-fraction of them in the \(D F^{-3}\)-neighborhood of **any** physical affine line. Here \(\alpha\) is a sufficiently small fixed number compared to the eventual projected dispersion η. This condition implies the needed small-cube dispersion at scale \(D/F^4\), since a tiny cube is contained in the neighborhood of a line through it. Apply scale ownership and retain the constant fraction. In common normalized C coordinates the following triple calculation is uniform; the only loss in proportions is a fixed factor from retaining marks.

For a pair of distinct marks p,q, either their physical separation was at least \(D F^{-3}\), or q lies in such a tube about any line through p, of which at most an \(\alpha\)-fraction of all marks exist. For a pair at least that far apart, at most an \(\alpha\)-fraction of third points lies within \(D F^{-3}\) of their joining line. Thus all but \(O(\alpha K^3)\) ordered triples (with K the retained count; repeated labels harmlessly included among bad pairs) have actual normalized parallelogram area
\[
\|(q-p)\times(r-p)\|\ge c F^{-6}.
\tag{1}
\]
For a unit normal n to the intended projection plane, the projected signed area is the dot product of n with this cross product. For uniform n on \(S^2\), the fraction with \(|n\cdot v|\le u\|v\|\) is exactly u for \(0\le u\le1\). Hence on good triples in (1), the proportion with projected absolute area at most \(C_1 F^{-12}\) is \(O(F^{-6})\).

We may use **one of a fixed finite set of projection normals**, depending on η but not on F or n. Indeed take a spherical \(\nu\)-net with \(\nu\ll\eta^3\). For a continuously uniform normal round to its nearest net element. If the rounded normal projects a good triple to small area, the unrounded dot product has normalized magnitude at most \(O(F^{-6})+\nu\). Averaging over the unrounded normal and over triples shows that at least one net direction has at most \(O(\alpha+\nu+F^{-6})K^3\) small projected triples. Choose \(\alpha,\nu\) sufficiently small in η, then F large.

All actual projected locations are in a fixed bounded region. If a line neighborhood of width, say, \(2 F^{-12}\) contained \(\eta K\) projected marks, for K sufficiently large it would contain \(\Omega(\eta^3K^3)\) ordered distinct triples, each with area \(O(F^{-12})\) (bound their tangential spans by constant and perpendicular spans by width). Choosing C_1 large enough for this bound contradicts the preceding estimate. Hence the actual 2D projection is dispersed, and rounding its K marks to a fixed mesh \(cF^{-60}\) still leaves at most ηK color centers in every \(F^{-12}\)-line neighborhood (use slightly stricter constants if needed).

Complete the chosen orthogonal projection to a common affine 3D coordinate chart. It preserves true pairwise exclusive separation, and the unrestricted real height entropy theorem applies. Group code J consists of ownership cell C, fixed projection direction choice, K, and the K rounded 2D color centers. Conditional on any eventual selected mark P the cell code is \(O(\log F\log n)\) possibilities, the direction and K have constant possibilities, and the rounded list has \(F^{O(K)}\) choices. The projected-order theorem chooses its final equal-sized marked subset *inside each group*; ownership and the initial geometric assumptions apply to its full preselection. Hence
\[
H(J\mid P)=O(K_{\max}\log F+\log\log n).
\]
Uniform original row I and its uniformly selected mark-color (P,G) give
\[
\log M\le \log(NK_{\max})+O(K_{\max}\log F+\log\log n)+\zeta\log M
\]
by the depth-independent entropy theorem, where ζ is arbitrarily small via the fixed overlap and dispersion constants. Choose ζ, then the finite marker/direction constants, then δ small enough. This proves \(M\le n^{1+\varepsilon}\) for the locally wide class, including rows at arbitrary physical radii and arbitrary coordinate spread. The proof does not use physical shallow powers or any group radius code.

## 2. All sufficiently dispersed local stocks at moderate normalized radius

Fix C_0≥0. Suppose every row furnishes an initial local mark stock of some sufficiently large fixed size K' in a cube of physical side D with:
* any coordinate cube of side \(D/F\) contains at most β K' of its marks, for a sufficiently small fixed β;
* its actual ball radius is at most \(D F^{C_0}\).

No tube dispersion is assumed. We show the same near-linear row count for this class.

The constant hierarchy can be chosen as follows. First choose target ζ (eventually in ε) and the small projected-overlap/dispersion η. Choose very small \(\alpha\ll\eta^3\) for the wide threshold, and then \(\beta\ll \alpha\eta,\eta^3\). Choose initial K' fixed sufficiently large that every constant-fraction subset used below still has enough marks for all projected triple and entropy arguments, and \(\eta K\ge1\) for its count K. Constants in all group list lengths are then fixed. The actual choice of F exponent δ is last.

Apply cube ownership now with A=1, retaining all marks outside its heavy fine cell. In normalized coordinates, the center c of the true ball has norm at most \(C(1+F^{C_0})\) since a retained hit lies in the bounded cell; its radius is also bounded by this quantity. The true normalized positive-power form is
\[
g(x)=A+2c\cdot x-\|x\|^2,\qquad A=r^2-\|c\|^2 .
\tag{2}
\]
Thus A has magnitude at most \(F^{O(C_0+1)}\). This is normalized **physical power**, not a squared-distance surrogate after anisotropic projection. All mark power inequalities below refer to (2).

### 2.1 Deep or rounded-subtrace case

Call a retained mark deep if \(g(x)\ge F^{-6}\). If at least half the retained marks are deep, round c to a fixed grid of absolute accuracy \(c_2 F^{-8}\), giving c_q, and round A downward to a grid value A_q ensuring
\[
A_q+2c_q\cdot x-\|x\|^2\le g(x),\qquad
g(x)-(A_q+2c_q\cdot x-\|x\|^2)\le F^{-6}/2
\]
for every x in C, using the fixed diameter bound on normalized coordinates. Explicitly subtract \(2\sup_{x\in C}\|x\|\|c-c_q\|\) before flooring A to a grid of mesh \(c_2 F^{-8}\), or use a common upper bound for the rounding error; choose F large and c_2 fixed small. The quantized power is only a filtering subtrace, not a claim that the entire original trace is preserved.

Every deep mark lies in its strictly positive filtered trace on the normalized stock labels in C. All other filtered hits are genuine original hits by the inequality. For a fixed C,c_q,A_q, every assigned original row contains the same filtered trace, with at least two labels; hence there can be at most λ such rows, or one after thinning row overlap. There are \(F^{O(C_0+1)}\) quantized parameter codes, and given any retained deep mark the cell has only the light-ownership number of choices. Counting these row identities over labels and codes yields
\[
M_{\rm deep}\le \lambda\,N\,O(\log F\log n)\,F^{O(C_0+1)}
\]
which is near-linear for sufficiently small δ. It is valid even if the normalized ball has no actual strict miss margin (positive filtered labels suffice).

### 2.2 Shallow stocks: either wide or thin

Otherwise at least half the retained marks are shallow, \(0<g(x)<F^{-6}\). (For an exact boundary miss convention this strict marking is true by open-ball hits.) Take all these shallow marks. If they obey the wide line-tube condition with threshold \(D F^{-3}\) and fraction α, the proof of §1 applies using their existing cell code (no second ownership descent is needed) and their inherited small-pair occupancy controls. Hence only the thin subcase remains: some physical line tube of radius \(D F^{-3}\) contains more than α of this shallow stock. Retain those marks, a fixed positive fraction of K'. Each retained mark keeps its global cell ownership. The number of retained marks is bounded between fixed positive constants after K' is chosen large enough. Small cube occupancy remains at most β K' even in this subset.

### 2.3 Thin shallow stock: physical power supplies a curvature ordinate

In the normalized cell, write the supporting line as \(b+s\ell\), where \(\ell\) is a unit vector and \(b\cdot\ell=0\). Every chosen point is within \(O(F^{-3})\) of this line. Since at least one such point belongs to the bounded cell, \(\|b\|=O(1)\), and all relevant s bounded. Quantize \(\ell\) to a unit vector \(\ell_q\) within \(c_3 F^{-4}\) from a net of size \(F^{O(1)}\). Put the first actual projected coordinate \(t=\ell_q\cdot x\). Since \(|t-s|=O(F^{-3})\) at the actual points,
\[
\|x\|^2=t^2+\|b\|^2+O(F^{-3}).
\tag{3}
\]
This does not involve the ball center or its local curvature.

Round the true normalized center c to a grid of absolute accuracy \(c_2 F^{-8}\) (the same polynomial number of possibilities as before). Use as the second projected coordinate the **actual linear form** \(Y=2c_q\cdot x\). Equation (2) on the shallow hits and (3) yield
\[
\tag{4}
Y=t^2+B+O(F^{-3}),\qquad B=\|b\|^2-A .
\]
The offset B can be arbitrarily different between rows in a group but need not be coded precisely. Indeed \(|Y-Y'|=O(1)\) among a row's selected marks by (4). Use \(u=\lfloor Y(p_0)\rfloor\) for any chosen marked p_0 as an integer offset code. Given any selected p and c_q, only O(1) such integer choices are possible since Y(p) known and same-row differences bounded. After subtracting u, divide Y and t by a harmless fixed large constant to put projected locations in a bounded square. This scaling preserves all following determinant bounds up to absolute constants. The scalar form is never replaced by its quadratic approximation in the actual chart or separator tests.

For these thin marks, any t interval of length \(c_4/F\) (small fixed c_4) lies in a physical coordinate cube of side at most \(D/F\), for large F. In normalized coordinates this follows because points are within \(O(F^{-3})\) of the same unit-speed line, their s values differ by their t-differences plus \(O(F^{-3})\), and the conversion from normalized to physical scale uses \(S\le6D\). Thus each such t interval contains at most β K' chosen marks.

Take any three chosen actual projected points with successively separated t values by at least \(c_4/F\). For the exact quadratic t² the chord-height difference at the middle t is the product of the two gaps, at least \(c_4^2/F^2\). Replacing all three heights by their actual values (4) changes this by at most \(O(F^{-3})\). Hence the true determinant in the (t,Y) projection has absolute value at least \(c F^{-3}\), far greater than \(F^{-12}\). This also proves the two linear covectors \(\ell_q\) and \(2c_q\) are independent: enough t-separated marks exist because their count is a fixed positive fraction of K' while β was chosen much smaller. Complete them to any common invertible affine 3D coordinate system. No conditioning requirement on this completion is used.

If a projected strip of width \(2F^{-12}\) contained many marks, either it would have three t-separated marks, contradicting the determinant bound (bounded chart), or all its t values could be covered by at most two intervals of length \(c_4/F\) by greedy sorted selection. The latter contains at most \(2\beta K'\) marks. By the fixed parameter hierarchy this is at most η times the thin stock's mark count. Rounded color centers also satisfy the required \(F^{-12}\)-line dispersion. Thus true linear exclusive separation and the projected entropy hypotheses hold in this common chart even though the *original points were almost collinear*.

Group code for a thin row consists of the owned cell C, rounded line direction \(\ell_q\), rounded normalized center c_q, integer offset u, chosen mark count and list of their rounded projected centers. Conditional on any final selected mark, the cell is polylog-many possibilities, \(\ell_q,c_q\) polynomially many in F, the offset constantly many after these choices, and the center list \(F^{O(K')}\). The same entropy assembly as in §1 yields the near-linear count for this thin shallow subfamily. Together with the deep and wide cases, choosing δ small after all fixed constants gives \(M\le n^{1+\varepsilon}\) for the specified class (divide ε among constant-case sums and prior thinning if needed).

## 3. Exact scope

This argument requires no common anchor and removes precision from the local cube and physical curvature code in the moderate normalized-radius class. It does not force the original row to have the required initial dispersed cube: the earlier diameter descent shows that failure extracts a radial comb but its arbitrary anchor/directions need separate analysis. For extremely large \(r/D\), the normalized c may be much larger than every fixed power of F, so its **absolute** quantization in §2.3 need not have few possibilities given a mark. It is invalid to substitute merely a unit normal rounding without controlling the error in \(2c\cdot x\). The previous barycentric radius-code and thin-strip mechanisms may help in part of that extreme class; they do not currently prove this full localization. This is a substantive partial closure of the precision-free codegree avenue, not the entire main C2 open problem.

## 4. Physical and independent controls

The replay uses actual rational shallow marks on spheres with centers across a polynomial normalized-radius bank, placed on a very thin physical band about a line. It verifies true original powers, exact actual linear projection ordinate, rounded-center affine relation to t², true triple determinants, and the independence of the two projection coordinates. Additional real points on noncollinear local patches give exact wide triple-projection tests. The three banks use F=2^8, 2^16, 2^24 and actual normalized thin-center distances F^4. The replay verifies 96 true thin spherical labels, 192 strict own/cross true ball signs, 96 actual quadratic ordinate identities, 3,360 true projected thin determinants and 6 covector ranks; 48 real wide ball hits, 1,680 actual 3D and 1,680 projected triple determinants; and 384 actual inward-rounded power comparisons preserving 255 deep hits while excluding 129 actual misses. All finite controls are audited by rational formulas; the entropy and asymptotic row bounds are analytical.
