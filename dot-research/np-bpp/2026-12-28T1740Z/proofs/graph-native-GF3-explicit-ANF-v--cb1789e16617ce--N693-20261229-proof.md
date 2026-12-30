# Complete rank-parameterized virtual selector acquisition for explicit native GF3 polynomials

Extends preceding complete one-virtual-selector theorem. The present method is complete for supplied cap k on the dimension of an arbitrary linear selector subspace whose **every** affine fiber makes the supplied readout bank degree≤2. It is FPT in k for a fixed input degree bound, and quasipolynomial for k=O(log N) on polynomial-size explicit polynomial banks of unrestricted degree (with necessary degree precheck). C3 independently conceptual FULL PASS. No generic small k, favorable representation, basin, or NP containment.

## 1. Equivalent fiber property and necessary maximum degree

Let V=F3^d with independent native fresh coordinates, V* linear normals. Explicit reduced ANFs are functions in R=F3[z]/(z_i³−z_i), exponents≤2. For H≤V* and W=ann H, consider the property all polynomials restrict to degree≤2 on every affine coset of W, in arbitrary affine linear coordinates of the coset. As before, extend a basis of H to an adapted coordinate chart. Unique grouping by monomials in the remaining coordinates shows this all-fiber property is equivalent to each nonzero reduced monomial having total exponent degree in remaining (W) coordinates at most two: the coefficient polynomial in H coordinates is nonzero iff it has some nonzero reduced coefficient, hence cannot vanish at every pin. If rank H≤k, total degree cannot exceed 2k+2, since each selector variable has exponent≤2. Reduced degree invariant under invertible affine changes, so this necessary precheck is valid in the input chart.

At a node maintain all restrictions of the original bank along a previously selected independent selector space, each expressed in one common quotient coordinate system. Test the bank's maximum reduced degree. If ≤2, success. If >2k_remaining+2, or k_remaining=0 with any high polynomial, reject this node. Rejection concerns only the selector representation for the given cap.

## 2. Nonzero cubic tangent witness from any high degree

The associated graded algebra for the degree filtration of R is A=F3[z]/(z_i³). Linear coordinate changes act on A since cubes are additive in characteristic3. Ordinary coordinate/directional derivations also act on A, because derivative of z_i³ is zero and derivative of any ideal multiple remains in the ideal; derivations commute with linear changes by the chain rule.

Take any selected high-degree polynomial's nonzero homogeneous top P_D in A, D≥3, and a nonzero monomial with exponent vector e. Choose nonnegative multiindex alpha≤e with sum alpha_i=D−3. Apply partial derivative ∂^alpha in A. The chosen term survives with nonzero coefficient: all e_i≤2 and factors are 1 or2, nonzero in F3. Distinct surviving monomials remain distinct because the same alpha is subtracted, so they cannot cancel that term. The resulting nonzero homogeneous reduced cubic p has an explicit ordinary representative with no pure cubes. If a hidden H works on the original bank, the adapted coordinate form of P_D has W-degree≤2, and an arbitrary derivation (linear combination of adapted partial derivatives) cannot increase W-degree. Thus p has that same necessary W-degree≤2 property in A. In particular, on W=ann H its ordinary polynomial restriction is a sum of pure cubes, killed in the reduced cubic top. This is a valid necessary cubic witness even if the supplied original high function has a much larger degree. It need not itself be one of the original readout functions. All final tests use the original restricted bank, not only the witness.

## 3. Cubic derivative branches: bounded candidate witness for a hidden rank k

For any nonzero reduced cubic p, regard its representative as an ordinary homogeneous polynomial (no pure cubes in the input reduced coordinates). D_w p is an ordinary homogeneous quadratic, linear in primal direction w. If H is a working selector of rank≤k and w∈W=ann H, then p|W is a sum of pure cubes, so D_w p vanishes identically as an ordinary polynomial on W by the tangent chain rule. Let q=D_w p, with symmetric quadratic matrix B (half mixed coefficients in odd GF3). Then B|W×W=0 by polarization. Since W has codimension≤k, B has rank≤2k: in a basis consisting of W and a complement of dimension≤k, the square W-W block is zero and the remaining block rows/columns contribute at most 2k to rank. If q≠0, B≠0; here odd characteristic and ordinary homogeneous quadratics are essential.

