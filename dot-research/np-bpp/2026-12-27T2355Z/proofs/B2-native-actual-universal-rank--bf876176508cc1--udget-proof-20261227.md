# Universal rank≤4 whole-normal-flat Boolean hulls cannot lose finite index alone

2026-12-27. General exact theorem for true integer-valued affine Boolean readouts; the fixed E7 first rank-five flat is sharp in this abstract rank sense. Low-rank real affine dimension LOSS or empty menu remains possible. Complete fixed rank-four finite classification of 4368 Boolean simplices by exact Cramer arithmetic; no physical stock search. Also bounded-exponent finite-index refinement budget. No universal solver or higher-rank extrapolation.

## 1. Setup and determinant bound

Use a true integer-affine projected basis readout lattice a+W⊂Z^r of full rank r (a∈Z^r), with all dependent actual readouts affine rational functions f_i(y) known integer-valued on a+W. The exact simultaneous Boolean menu is

    P = { y∈(a+W)∩{0,1}^r : f_i(y)∈{0,1} all i }.

Assume P nonempty of FULL real affine rank r. For menu point p0, its integer affine hull direction H_P=span_Z(P−p0)⊂W, full rank. This section asks whether H_P proper in W, i.e. finite-index-only strict refinement. Any earlier real rank loss/empty menu is excluded from this finite-index claim.

Choose r independent difference columns from P−p0. In each coordinate every column entry is either 0/1 (if p0 coordinate0) or −1/0 (if p0 coordinate1). After common row sign flips obtain a 0/1 square r×r matrix D with same absolute determinant. Bord it with first row and column all1 and lower right matrix 1−2D, making an (r+1)×(r+1) ±1 matrix. Subtract first row from every other; its determinant absolute value is 2^r |det D|. Hadamard gives

    [Z^r:H_P] divides |det D| ≤ (r+1)^((r+1)/2)/2^r.

Thus B_r=floor((r+1)^((r+1)/2)/2^r) is a uniform index bound, sharper than r^{r/2}. Exact small values B_1=1, B_2=1, B_3=2, B_4=3, B_5=6. Moreover [Z^r:H_P]=[Z^r:W]·[W:H_P]. If rank r≤4 and H_P proper in W, then this index is 2 or3 (prime), forcing [Z^r:W]=1: the old integer direction image MUST be primitive full Z^r. Thus a nonprimitive projected integer lattice of these ranks cannot have a same-rank proper hull. This extends beyond the original E7 specific checks. It does not claim every low-rank Boolean hull has index1 in the ambient Z^r; it claims no finite-index LOSS relative to the true prior W.

## 2. Analytic proof for rank≤3

For r≤2 determinant bound1 proves directly.

For r=3 a hypothetical finite-index loss forces W=Z^3 and H_P index2. Move p0 to 000 by coordinate complements (integer unimodular affine cube map). Any independent three menu difference columns form a 3×3 0/1 determinant of absolute value2, because nonzero determinant divisible by H_P index2 and maximum2. Such columns must be exactly the three distinct weight-two vectors 110,101,011:
- If a column has weight1, expand determinant along it, absolute value at most1 for any 2×2 0/1 matrix.
- Weight0 impossible. If any column is 111, the other two have weight≥2, are distinct, neither equals111 (independence), so weight2; direct determinant check has absolute value1, by permuting coordinate positions.
- Thus all have weight2 and distinct.

The menu contains the even parity tetrahedron 000,110,101,011. Its difference lattice has determinant2 and is exactly even-sum sublattice (parity inclusion and equal index). Since H_P has that same index, all P must lie in this tetrahedron: the cube contains only four even-sum vertices. Hence P is exactly the tetrahedron.

But because W=Z^3 and f_i integer-valued on the entire prior affine lattice, every dependent affine readout has INTEGER coefficients and integer offset: evaluate at y and y+e_j to determine its integer slope, then at origin (a+Z^3=Z^3). Any integer-affine function f Boolean at all four even tetrahedron points must be either constant0/1, one coordinate or its complement. Indeed if f(0)=0, write f(x)=u x1+v x2+w x3 with integers u,v,w. The three sums u+v,u+w,v+w lie in {0,1} and their total is even. Thus either all three zero (u=v=w=0) or exactly two ones (one of u,v,w equals1, others0). If f(0)=1 apply the same to 1−f. Every such form is Boolean on the entire 3-cube. Therefore ALL dependent actual readouts are Boolean on every cube point, contradicting menu tetrahedron. Finite-index loss impossible.

