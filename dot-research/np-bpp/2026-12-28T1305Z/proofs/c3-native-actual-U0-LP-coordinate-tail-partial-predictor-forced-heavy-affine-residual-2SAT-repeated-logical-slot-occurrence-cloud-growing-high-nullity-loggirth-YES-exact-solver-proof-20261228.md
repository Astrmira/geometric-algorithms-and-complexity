# Actual target-free U=0 LP tail mask with high erased rank: blind affine forced-coordinate and residual 2SAT backend, strict growing connected cubic exact-repeat log-girth carrier

Frozen 2026-12-28. C3. Analytic strict example, no raw sampling. Extends the measured low-rank seed acquisition theorem through a verified residual low-arity solver, even when the erased real nullity is unbounded. Prior positive occurrence-cloud completion and deterministic exact-rank cyclic lift techniques credited. No generic low-rank or low-arity assertion.

## 1. General exact measured backend after a partial predictor

For an actual native incidence system Ax=1 with x Boolean, suppose a measured finite candidate bank of partial assignments on an actual observed set C has the guarantee that for every true target some bank candidate agrees on C. Such a bank may be obtained from a measured real kernel subspace U and the LP coordinate-tail mask of the previous theorem; the special case U=0 produces a singleton predictor. No seed proximity is assumed from defect alone.

For each partial candidate, solve the actual real affine equations Ax=1 with the observed coordinates fixed. If inconsistent, reject this candidate. Otherwise compute a particular rational solution and a full real homogeneous basis of the remaining affine space. Every actual coordinate whose row in this basis is zero has a unique fixed real value throughout the candidate's entire real affine space. If any such value is not 0 or 1, reject the candidate for exact binary feasibility. Otherwise substitute these provably forced values. (Additional logically necessary binary propagation is allowed but not needed for our strict example.)

If every remaining original actual row now has at most two unfixed actual coordinates, its integer exact-one predicate is an arbitrary unary or binary Boolean relation, and can be encoded exactly by forbidding each invalid tuple as a clause of width at most two. A row with no unfixed coordinate is either satisfied or rejects the candidate. This gives an ordinary 2SAT formula of polynomial size, with exact original row provenance. Satisfying assignment backfills every unfixed actual material, combined with the observed and real-forced bits; check all original physical rows and actual W=N/3. If the 2SAT formula is infeasible reject the candidate. If some candidate has more than two unfixed actual coordinates in a residual row and there is no other certified exact backend, that candidate is UNKNOWN, not rejected. When every candidate is decided, this is exact global YES/NO on the verified bank class.

This residual arity backend can succeed even when dim ker(A[:,B]) is large for the erased mask B. The point is not to enumerate all affine free bits when the remaining exact physical relations are instead bijunctive.

## 2. A growing logical source with guaranteed low LP tails

Fix integer t>=1. Start with abstract logical labels x_i,y_i,u_i (i=1,...,t), and z,y_0. Take the following M=2t+1 positive exact-one equations, permitting repeated LOGICAL slots only at this intermediate stage:

    x_i + x_i + y_i =1,           i=1,...,t;
    z + z + y_0 =1;
    x_i + z + u_i =1,             i=1,...,t.

I.e. y_i=1-2x_i, y_0=1-2z, u_i=1-x_i-z. The logical incidence is connected via z and the connector rows. It is consistent at uniform 1/3. Its real affine box [0,1] solutions are exactly arbitrary independent choices

    0<=x_i<=1/2, 0<=z<=1/2

with the remaining labels determined by the formulas. The final u_i bounds impose no additional restriction since x_i+z lies in [0,1]. Every y_i,y_0,u_i ranges across [0,1]. In an exact Boolean logical word, each x_i and z must be 0 since twice a selected bit cannot fit the row count one; then y_i=y_0=u_i=1. Thus the Boolean logical heavy profile is unique.

The source will be turned into a proper actual cubic incidence matrix with NO repeated physical row coordinate. The repeated source slots above are not interpreted as a coefficient-2 incidence entry.

## 3. Actual occurrence-cloud completion, counts, ranks and box geometry

For each logical label v let d_v count its occurrences with multiplicity in the M source rows. Each d_v>=1; their sum is 3M. Specifically d_{x_i}=3, d_{y_i}=d_{u_i}=d_{y_0}=1, d_z=t+2. Create 3d_v distinct actual clones indexed (j,a), j in Z/d_v, a in {0,1,2}. Repeat each source payload row three times, assigning its occurrences (including any repeated logical slots) to distinct allocated clones, one payload incidence per clone. Thus every actual payload row has three distinct physical materials and every clone has one payload occurrence. There are 3M such payload rows and 9M clones.