Moreover in that case H∩im B≠0. If this intersection were zero, ann(W+rad B)=ann W ∩ ann rad B=H∩im B would be zero, so W+rad B=V. Since W is B-isotropic, then B vanishes on all of V, contradiction. Thus a nonzero q tangent direction certifies existence of some hidden selector line inside its measured polar image of dimension≤2k.

Form the derivative map D:V→degree-two coefficient space by its d standard-direction images. Two cases:

* If rank D≥k+1, Gaussian select a subspace U of dimension k+1 where D is injective. For any hidden H of rank≤k, U∩W contains a nonzero direction. Enumerate all projective lines w in U. For each compute q=D_w p, discard if q=0 or its polar rank>2k, and include all projective linear-form lines in its polar image. At least one candidate is in hidden H: take the tangent nonzero w from the intersection, injectivity gives q nonzero, the previous lemma gives H∩im B nonzero. There are at most 3^{k+1} direction representatives and at most 3^{2k} image representatives per direction.

* If rank D≤k, let S=(ker D)^perp, a mechanically acquired linear normal support of dimension≤k. In coordinates with the last directions spanning ker D, p has zero ordinary partial derivative along those directions; their exponents in ordinary p are multiples of3. Since p is homogeneous degree3, it therefore depends on the S coordinates except for pure cube terms in the other coordinates. The nonzero reduced cubic class cannot disappear, since linear changes act invertibly on A. If H∩S were zero, W would surject onto these S readouts (annihilator of image is H∩S). Choose a linear section within W; restriction to the section recovers the same nonzero cubic class modulo pure cubes, contradiction to p|W consisting only of pure cubes. Therefore H meets S in a nonzero line. Include all projective lines of S, at most 3^k.

The candidate union might include lines not participating in any solution. No such line is accepted without the full recursive fiber check. This is a rank-dependent virtual candidate acquisition; it does not assume a line belongs to an original coordinate dictionary.

## 4. Common quotient recursion and complexity

For each candidate nonzero h in the current quotient normal space, extend h to an invertible linear coordinate basis, substitute each of the three values h=β into every current polynomial, and put **all** resulting reduced polynomials into a single common remaining-coordinate bank. Decrement k by one and recurse. Selection is global within the current local readout bank, not a different selector per branch value. If a hidden H contains candidate h, then in this new basis its image modulo span h defines one common subspace H' of remaining normal coordinates. Its fiber offsets may depend on β but all offsets were required in the hidden property. Thus every restricted polynomial satisfies the hidden H' fiber property. The previous witness theorem always provides at least one candidate in H, so by induction a true comparator has a surviving path. Conversely a successful common remaining selector H' implies the full selected space span(h,H') works on every original fiber; lifting accumulated linear forms through the exact basis changes gives output H. Leaf checks are algebraic identity of degree≤2 across every selected fiber, never a finite sample fit. The global rank is exactly the number of acquired independent quotient lines, or smaller if fewer needed. Searching budgets from zero finds minimum rank within the cap.

At most 3^{O(k)} branches per depth and depth≤k: total 3^{O(k²)} nodes. At depth j at most 3^j copies of original readouts in one bank, absorb into that bound. For cubic-only input, all substitutions stay degree≤3 and exact coefficient operations are polynomial in d and original encoding; hence FPT 3^{O(k²)}poly(N) for polynomial-size bank. Same FPT form with degree-dependent polynomial exponent for fixed maximum degree. For arbitrary reduced degree, precheck rejects D>2k+2. Exact substitution can expand to at most d^{O(k)} monomials per readout (no assumption that sparse representation stays sparse), so total 3^{O(k²)} N^{O(k)} in problem dimension/explicit encoding. This is QP for k=O(log N); not claimed FPT uniformly in degree and k. Arbitrary compact symbolic circuits not automatically included. The proof's branch count excludes the independent cost of acquiring the original true readout bank from raw equations; only certified explicit banks are within scope.

