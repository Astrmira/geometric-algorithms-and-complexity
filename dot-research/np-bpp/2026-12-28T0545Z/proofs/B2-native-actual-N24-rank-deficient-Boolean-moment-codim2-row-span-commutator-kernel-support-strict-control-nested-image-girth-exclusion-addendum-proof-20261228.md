# Strict actual N24 codim2 rank-deficient onehot moment RS/SK control; nested-image pair exclusion and high-girth kernel support

This is an addendum to the actual row-span/commutator sparse-support kernel extraction theorem. We give one more rigorously bounded geometric pair exclusion (nested defect images, explicit block tests), a genuine sharp-method illustrative actual proper connected cubic 24×24 inventory whose supplied true degree4 law has rank6→8, eight RANK-DEFICIENT active variables and twelve full active variables, every row span E, and all conservative structural SK support tests pass. Thus this conditional criterion is genuinely applicable beyond a theorem requiring all active defect maps full rank. The control is a known true law, not a false-NO degree4 feasibility or generic acquisition claim. We also prove the measured raw-girth support lower bound implying automatic SK whenever structural candidate support small enough. No new random stock: exact analytic row/profile construction, deterministic finite arithmetic only.

Frozen actual row/evaluation data and exact prime rank control:
  c7-actual-N24-rankdefective-moment-RS-SK-fixed-eight-atom-control-data-result-20261228.json
Includes 24 actual physical material labels, 24 rows, 8 support atoms/words, exact structural S_j/exclusion reasons, mod65521 restricted ranks. All actual words exact rows, no rank-/performance-dependent design variation.

## 1. Safe nested-image rank-deficient pair exclusion (beyond common image)

Recall minimal projectors P_i=Proj W_i on H⊕E, blocks [[T_i,B_i^*],[B_i,D_i]], actual U_i=im B_i⊂E, R_i=im B_i^*⊂H. Minimal projector annihilates pure E subspace U_i^⊥. For pair K=[P_i,P_j], top-left zero and block [[0,Y],[-Y^*,Z]], skew Z, projection identities give Y(U_i)⊂R_i and Y(U_j)⊂R_j exactly as prior proof. In particular no blanket im Y containment for rank-deficient B.

New sufficient exclusion assume
 (a) both active, U_i⊂U_j (e.g. j full active), R_i∩R_j={0};
 (b) D_j leaves U_i^⊥ invariant;
 (c) T_i B_j^* e=0 for every e∈U_i^⊥.
These are measured subspace/linear map identities on supplied exact moments, no full commutator test. Then Y vanishes on U_i by (a). For e∈U_i^⊥, P_i e=0, while P_j e has H part B_j^* e and E part D_j e∈U_i^⊥ by (b). Its E part annihilated by P_i. Its H part also annihilated: whenever T_i p=0, ||M_i p||²=<p,T_i p>=0, and P_i|H=M_i. Thus condition (c) gives P_i P_j e=0 and K e=0. This forces Y0 also on U_i^⊥, hence Y=0 everywhere. By skew-adjointness and K annihilating U_i^⊥, Z has image in U_i. Projector commutator identity top-right with Y=0 gives B_i^* Z=0, and B_i^*|U_i injective (ker B_i^*=U_i^⊥). Therefore Z=0 and K=0. No step assumes B_i surjective E. Symmetric approach if j's image nested in i's. This is a new exact pair support exclusion before constructing conservative S_j; it is used in §3.

Prior safe common-image exclusion U_i=U_j, R_i∩R_j=0 still holds without (b),(c), since both minimal projectors annihilate U_i^⊥. Other exclusions self, actual row cooccurrence, both inactive, or independently proved identities. All unresolved pairs remain in S_j, no inference from generic disjoint rank-def rowspaces alone.

## 2. Fixed actual N24 inventory and true moment law rank 6 to 8

Define eight abstract source atoms as disjoint union of two actual Boolean two-bit blocks: A has four combinations x,y∈{0,1}; B has four combinations u,v∈{0,1}. Uniform weight1/8 per atom. Each physical Boolean material label specifies an indicator profile on these eight atoms:
- four A-only labels a_0=(x,0), a_1=(1−x,0), a_2=(y,0), a_3=(1−y,0), where notation lists function in A and B.
- four B-only labels b_0=(0,u), b_1=(0,1−u), b_2=(0,v), b_3=(0,1−v).
- twelve full labels f_ij for 0<=i,j<=3, i≠j, with profile (1−the A literal of a_i, 1−the B literal of b_j); this profile complementary to a_i+b_j pointwise.
- four z_0,z_1,z_2,z_3 identically zero profiles (distinct actual material IDs, not merged).
Total24 distinct physical labels. Write bar i=i xor1, pairs complementary within each bit family, family index floor(i/2).