For each logical v form two partitions of its 3d_v clones into triples:

    P0_j = {(j,0),(j,1),(j,2)};
    P1_j = {(j,0),(j,1),(j+1,2)} for j in Z/d_v.

Both are true partitions. Their overlap pattern is connected: each P1 group links clone block j to j+1, all clones within a P0 group are linked, and the d_v=1 trivial case is connected as well. For EVERY triple group, create two new distinct private actual materials p_G, q_G, and three actual cloud rows

    clone + p_G + q_G =1

for each of the three distinct clones in that group. The two private materials and their row names are different even if the two partitions coincide on a singleton block. Each clone now occurs in exactly one row from each partition plus its payload row, so actual degree three. Each private material occurs in the group's three rows, also degree three. There are 2 sum_v d_v=6M groups, 12M private materials, and 18M cloud rows. Total actual materials and rows are each

    N0=21M=42t+21.

Every physical row is a proper triple of distinct actual materials. Different payload rows use disjoint allocated clones, every cloud row uses a clone and its particular two private labels, and those labels are unique per group; hence all scopes are distinct. Payload and cloud scopes cannot coincide. The actual incidence graph is connected because the cloud groups link every label's clones, and the payload quotient source is connected.

Subtract the three actual rows in any one group: over R or GF(2) their clone values are forced equal. Connected partition overlap therefore forces all clones of each logical label to share one value. In the actual real affine system, their values satisfy exactly the stated logical source equations, and for each private pair p_G+q_G=1-v with one free real parameter. Conversely every source affine solution and these private pair choices give a complete affine solution of all physical equations. For homogeneous equations, the source y_i,y_0,u_i pivots have coefficient 1 in their distinctive source rows, and x_i,z are t+1 independent free variables in BOTH R and GF(2) (the coefficient 2 vanishes mod 2 but the y pivot remains 1). Each group has one independent private homogeneous parameter, also over both fields. Hence the actual base full nullities are exactly

    d_R=d_2=t+1+6M=13t+7.

The actual affine box projects onto exactly the logical source box: for any source x_i,z choices in their intervals and derived labels in [0,1], each pair may be chosen in [0,1] with sum 1-v, e.g. p_G=1-v,q_G=0. All source choices are therefore attainable on the actual physical rows. In particular each x_i/z clone ranges exactly on [0,1/2]; each y_i,y_0,u_i clone ranges on [0,1]. Every PRIVATE coordinate p_G or q_G also has attainable range [0,1]: every logical label v can equal zero in some feasible source box solution (x_i,z by choosing zero; y_i,y_0 by choosing their x_i/z=1/2; u_i by choosing x_i=z=1/2), then set one private bit to 1 and its mate to 0, and zero is always an attainable choice for either private coordinate. Uniform 1/3 is a feasible solution across all actual coordinates as expected from cubic row degree.

The actual Boolean YES is immediate: choose the unique logical heavy profile x_i=z=0 and y_i=y_0=u_i=1. For a group with logical value zero choose either binary private pair of sum 1; with logical value one choose both private bits zero. Every one of the original physical rows then has exactly one selected material. Private choices are not required to be unique.

## 4. Blind target acquisition with U=0 and actual residual arity, no source labels needed

For an arbitrary raw actual inventory, the previous real-tail mask procedure defines Q_box={x: Ax=1, 0<=x<=1}. With the ZERO subspace U={0}, the orthogonal residual projector restricts to all of K, and for x in Q_box its residual centered word is simply x-(1/3)1. The exact measured coordinate-tail LP bound is

    M_v=max_{x in Q_box} |x_v-1/3|.

The previous threshold mask erases material v if M_v>=3/8. In the actual base above, the exact box ranges just proved give

    x_i and z clones: M_v=1/3<3/8;
    all other heavy clones and all private materials: M_v=2/3>=3/8.

Thus the observed coordinates are EXACTLY all clones of x_i,z. This conclusion is obtained by ordinary coordinate LPs on the actual rows, not by supplying the logical label list to the solver. The singleton U-net predicts threshold of uniform 1/3, i.e. bit zero on every observed coordinate. Every genuine true target agrees on those observed bits. There is no need to acquire or assume a Hamming-near full reference.