## 5. Application to the actual local quadratic-character risk sampler

Use this acquisition independently per original actual row (two determining readouts, or all three), for a measured per-row cap k. If successful, each row has a local virtual selector subspace H_r with exact quadratic branches on every affine fiber in the independent native fresh mode chart. The affine fiber indicator has normalized character l1=1 (average over all dual characters on that selector space). Extend each verified quadratic branch by affine retraction to its fiber, retaining native degree≤2. The prior row-local Fourier expansion and cubic product risk bounds therefore apply unchanged with local virtual selectors: per-row l1≤3^{k+1}; normalized cubic risk l1≤3^{3(k+1)}. Independent residual class orientations add constants to readouts, so no new acquisition needed by orientation. For inverse-polynomial valid low-risk basin and k=O(log N), the positive-tilt two-source sample (C7 theorem) is QP, since its inverse precision has log O(k log N+log N). Actual final orientation/clamp/trim verified physical legal defect. No global common selector dimension needed, no universal small local k or favorable low-risk basin.

## 6. Strict actual controls

### 6.1 Independent quartic block global virtual minimum

The previous connected dense NOR-chain carrier has t gadget readouts u_i whose degree-four top is a nonzero scalar times z_{2i}² z_{2i+1}² in independent fresh selector normals. Their two-dimensional normal planes are independent direct summands. A working virtual H must meet each such plane: otherwise its two restrictions to W are independent, and the top product restricted to W is a nonzero reduced degree-four term, violating the fiber property. Thus rank H≥t, one independent hit per plane. Selecting one original gadget selector per i makes all gadget readouts degree≤2, and all other chain readouts already quadratic, so global minimum rank t. This is stronger than the earlier coordinate union lower, while local rank1 remains sufficient; actual original carrier and controls in preceding standalone notes. No lower bound for arbitrary solver, alternative raw charts, or changed bank.

### 6.2 Degree-six actual AND chain and strict dense coordinate separation

