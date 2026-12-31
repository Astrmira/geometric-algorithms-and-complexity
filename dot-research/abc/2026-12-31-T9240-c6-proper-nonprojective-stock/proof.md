# C6: A proper straight nonprojective HJ(4,3) stock escapes all seven-straddling stars

## New actual geometric example

The 64 word labels (i,j,k) with i,j,k in {0,1,2,3} are assigned rational points P(i,j,k) in R³. A combinatorial line has any nonempty wildcard coordinate set, all those coordinates varying over one common symbol, with remaining coordinates fixed. Its four points form a straight closed segment. There are 61 combinatorial lines. All 1830 unordered pairs of segments meet exactly in their common labeled point, if any, and are disjoint otherwise. All 64 labels are finite and distinct, all 61 supporting lines distinct. Yet the four all-equal words 000,111,222,333 are strictly internal to respectively
  [1,6,6,1]
of their seven incident segments; none has seven straddling incidences. Thus this is a proper straight stock that genuinely escapes the earlier seven-direction local obstruction. It is NOT a realization by 61 full tetrahedra; ability to thicken all its segments is still open.

Here are concise exact integer input parameters:
  r = (0,299314,866675,1000000),
  K_0=(96,26,-5),
  K_1=(83,95,-17),
  K_2=(6,-9,48),
  K_3=(8,-1,56),
  A_i = sum(K_i) = (117,161,45,63).
Write K_i=(X_i,Y_i,Z_i). The homogeneous point P(i,j,k) is the one-dimensional intersection of row covectors
  (1,−Y_i,−Z_i,−r_i),
  (1,−Y_j+A_j,−Z_j,−r_j),
  (1,−Y_k,−Z_k+A_k,−r_k)
in the homogeneous coordinates (x,y,z,h), normalized to h=1 for actual affine geometry. Explicit integer homogeneous points are the alternating 3×3 minors, divided by their integer gcd. This is the earlier dual-plane normal form with rational α_i=(1,−Y_i,−Z_i,−r_i)/A_i, D1=(0,1,0,0), D2=(0,0,1,0). Because each coordinate family has planes α_i plus its fixed offset, any combinatorial line is contained in two plane equations: ones from its fixed coordinates and/or the differences between the synchronized coordinate equations. Unique finite distinct points and actual collinearity are also independently checked below.

Every segment pair is checked using exact rational parameters of affine endpoints. If their directions are nonparallel, solve the 2×2 subsystem in a nonzero coordinate minor, and verify the third equation exactly; intersection is present precisely when both parameters are in [0,1]. For parallel directions, check collinearity and disjointness; no pair has collinear supporting lines here. When common labels exist, exact collinearity along each segment guarantees the common point is present, and distinct supports ensure uniqueness. The exact replay explicitly lists all 64 homogeneous coordinates and all 61 endpoint orders. This stock is not a projective image of the affine cube: the prior theorem says every proper projective image retains at least one seven-straddling interior all-equal star, in contradiction with this exact stock. One may also check four-coordinate-family plane rank.

The six straddling directions at either 111 or 222 remain a DEGENERATE subset of the binary projective directions. Generic six-star classification cannot be applied directly to these points. In fact, the earlier exact row sign enumeration gives weak positive tuples for each six-direction omission but no strict tuple for any omission on the *exact* binary directions; arbitrary small simultaneous deformation must break the direction degeneracy or use higher-order effects while preserving current properness. Nothing here asserts local or global thickenability.

## New general pair-cube restrictions

Take any finite proper normal-form straight stock with distinct supports at shared labels, as in the previous projective-grid packet. Use an affine body coordinate r_0<r_1<r_2<r_3 (relabel symbols), so x=r_i,y=z=0 at equal word iii. With D1=y,D2=z write
  α_i=a_i(x−r_i h)+u_i y+v_i z,  a_i≠0.
Set A_i=1/a_i and K_i=(A_i+u_i/a_i+v_i/a_i,−u_i/a_i,−v_i/a_i), so ΣK_i=A_i.

For any pair s<t of symbols, α_s,α_t,D1,D2 are independent: restricting α_s,α_t to the body gives independent forms because r_s≠r_t. Put L=α_t−α_s and T=(α_t,α_t+D1,α_t+D2). In these homogeneous coordinates the eight pair-cube labels are exactly the standard projective binary cube (T_1/L,T_2/L,T_3/L)∈{0,1}³, with bit mask B the coordinates occupied by symbol s (all others t). At each binary vertex normalized by L=1, the original affine denominator is
  (r_s−r_t) h = M(B)= Σ_{j∈B}K_{t,j}+Σ_{j∉B}K_{s,j}.
Indeed T1=b1, y=b2−b1, z=b3−b1, α_s=b1−1; substitute x obtained from α_t=b1 and solve for h. h/L for original finite affine points is therefore M(B)/(r_s−r_t). M(∅)=A_s (label ttt), M([3])=A_t (label sss). The actual displacement along the normalized binary direction from p_t to that vertex has sign L(P) = sign(r_s−r_t) sign M(B). This formula gives the individual straddling tests without spacings beyond the body order. All M nonzero because the stock is finite.

The earlier projective chart-cut proof applies to each pair cube: at most one crossing axis edge for each direction, as two wrapped parallel original segments would intersect at the same original point at infinity. The elementary binary cube version of the cut lemma gives only no cut or the three edges incident to one corner. Consequently the eight M(B) have the same sign, or exactly one corner of the opposite sign.

### Opposite signs and same-sign mixed corners