Exact full row inventory:
12 rows (a_i,b_j,f_ij) for i≠j.
Six representatives of complement pairs of ordered edges in EXACT order:
 r0: (0,1) with complement (1,0) [xu];
 r1: (0,2) with complement (1,3) [xv];
 r2: (0,3) with complement (1,2) [xv];
 r3: (2,0) with complement (3,1) [yu];
 r4: (2,1) with complement (3,0) [yu];
 r5: (2,3) with complement (3,2) [yv].
For each r add the TWO rows
      (f_{ij}, f_{bar i,bar j}, z_{r mod4}),
      (f_{ij}, f_{bar i,bar j}, z_{(r+2) mod4}).
These are exact physical row IDs. Together 24 rows, proper distinct material IDs each row, no repeated row scope because complement-pair rows different z labels and unique full pair. Each a,b degree3 from complete bipartite minus diagonal, each f one initial row+two complement rows, each z appears3 times by given indexing. Graph connected: original a/b overlap across K4,4 minus matching, full labels attached, z complement attachments. Each atom satisfies EVERY actual row exactly-one (first row a_i+b_j+f_ij=1 pointwise; complement full labels sum1, z0). All8 true physical words, exact weight8 by cubic count. Not a false-NO construction.

Moment spaces in actual uniform law:
 H1 is direct sum of affine two-bit function spaces on A and B (extend by0 across other block): each dimension3, since a_0+a_1=1_A, a_0=x1_A, a_2=y1_A, similarly B. Every physical profile affine within each block, so H1 rank6. H2 full eight-atom function space: products a_0 a_2 and b_0 b_2 supply independent missing quadratic basis directions, so rank8. E dimension2 with independent orthogonal directions e_A=(2x−1)(2y−1) on A and0 on B, e_B=(2u−1)(2v−1) on B and0 on A. Scale irrelevant. Uniform actual true Gram inner product; measured rankjump2.

Defect geometry explicitly:
For A-only literal label x or1−x, B_i^* maps e_A to nonzero multiple of centered other bit (2y−1)1_A, B_i^* e_B=0; this follows from multiplying e_A by x=(1+(2x−1))/2, projection into affine H1 keeps other-bit part and drops e_A part. For A-only y same with x. B-only analog. Thus each of these8 active labels has rank1 U_i=E_A or E_B, rowspace R_i other centered bit line in that block. Each full f_ij has both such independent maps, rank2 U_i=E, R_i span of other centered bit of A family(i) and other centered bit of B family(j). Each z inactive.

For all labels, minimal P_i actually equals coordinatewise Boolean multiplication on full eight-atom H2: restrict H1 to support of that profile. A-only literal support two atoms in its block, affine functions there span all functions (the other bit varies). Full support two atoms per each block, independent affine restrictions span full4. Inactive support empty. Hence W_i=im M_i is full range of coordinatewise projection for that profile. This fact used to compute blocks structurally, not using explicit commutator tests for SK. In particular full f has D_j preserving E_A and E_B separately (no cross-block support, E inner product), and for A-only i, T_i annihilates the B affine block containing B_j^* E_B; B-only symmetric. Therefore nested-image exclusion §1 applies to rankdef A-only i and full f_{pq} whenever their A bit families differ (R_i disjoint R_j), and to B-only if B family differs. Common-image exclusion between A-only different families or B-only different families also works, and full-full different A and B families disjoint. No exclusion for arbitrary rank-def pairs, we retain unresolved.

Every row contains at least one full-active f_ij, so actual row span RS full E. This gives a genuinely rank-deficient RS example, not just all active full theorem.

## 3. Exact actual SK for every active label, structural support before commutators

For each active j use conservative excluded pairs ONLY:
 self; actual cooccurring material labels; common-image different bit family (within A-only, within B-only); full-full with BOTH A and B families differing; nested-image rankdef A-only to full of different A family (and symmetric B family). All other pairs incl inactive unless cooccurring remain possible support S_j. These exclusions justified above; no need to compute actual zero commutators of given law. We prove A restricted to S_j full column rank using actual row sum homogeneous equations.