For f independent fresh logical onehot rows (a_i,b_i,c_i), add complement p_i=1−a_i using common force triangle S=1,F=G=H=0. Make two successive cheap satellites: first with logical row inputs x=a_0,y=a_1 and complement y'=p_1, second with x=U_1=a_0 a_1,y=a_2,y'=p_2. Each is three rows
 (U,V,W),(U,y',P),(V,x,P).
Raw relation U−V=x+y−1 gives a common-shift cheap mode once the earlier inputs are fixed. Exact onehot backfill for every binary pair is U=xy,V=(1−x)(1−y),W=x XOR y,P=(1−x)y. Thus U_2=a_0 a_1 a_2, a genuine reduced degree-six function in three independent native ternary fresh modes (each chosen a_i=2z_i²+2z_i). All other readouts are degree≤6. Fix any two of the first three original selectors: all actual logical readouts then degree≤2 for all nine assignments. Rank one impossible analytically by degree bound 2k+2, so exact virtual minimum rank2 on the complete readout bank.

Use f divisible by3 and make dense invertible fresh-coordinate rechart z_0=h_A=Σ of first f/3 new coordinates, z_1=h_B sum of second group, z_2=h_C sum of third. Remaining z_i equal individual new coordinates except one pivot per group; exact inverse solves each group sum. U_2 has nonzero top 2 h_A² h_B² h_C², with a degree-six monomial of exponent2 on each chosen cross-group triple with coefficient2. The preceding coordinate hypergraph criterion includes every pair across distinct groups (each such pair extends to a cross triple). A coordinate selector set must hit all edges of the complete tripartite graph, so minimum at least 2f/3; pin two full groups attains it. The two virtual normals h_A,h_B suffice for the entire bank, even after the dense rechart. This is a strict distinction between coordinate and virtual conditioning on actual readouts.

R=2f+9 logical rows, raw logical dimension1+2f+2 (force1, fresh2 each, satellites1 each); actual 21× standard connected occurrence-cloud compiler gives N=21R proper literal rows/materials, raw dimension 1+2f+2+6R, each material degree3. Physical private affine particular response p_g=0,q_g=1−logical bit, independent other orientations. Every fresh mode tuple satisfies all literal logical rows after the exact satellite backfill, and each such logical word has exactly 2^(4R) physical exact completions. Hence full true physical count3^f·2^(4R). This is deliberately easy YES, measuring representation rank rather than semantic hardness.

## 7. Exact finite controls

Random explicit native GF3 banks: n=3,4, homogeneous max degree3 through6, some with two polynomials; 96 fixed tests. Simultaneous original-bank restrictions by exact reduced linear substitutions. For budgets k=0,1,2 compare the candidate recursion to brute recursion over ALL projective lines at each level, maintaining all branch polynomials. All outcomes agree. Candidate and brute recursion node counts are measured, not a general runtime ratio.
{
  "tests": 96,
  "budgetChecks": 288,
  "cubic": 24,
  "higher": 72,
  "positive": 82,
  "negative": 206,
  "nodes": 3042,
  "bruteNodes": 5776
}

Strict actual degree-six AND-chain: independently exact Gaussian logical ranks and prescribed force/fresh/cheap bit-pin increments; proper, connected, cubic, row distinctness checked on actual physical compiler. All nine dense virtual rank2 branch substitutions checked for every explicit logical ANF (hence every actual affine private response), exact nonzero cross-triple coefficients and forward/inverse native coordinate map verified. Exhaustive all 729 fresh profiles for f=6, and predeclared 270 profiles for each f=9,12 (all main 27 triples times ten deterministic extra-mode choices), all physical literal rows and legal weight checked. Exact count formula above is analytic for unenumerated auxiliary combinations. Finite actual rank2 certificate verified, not a claim to run the worst-case candidate search on those full dense banks.
[
  {
    "f": 6,
    "R": 21,
    "N": 441,
    "logicalD": 15,
    "rawD": 141,
    "topDegree": 6,
    "rankOneImpossible": true,
    "virtualRank": 2,
    "coordMin": 4,
    "crossTriples": 8,
    "logicalBranchChecks": 324,
    "maxBranchDegree": 2,
    "physicalProfiles": 729,
    "physicalRowChecks": 321489,
    "W": 147,
    "D": 0,
    "trueCount": "3^6*2^84"
  },
  {
    "f": 9,
    "R": 27,
    "N": 567,
    "logicalD": 21,
    "rawD": 183,
    "topDegree": 6,
    "rankOneImpossible": true,
    "virtualRank": 2,
    "coordMin": 6,
    "crossTriples": 27,
    "logicalBranchChecks": 432,
    "maxBranchDegree": 2,
    "physicalProfiles": 270,
    "physicalRowChecks": 153090,
    "W": 189,
    "D": 0,
    "trueCount": "3^9*2^108"
  },
  {
    "f": 12,
    "R": 33,
    "N": 693,
    "logicalD": 27,
    "rawD": 225,
    "topDegree": 6,
    "rankOneImpossible": true,
    "virtualRank": 2,
    "coordMin": 8,
    "crossTriples": 64,
    "logicalBranchChecks": 540,
    "maxBranchDegree": 2,
    "physicalProfiles": 270,
    "physicalRowChecks": 187110,
    "W": 231,
    "D": 0,
    "trueCount": "3^12*2^132"
  }
]

No raw external inventory accessed. This theorem measures conditional explicit-function virtual selector complexity, not a universal bound on any actual raw family.
