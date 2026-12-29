# Mechanical acquisition of hidden affine pins that split the active Fourier normal matroid into small components

**Date:** 2026-12-29. Binary affine chart, exact verified sparse Fourier expression of actual nonnegative risk. Conditional compact factor decomposition; no generic small pin or component-rank guarantee, no raw data or NP inclusion. This uses arbitrary affine pin normals, not a restriction to actual dictionary lines, and handles coefficient cancellations after projection.

## 1. Model and direct-sum optimization

Let q(x)=a_0+sum_{a in A} c_a (−1)^(a·x), with nonzero distinct binary normals a and nonzero exact rational c_a. The reference chart is a full independent binary affine phase space with a verified policy map and original physical witness check. A restriction by an affine equation h·x=d projects normals to the quotient by span(h); two coefficients projecting together combine with the exact relative sign from d, a projected zero becomes constant, and exact zero coefficients are removed. Thus active support never grows.

The represented linear matroid on active normals has a mechanically obtainable connected-component partition. Choose a basis B of the actual support. For each nonbasis vector, its unique expansion in B gives its fundamental circuit. Join that vector to every basis vector in that circuit; the connected components of this graph are exactly the matroid components. Their linear spans form a direct sum: the independent basis elements assigned to separate components are disjoint, and all other normals expand using their own component basis. This also proves the characterization without requiring abstract matroid recognition.

For each component, choose a normal basis and enumerate at most 2^b assignments to its basis evaluations if its rank<=b. The risk separates exactly into a constant plus sum of local component functions; local functions themselves need not be nonnegative. Independent minima can be chosen separately, and the chosen basis evaluations across all components can be solved simultaneously by Gaussian elimination in the actual phase chart (the union is independent). Remaining free dimensions can be arbitrary. This gives the exact global minimum on the current chart under the measured component rank cap, without enumerating the product of local states. A uniform choice among each component's local minimizing assignments, followed by arbitrary free-coordinate choices, is also a compact nonuniform policy law supported entirely on the minimum; it need not have large mass under the initial uniform chart.

Assume a hidden affine extension of codimension at most k contains an actual target or desired near-risk word and, after **exact signed coefficient merging**, its active support matroid has maximum component rank <=b. We mechanically find a chart with that property and a no-worse minimum, under the given caps.

## 2. Collision and small-component cases

At current chart, if every active component has rank<=b, optimize and check actual risk and witness. Otherwise choose any oversized component. Include zero as a support marker and enumerate every nonzero pair difference (sum in GF2) of active normals incl zero as candidate pins. This covers a hidden extension with any support collision, including a nonzero frequency becoming constant; it is an allowed branch even if actual signs do not cancel. Branch on both affine values. Hidden target survives its corresponding value. After restriction, recompute exact active support and components.

For the remaining proof suppose a hidden successful extension with normal subspace H* has NO such collision on the present support. Then all normals project injectively, stay nonzero, and no coefficient vanishes. Its residual active matroid is exactly the represented matroid of projected norms, not a smaller canceled bank.

If the chosen oversized component has rank r<=b+k, enumerate all nonzero vectors of its span as additional candidate normals. H* must meet this span nontrivially: otherwise projection injective on the span preserves every internal linear dependence and every component therein, which still has rank r>b. Other projected components can merge with this component, but cannot split its preserved internal circuits. Thus some enumerated vector belongs to H*.

## 3. Long circuit bound and mechanical split witness in the large case

Suppose the chosen component's rank r>b+k. Projection loses at most k dimensions, so its projected vectors cannot all lie in one residual component of rank<=b. Some original fundamental circuit must split between two or more residual components; otherwise every edge of the connected fundamental-circuit graph stayed within one, hence all original component vectors would lie in one.