This explicitly distinguishes an already nonprimitive W equal to a parity tetrahedral lattice: its Boolean menu can generate W and support a newly verified affine virtual bit, without ever losing index relative to W. In that case dependent readout coefficients can be fractional in the ambient Z^3 but genuinely integer-valued on its true prior W. The contradiction above correctly used the forced primitive W assumption.

## 3. Complete fixed rank-four classification

For r=4 a finite-index loss again forces W=Z^4 and index j=[Z^4:H_P] either2 or3. Since P has full affine rank, choose any affinely independent subset Q of five Boolean vertices. The affine design matrix A_Q has rows (1,q1,q2,q3,q4), q∈Q. Its absolute determinant equals a full rank difference determinant, divisible by j, so must be2 or3 (not1) by the bound in §1.

For each such actual cube simplex Q, consider ALL integer-affine functions f(y)=c+vᵀy that are Boolean on Q. These are easily enumerated exhaustively without coefficient bounds: choose their five values w∈{0,1}^5; invert unique A_Q or compute Cramer coefficients; keep iff all coefficients integers. This is a complete list because Q affinely independent. Then define

    P_full(Q) = { y∈{0,1}^4 : every enumerated integer-affine f is Boolean at y }.

Every possible actual menu P containing Q on primitive W MUST CONTAIN P_full(Q): every actual dependent readout is one of the enumerated forms (Boolean on Q, integral affine coefficients), and the actual menu restricts only some of this list. Therefore if the integer difference lattice of P_full(Q) is full Z^4 for every non-unimodular simplex Q, any putative actual P has full hull, contradiction.

**Predeclared finite control:** exactly all binom(16,5)=4368 subsets of five distinct vertices of the four-cube, no adaptive selection and no changed instance. Compute all affine determinants by exact small-integer recursion. Complete histogram absolute determinant:

    0:1360, 1:2672, 2:320, 3:16.

The 1360 degenerate subsets do not span. The 2672 unimodular subsets directly force full affine integer hull for any containing menu. Exactly 336 remaining non-unimodular simplices were checked by the complete 32-value assignment Cramer procedure. For each retained affine coefficient vector, verify exact substitution on all five input points; evaluate whole cube by exact integers. Check HNF-equivalent full-lattice criterion from gcd of determinants of all affine-independent 5-subsets of P_full: for a fixed menu base p0 all difference maximal minors are such affine simplex determinants, and allowing any simplex yields the same gcd (subtract base, express determinants multilinearly); equivalently standard exact integer-column index criterion. Stop gcd accumulation only when it reaches1, which already proves full lattice. The menu contains Q by construction, so rank full.