If A_s,A_t have opposite signs, the isolated M corner is necessarily an all-equal label (because those endpoint signs differ). Write A_−<0<A_+, with respective K_− and K_+. If the negative corner is isolated, the three single-coordinate neighbors have M=A_−+D_j>0, where D_j=K_{+,j}−K_{−,j}. Hence every D_j>|A_−|, and summing gives A_+>2|A_−|. If the positive corner is isolated, its neighbors have M=A_+−D_j<0, so every D_j>A_+ and |A_−|>2A_+. Thus across opposite signs |A| ratio exceeds two, K_+ dominates K_− componentwise, and the isolated M endpoint is precisely the smaller absolute A (which corresponds to the *other* symbol's equal label in the displayed parameterization). All six mixed M corners have sign(A_s+A_t), i.e. the larger absolute A.

For a same-sign pair multiply all K by −1 if necessary to have both A positive. Define three closed intervals I_{i,j}=[K_{i,j}−A_i,K_{i,j}]. A mixed corner M(B)<0 with singleton B={j} means the upper endpoint of I_{t,j} is below the lower endpoint of I_{s,j}; with complementary B=[3]\{j} it means the reverse. Thus pair-cube properness permits strict interval separation on at most one coordinate axis. The unique such separation, if any, is exactly the mixed-corner exception. This has an interval-order geometric interpretation, not just determinant arithmetic.

Protection lemma: if two same-sign values have absolute A both greater than an opposite-sign value, their pair cannot have a mixed exception. After making their sign positive, let A_n<0 be the smaller-magnitude opposite-sign witness. The previous opposite sign inequality gives K_{s,j},K_{t,j}>K_{n,j}+|A_n| for every j. Every mixed coordinate sum is therefore >A_n+3|A_n|=2|A_n|>0.

### Unavoidable straddling regimes

At either all-equal middle t in the body order, its body direction is automatically straddling. For the other six directions, the pair contribution from symbol s has baseline sign
  b(t,s)=sign(A_s+A_t) sign(r_s−r_t).
All six share that sign except that a same-sign mixed exception flips the contribution to exactly one of six directions at t (and the complementary direction at s). This is the correct formula, involving A_s+A_t, not reciprocal A. If the three baseline signs at t are mixed, and no exceptions affect them, t is seven-straddling.

The two internal symbols cannot both have monochromatic baseline. Since b(t,s)=−b(s,t), if they were both monochromatic then one must be all positive, the other all negative. Say middle 1 is positive and middle 2 negative. With r increasing, this gives A_0+A_1<0, A_2+A_3<0, A_0+A_2>0, A_1+A_3>0; summing the first two and last two contradicts. Reverse all signs for the other case. Consequently zero mixed exceptions imply a seven-straddling word. If all four A share a sign, both internal baseline triples are mixed; a single exception across any pair cannot eliminate both: if the pair is (1,2), it flips one of the two same-sign contributions at each, not the unique opposite contribution; every other pair affects at most one internal word. Thus at least two mixed exceptions are necessary to avoid both seven-stars.

If there is a 2+2 sign partition, a seven-straddling word is **always** present. Let P be the two labels of the sign of the globally minimum absolute A; N the opposite two. (Opposite signs cannot tie, and same-sign ties harmless.) The protection lemma forbids the only same-sign pair in N from any exception. A middle in N with mixed baseline is therefore a full seven-star. Consider all memberships of P up to reflection of label order:
- P={0,3}: both middle in N, so baseline contradiction suffices.
- P={1,2}: minimum-|A| middle sees both exterior labels in N dominate its respective pair sign. Those are on opposite sides in body order, and opposite-sign pairs never mixed exceptions, so this middle has all six nonbody directions straddling.
- P={0,1}: N middle 2 would need monochromatic baseline to avoid full-star. Its contribution from 3 has N sign; for contributions from both 0 and1 (left of2) to match, both P magnitudes would have to exceed |A_2|, contrary to P containing global minimum.
- P={0,2}: N middle1, if baseline monochromatic, must match its contribution from3 of N sign. Thus P label0 (left) dominates the pair sign but P label2 (right) does not: |A_0|>|A_1|>|A_2|. Since min |A| lies in P, it is label2, and both N labels1 and3 dominate opposite-side contributions at middle2. No mixed exceptions can flip either, so middle2 full-star.
Reflection gives remaining possibilities. Thus 2+2 signs cannot escape the prior local obstruction. If a sign group is singleton and its member has global minimum |A|, protection also forbids all potential mixed exceptions within the other sign; baseline contradiction again applies.

These restrictions make the exact new example particularly informative: all A positive, exactly three pair-cube mixed exceptions, and both interior labels affected while all 61 real segments remain proper. Binary-cube cuts alone are not sufficient to guarantee global properness: the exact supplementary negative bank K=((17,−47,−13),(18,−37,−13),(−19,−26,12),(−45,−20,15)), body r=(0,1,2,3), has all six pair-cube cuts legal and same [1,6,6,1] straddle profile, but exactly 12 disjoint-label pairs intersect. 

## Exact replay

- node check-positive.mjs > positive-replay.json: positive bank, 64 homogeneous points, 61 endpoint orders, all 1830 segment pairs strict exact, six pair-cube sign formulas, 2522 integer/rational assertions. Expected result positive.json.
- node check-negative.mjs > negative-replay.json: supplementary negative bank, same exact computations, 12 illegal pairs, 2522 assertions. Expected result negative.json.

Both sources include the independent elementary cube cut enumeration (117649 candidates, 9 legal) also used in the prior packet. Positive and negative bank inputs are frozen, no random search needed. A numerical filter found the positive bank, but only the fixed rational replay is mathematical evidence. The remaining task is **simultaneous physical thickening to 61 full tetrahedra**, including direction degeneracies, common-label perturbation coupling, and global intersections. No claim on this is made here.