For any original binary circuit C of length ell, its vectors satisfy exactly their whole-circuit zero sum, and no proper nonempty subset sums to zero, by minimality. Partition its projected vectors by the residual matroid components into g nonempty classes. (If considering a projected-zero vector, place it in its own singleton class; the actual no-collision case has none.) The projected total sum is zero, and spans of distinct residual components form a direct sum. Therefore each class sum in original space belongs to H*. If g>=2, each such sum is nonzero, and any proper nonempty collection of class sums also has nonzero sum: it is the sum of a proper nonempty union of the original circuit. Over GF2 the only possible linear dependence between these class sums is consequently their whole-list zero sum. They have rank g−1, so g<=k+1 (also true for g=1).

The original circuit rank ell−1 drops by at most k under quotient, while projected rank at most g b. Thus

  ell−1−k <= g b <= (k+1)b,
  ell <= (k+1)(b+1).

Every original circuit must obey this length bound if the no-collision hidden comparator exists. In particular if any fundamental circuit of the chosen large component is longer, no no-collision comparator survives at this node; keep the earlier collision branches but no need to generate circuit branches at this node.

Otherwise all fundamental circuits of that component have length <=(k+1)(b+1). Enumerate their nonzero proper subset sums as additional candidate pin normals. In a split fundamental circuit, the sum of one projected-component class is exactly such a nonzero vector in H*, as proved above. This certifies a candidate. There is no guessing of an arbitrary circuit basis, no hidden partition acquisition prerequisite, and no reliance on a generic small circuit assumption: long circuits are excluded only on the hypothetical no-collision comparator branch by the stated rank proof.

## 4. Complete bounded search, complexity and scope

At each node use the collision candidates plus the relevant small-span or bounded circuit candidates, and branch each candidate normal to both affine values. Restrict the true Fourier risk exactly and decrease remaining codimension credit. Completeness follows inductively: if current support is already small-component, exact component minimization does no worse than the hidden word; otherwise either a hidden collision exists and its normal is enumerated, or absence of collisions leads to one of the span/circuit candidates proved above, with a compatible affine value. The successful hidden word remains in the chosen child. Failure at cap yields UNKNOWN for this comparator promise, not generic exact NO; any returned result is checked on the actual physical word.

Per node the number of candidates is at most O(K²+2^(b+k)+K·2^((k+1)(b+1))), using initial support bound K. Depth <=k. Terminal exact local optimization costs O(K 2^b poly(N)). Hence total time exp(O(k log(K+1)+k(k+1)(b+1)+b)) poly(N), within fixed-exponent quasipolynomial if K polynomial and both k,b polylogarithmic. No generic parameter bound is asserted. If risk is the actual odd Q3, exact zero is an exact legal word; near risk is converted using the already verified physical legal trim bound as appropriate.

This is complementary to earlier branchwidth lifting: in a no-collision comparison, the projected full matroid decomposition may indeed give a small original width via the prior k-rank lift theorem. The present algorithm acquires explicit pins and independent component charts, and crucially also handles cancellation of coefficients under projection, where pure full-matroid projection can retain giant components. No claim that earlier branchwidth or other algorithms fail in general.

## 5. Strict actual circuit-sum control beyond support differences

Take s>=2 triples of affine policy readouts

  u_i, v_i, w_i=h+u_i+v_i.

The policy dimension is 2s+1, with shared bit h and independent private u_i,v_i. Implement each w by two previously verified private positive XOR gadgets (24 logical rows). For each of its three readouts use a private equality alias (q,p,t),(q',p,t) and penalty (q,q',P1) with P1 from the second force motif; three such penalty gadgets give nine more rows. All nonpenalty rows in the canonical policy backfill are exact. The shared h connects the logical graph. The 21-fold cloud compiler gives N=693s actual proper connected cubic rows/materials and risk

  Q3=3 sum_i (u_i+v_i+w_i)

on the stipulated odd policy family (integer summands). Its active Fourier normals are exactly the listed 3s lines. Each pair of triples forms a six-element circuit: private u_i,v_i coefficients force any dependence subset to take either all three vectors of a triple or none, and the h coefficient forces an even number of full triples. Thus the union has one connected component rank 2s+1. The hidden h is neither a support vector nor a pair difference (all private projections of the listed vectors are distinct nonzero).