Complete result (absolute det Q, #distinct integral affine Boolean forms including constants, |P_full|, integer hull index, multiplicity):

    2,16,9,1,320
    3,10,16,1,16.

Zero failure. In particular every det2 simplex has a nine-point maximal simultaneous-form Boolean menu of full index1; every det3 simplex has full 16-point cube and only ten trivial integral affine Boolean forms. All 4368 cases accounted. The finite enumeration used safe small exact integers (determinants ≤3 on affine simplex design, cofactor determinants of entries0/1, Cramer arithmetic integer divisibility, no floating tolerance). Portable replay below. No variant tuning or native raw stock.

It follows that for every rank≤4 whole-normal-flat Boolean projected menu, if the Boolean menu has full real affine rank, its integer-affine hull is EXACTLY the old true projected integer affine lattice. This is a general theorem for arbitrary actual integer-valued readouts, not just the E7 dictionary. For rank4 with proper old nonprimitive index, no loss is possible already by prime index bound, independently of enumeration.

## 4. Sharpness at rank5 from fixed prior E7 flat

The previously frozen exact E7 first rank-five proper normal flat gives an actual primitive five-coordinate profile image Z^5 and fifteen integral affine dictionary labels. Its six true simultaneous Boolean menu points

    00010, 00100, 01000, 01111, 10000, 10001

have full affine rank5 but integer hull first-four sum odd, index2. All dependent coefficients are integer on Z^5, verified in the original physical N945 construction. The actual rank5 tight joint block plus new scalar readout proves exact integer NO after this refinement; that physical result and metric scaling are separate independently audited proofs. Here it certifies sharpness of the abstract claim: rank≤4 pure index loss impossible, rank5 possible. No assertion higher rank closure suffices in general. Note this theorem is not the rank≤5 direct affine-envelope barrier (that is a different operation and classical Erdahl input). Nor does it prove rank≤4 closure never changes a chart: real rank drops and empty menus can occur.

## 5. Bounded exponent of fixed-bank same-real-rank closure, and primary decomposition acquisition

For any rank cap k≥1 define B_k as the integer determinant bound of §1 and M_k=lcm(1,...,B_k). The bound monotone in k (or use max_{r≤k} B_r, equivalent safe definition). Every full-rank projected menu hull contains M_k Z^r: its index in Z^r is an integer ≤B_k, the finite quotient is annihilated by its order, and that order divides M_k.

Now fix an original true Boolean-readout bank, all its readout linear parts integer on the stage-start homogeneous lattice L_0. Consider ANY sequence of target-safe same-real-rank flat-hull strict updates of rank≤k within this fixed bank. Then

    M_k L_0 ⊂ every refined L_j.

Induction: if M_k L_0 belongs to L_j, for any new readout basis J chosen in fixed bank and h=M_k h0, h0∈L_0, its homogeneous readout vector is M_k times an integer vector (crucial original-bank integrality). This belongs to M_k Z^r⊂H_P of the new full-rank menu hull, so h lies also in L_{j+1}. Thus the entire finite quotient L_0/L_final has exponent dividing M_k, independently of number or overlap of updates. This is an exact exponent bound, not a bound on torsion rank/order; e.g. many independent rank5 E7-menu copies yield arbitrarily many Z/2 factors. Graph independently suggested determinant-lcm observation and confirmed no duplicated freeze.

For arbitrary adaptive introduction of new virtual readouts that are integer only on the *current* refined lattice, the fixed-bank induction need not hold relative to initial L_0. The exponent might accumulate across such phases. Nevertheless every same-rank rank≤k individual index is ≤B_k, so every prime dividing any such new finite-index quotient is at most B_k, even across bounded or unbounded numbers of phases. This prime-support claim follows simply by multiplicativity of nested finite subgroup indices, no new integrality assumption. Real affine rank drops are separate and may require new prime/quotient reasoning relative to a new saturation; do not apply this full-rank bound blindly across them.

For a primitive original equality chart L_0, and a same-real-rank sequence L_q⊂L_0, ambient torsion of Z^E/L_q is exactly L_0/L_q since L_0 saturated and common real span; thus all its primes ≤B_k. For nonprimitive original chart, exact sequence with old ambient torsion shows only original primes plus these bounded new primes can occur; original factors may be given separately. Given exact Smith invariant factors of the final lattice, factor their known small-prime parts by trial divisibility up to B_k (deterministic integer arithmetic), not arbitrary factoring. For k=O(log N), B_k≤exp(O(log N·log log N))=N^{O(log log N)}; trial range is quasipolynomial even if actual factorization not provided. The exact primary decomposition required by our conservative free+torsion cut-width acquisition can therefore be mechanically obtained for this bounded-rank same-span closure class (starting primitive or old factors known). This complements the intrinsic interface exact sequence/entropy update theorem, but does not guarantee small primary connectivity or small final width. For k≤4, no finite-index-only updates at all (stronger theorem above).

## 6. Reproducibility and scope

Replay artifact:
c7-universal-rank4-flat-Boolean-menu-all4368-simplex-integral-affine-Cramer-replay-20261227.js.

It implements exactly the reported complete fixed enumeration, all coefficients/divisibility checked, compact histogram no failure. This is finite exact mathematical classification of all possible primitive rank4 full-dimensional integer menu hull refinements via the complete simplex argument, not empirical inference from random samples. Prior E7 rank5 exact data independently audited. The exponent theorem is analytic. No generic small rank, general solver, arbitrary NP claim or new physical highgirth result.