In any actual REAL homogeneous vector v, write a_i,b_j,f_ij,z_l also for its actual scalar coordinates. First rows force f_ij=−a_i−b_j. Define
 p_x=a0+a1, p_y=a2+a3, q_u=b0+b1, q_v=b2+b3.
Complement-pair rows give z_l = p_(A family)+q_(B family) for their respective paired edge. By exact z attachment order:
 z0 and z2 each incident xu,xv,yu types, giving p_x+q_u=p_x+q_v=p_y+q_u;
 z1 and z3 each incident xv,yu,yv, consistent same sums.
Thus p_x=p_y=:p, q_u=q_v=:q and every z_l=p+q. No stronger relation assumed (actual rank18; kernel dimension6, not just law's 5 homogeneous phase degrees).

If active label j=a_i, all excluded actual normal positions must zero in any word supported S_j. In particular a_i=0 and BOTH A-only labels of the OTHER A bit family zero by common-image/disjoint. So p=0, its own complement a_(i xor1)=0. Its three actual overlap rows cooccur with three b_j, all j≠i; these are zero, including BOTH labels in other B family than missing b_i. Hence q=0, remaining b_i also0. All a,b zero ⇒all f,z zero. Thus SK for each A-only active, and symmetric for each B-only active.

If active label j=f_ij, excluded rankdef A-only other bit family two labels via §1, and B-only other family two labels likewise. Hence p=q=0. Its actual cooccurring a_i,b_j both excluded/zero; each respective complement zero by p=q=0. Again all a,b zero =>all f,z zero. Thus SK for EVERY full active as well. We didn't need extra full-full exclusions to prove independence but include valid ones. Inactive z pairs not individually SK-tested; base commutator theorem uses every active and all inactive pair commute. This analytic proof works over Q/R directly.

Fixed modular replay prime65521 independently verified physical graph proper, distinct, cubic, connected; all8 words ×24 rows=192 exact counts, H1 rank6,H2 rank8 (true exact rank sandwich by span sizes), individual defect ranks 1 for8 A/B-only, 2 for12 full,0 for4 z. Every row B-image span rank2. Actual total A rank18. Conservative S_j sizes and exact certified column rank mod prime:
 a0,a1,a2,a3,b0,b1,b2,b3: all 9, rank9;
 f01,f10,f23,f32: all12, rank12;
 other8 full f: all10, rank10.
Full data has actual sets and exclusion reasons; mod rank lower bound plus obvious column count gives exact Q rank too. All tests pass without inspecting actual commutators. This is the promised strict rank-deficient actual RS/SK control beyond all-active-full-rank case; true law already known but criterion verifies from structural moment geometry and actual kernel. No claim a difficult unknown source moment solution is acquired here.

## 4. Measured high-girth corollary for automatic SK support size

Independently useful actual native cubic fact: let A actual proper cubic incidence matrix, full PHYSICAL Tanner incidence graph girth G. For nonzero real homogeneous kernel vector v, support of material labels has no incident row touching exactly one support material (otherwise row sum equals that one nonzero value, impossible). Root at a supported material. Choose nonnegative integer r with 4r<G. Breadth ball of incidence radius2r is tree (collision of two root paths of length<=2r would give cycle length<=4r). The three actual rows adjacent root each have at least one OTHER supported material; first material layer at least3. Every later supported material has two forward actual rows other than parent; each such row has at least one other supported material. Tree paths distinct, hence next material layer at least twice previous. Summing through layer r gives nonzero real kernel support size >=1+3(2^r−1)=3·2^r−2. For r=0 trivially1. No absolute coefficient estimates needed, only real nonzero row equation and actual proper graph, independent signs/cancellation.

Therefore in RS moment stress theorem, if each active j's conservative unresolved support S_j (using only verified pair exclusions) has size STRICTLY less than this measured girth lower bound, then actual A[:,S_j] automatically independent. This avoids even restricted rank tests. Stronger exact restricted ranks can pass for larger sets (as N24 control). This is criterion contingent on actual defect geometry localizing commutators, not an inference that S_j universally small on highgirth or that all low-rank pseudoexpectations exact. G can be measured by polynomial graph traversal. No general rank jump or new raw highgirth experiment. No NP consequence.