Pin h=0: every triple becomes its own rank-two circuit, independent across private groups. Pin h=1 also splits normal ranks but lacks an exact target. The line h is a proper subset sum of each six-element circuit, so our circuit branch includes it. For s>=4, no support pair-difference pin can achieve rank<=2: its nonzero private support involves at most two triple labels; choose two other triples. Their original six-element circuit projects injectively under that pin and none of its frequencies can merge with external ones (any such difference involves a chosen private triple, absent from the pin). It therefore remains a connected rank-five circuit. The additional circuit candidates are genuinely needed for this decomposition search beyond pair differences. The actual risk itself has E=0 and a trivial Gaussian solution, so this is not a lower bound on that other solver or on complexity.

Independent literal physical controls s=2,3,4,6 with N=1386,2079,2772,4158: 8,864 policy words, 35,792,064 original row checks, 8,860 Fourier coefficient checks. Every actual inventory proper cubic connected, unique exact canonical target. Independently enumerated all one-dimensional normal pins and both values in the pure support controls: for s2 there were 20 splitting pin/value choices, none a support pair difference; for s3,4,6 only the two h values, neither pair difference. These finite choices do not claim actual raw chart equality.

## 6. Strict actual cancellation rather than merely projected normal rank

For size t, let policy h shared, X_i,Y_j and Z_i private independent phase bits. Compute Y'_j=Y_j xor h by t private XOR gadgets. For every i,j add two logical odd rows with bad indicators X_iY_j and X_iY'_j, using their private third readouts fixed by odd parity. For each i append the previously verified six-row portfolio block with risk X_i+Z_i+2X_iZ_i, local complements enforced using one shared private F0 force motif. All other canonical policy rows exact. The logical row count is 2t²+20t+3, physical N=21(2t²+20t+3), connected by the X,Y,h interactions and equality compiler. The literal risk is

  Q3=3[sum_{i,j} X_i(Y_j+Y'_j)+sum_i(X_i+Z_i+2X_iZ_i)].

The full active Fourier bank contains the coupling normals X_i+Y_j and X_i+Y_j+h. Pin h=1, so each pair's signed Fourier coefficients cancel (and the Y/Y+h terms cancel). The entire cross contribution becomes 3t sum_i X_i; the residual active support is t independent rank-two portfolio blocks (X_i,Z_i), with E=3t from the local portfolio terms, still linear. The free Y coordinates no longer occur in the risk. By contrast, projection of the FULL unmerged original normal list to the quotient by h retains a giant connected component via the cross normals, and would not give this decomposition if coefficient cancellation were ignored. No branchwidth lower is claimed.

Literal actual controls t=2,3,4, N=1071,1701,2415, all 9,344 policy words and 21,662,592 row checks. Initial rank component lists [7],[10],[13]; projected full unmerged support [6],[9],[12]; after actual signed Fourier merge [2,2], [2,2,2], [2,2,2,2]. All 4,672 coefficient projection checks and nine component-rank checks passed; residual E=6,9,12, exact canonical target counts after either h value 4,8,16. Thus the acquisition handles a mechanism outside literal normal-rank projection.

## 7. Complete finite acquisition comparison

Independent 120 small pure exact Fourier banks, dimensions 3..5, nonnegative by constant >=sum absolute magnitudes. For 720 codimension/component caps (k=0..2,b=1..2), exhaustive all affine restrictions up to cap tested existence of a small-component chart containing a global minimizing word. The above algorithm agreed in all 546 comparator-YES and 174 no-comparator cases. Visited 26,348 recursive nodes, 49,624 pair-difference candidates, 38,752 enumerated circuit-subset candidates, 138 small-span nodes, 314 long-circuit exclusions of the no-collision branch; 29,518 brute chart checks. Terminal independent component minima checked against exhaustive actual chart minimum 3,054 times. No absent-comparator case is a global solver NO claim. All finite data synthetic mathematical controls.

**Conclusion:** explicit support collisions, circuit subset sums and Gaussian product glue give a mechanically acquired compact minimum law under small hidden affine-pin and component-rank caps. This is a constructive route out of the exponentially small basin and large aggregate excess on independent residual blocks; no generic existence of the caps or universal source compression is claimed.