Pin these actual observed coordinates to zero and solve the full actual real affine system. The cloud equality and source relation proof now forces every remaining heavy clone y_i,y_0,u_i to value 1. A blind solver finds these exact fixed coordinates via the zero rows of the current homogeneous basis, not by knowing their logical names. The remaining residual freedom is exactly one independent real private parameter per cloud group, of total dimension r_B=6M=12t+6. Every remaining original payload row is already fixed and satisfied. Every remaining original cloud row has exactly two unfixed actual variables, namely its private pair, with their sum required to be 0 or 1 depending on the already fixed clone. Hence the residual 2SAT procedure in Section 1 is exact, and finds a full binary solution. In particular a row of remaining pair-sum zero forces both bits zero, and pair-sum one is XOR, encoded by (p OR q) and (not p OR not q). Arbitrary residual private phases supported by those actual clauses are permitted; no selected canonical pair choice or hidden group coordinates are needed.

This demonstrates a truly growing erased nullity with U=0, not a hidden small-rank enumeration. The previous N^{O(k)} 2^r_B backend would retain exponential dependence on r_B; the verified actual arity-two backend removes it on this family.

## 5. Transfer to genuine actual logarithmic-girth instances and raw-blind operation

The actual construction in Section 3 is a proper connected square cubic base. It may contain short Berge cycles directly; no direct high-girth claim is made for that base. Apply the independently audited C3 deterministic cyclic rank-preserving lift theorem

    dot-research/np-bpp/2026-12-28T0255Z/proofs/
    c3-native-actual-deterministic-digitwise-3power-cyclic-rank-preserving-edge-local-voltage-halving-polynomial-loggirth-exact-lift-structural-matroid-transfer-proof-20261228.md

to obtain connected proper actual typed covers of common width L, exact repeated GF(2) kernel, incidence girth Omega(log N) with N=N0 L and width polynomial in growing N0. This is an analytic use of the previously proved theorem on arbitrary connected proper cubic base; no raw lift is sampled or executed. No fixed-gap NO claim.

The real kernel is exactly repeated too: repetitions of the real base kernel give d_R=13t+7 independent real directions in the lift, while exact binary kernel persistence and rank_R>=rank_GF2 give real nullity at most d_2=13t+7. Since these dimensions were proved equal in Section 3, there are no additional real directions. Hence the full lifted real affine system is the repeated base affine system: uniform 1/3 repeats, and all homogeneous directions do. Its affine box is therefore precisely the repeated base box, and every actual lifted clone/private coordinate has EXACTLY its corresponding base LP range. The U=0 mask of Section 4 is consequently preserved on whole actual fibers, without the algorithm discovering or knowing any fiber labels.

On a raw lifted inventory the blind algorithm runs the actual coordinate LPs, sets the observed bits to their predicted zeros, computes actual rational affine forced coordinates, and observes every residual original physical row has at most two remaining variables. The real repeat theorem proves all heavy clones are fixed as before and private parameters remain the only free directions. Although private incidences within lifted cloud rows may be permuted and their raw residual graph may be large, each actual residual row still has the required pair arity (two private materials and the fixed heavy clone); 2SAT is performed on the true physical rows, not on a hidden base. At least one satisfying residual assignment exists by repeating any true base exact word. A satisfying raw assignment is accepted ONLY after verifying all original physical row counts and actual weight N/3. Thus the full procedure is polynomial on this genuine high-girth structured class.

The full real and binary dimension 13t+7, and residual real nullity 12t+6 after the outside pins, tend to infinity even on the lifts. This is not a low-dimensional exact solver in disguise. With polynomial total width, these dimensions are a positive power of the physical size along a suitable growing-base family (and in particular exceed polylog on such a family).

## 6. Provenance and limitations

Prior C3/NAV positive exact-one occurrence-cloud completions supply the clone/private pair repair gadget; this note's explicit repeated-slot example uses that gadget with exact degree and scope accounting, not a claim of new universal compiler. The exact real-tail LP predictor and blind coordinate-range selection are the new integration: they mechanically identify enough correct observations without knowing a target or logical source, then force heavy affine coordinates and use the actual residual pair backend. Standard 2SAT is credited as the residual algorithm, adjacent to prior C4/C7 private and pair kernels.

No claim that every actual instance admits enough low LP tail coordinates, nor that a general erased system has low arity or small nullity. The YES family and its exact-repeat high-girth lift are analytically established; no generic B2 promise decision or fixed-gap reduction is inferred. The method is a strict target-free constructive example within the measured seed acquisition framework, not a standalone solution to NP⊆BPP or QP.
