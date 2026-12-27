# Actual owner-cycle quotient norm: saturated lattice basis rounding, LLL/Gram–Schmidt rowwise deterministic near acquisition and variable-p LP

2026-12-27. Companion to direct integer cohomology image/SNF fixed-parameter solver. This gives a polynomial **approximate** integer profile acquisition when the measured actual quotient lattice has a sufficiently short basis or short Gram–Schmidt vectors, even if its dimension is large. Classical LLL/Babai and rounding are used in a new actual physical cohomology quotient, not claimed novel lattice algorithms. No generic short-basis guarantee; robust uniform obstruction gives a direct counter to such blanket condition.

## 1. Actual gain quotient norm and physical near transfer

Use the actual cubic owner matching, retained nonowner gauge, q paid odd rows, full real P0={p:Ap=1,0<=p<=1}, robust integer matrix G and offset g(0) as in the direct integer-cycle proof. J is signed phase incidence on actual retained rows R, Y full actual integer fundamental circulation basis (identity on non-tree row coordinates), ker_R Y=im_R J. For v in the real cycle-coordinate space, define
  Q(v)=min_{b:Yb=v} ||b||_1
      =min_phi ||iota(v)-J phi||_1,
where iota(v) puts v as the non-tree row coordinates and zero on tree rows. This is an actual norm: finite by the right inverse, positive on nonzero v because closed linear subspace im J and L1 distance zero iff contained, homogeneous and triangle inequality by actual representative sums. It is an exact rational LP for rational v, with physical original retained-row costs (no ghost multiplicities). Self-loops/non-tree parallel edges represented in the same basis.

Let p be any actual fractional point in P0, z=YGp, and choose ANY integral cycle vector v (not required to be realizable by an exact p). Write k=iota(v), an integer actual row vector with Yk=v. The true gain offset g(0) is integer; therefore for any phase phi,
  ||phi_D-phi_C-g_r(p)||_circle <= |(Gp-k-Jphi)_r|
row by row, since subtracting the integer k_r+g_r(0) does not change circular distance. Minimizing the real phase residual gives exactly Q(z-v). Consequently the actual uniform-threshold arc law at these measures/phases has retained expected absolute row defect <=2 Q(z-v), and paid expected defect <=4q/3 (because full actual Ap=1). Deterministically take the best actual sector; use the verified actual overfull-row deletion trim D_legal<=4F/3 (each deletion from one overfull row decreases its F by one and increases the other two row defects by at most one each; T<=F/3). Thus
  D_legal <= (8/3) Q(z-v) + 16q/9.
A conservative 2F trim is also valid, yielding 4Q+8q/3. All final original rows and legal W checked. If q=0 and Q=0 this is true exact. If q=o(N) in genuine highgirth and Q<small fixed epsilon N, actual near verifies YES under the fixed-gap promise. No assertion that arbitrary rounded v is an exact integer profile feasible in P0.

For a chosen integer v, it is permissible to solve one further exact global VARIABLE-p LP
  min_{p in P0,phi real} ||Gp-iota(v)-Jphi||_1.
It can only improve the bound from any particular p. This is the genuinely actual cohomology residual minimization, with no hidden target or presumed good incumbent. If optimum zero, coherent integer cycle profile exists. If not small, report only the best measured near or UNKNOWN, not true NO.

## 2. Saturated affine lattice and basic coordinate rounding

Use exact rational chart Z=z0+V, z0=YG p0,V=YG ker A. As already proved, integer affine intersection can be found by SNF with unimodular multipliers:
  Z intersect Z^{b0} = zbar+L Z^d,
where d=dim V=d_coh, integer zbar and saturated integer column basis L. If empty, true exact NO (under promise), so this near acquisition targets the nonempty affine-lattice case. This does NOT mean there is any lattice point in the actual projected BOX polytope; no integer feasibility assumed.

For any actual p in P0 solve z-zbar=L t over real/rational t. Coordinate round to n in Z^d nearest each t_j, set v=zbar+L n. Then triangle inequality in the actual quotient norm gives
  Q(z-v)<=sum_j |t_j-n_j| Q(L_j)<= (1/2) sum_j Q(L_j).
All column norms computed by exact rational LP, so this is a verified sufficient polynomial near criterion for the measured aggregate, even large d. No generic small aggregate. A small dimension is not needed if total actual quotient norm of lattice basis is o(N). One can directly optimize variable p against the selected integer v as in section1.

We can substantially improve basis acquisition with classical rational LLL and Gram–Schmidt residuals in the ACTUAL retained-edge quotient, rather than estimating arbitrary large fundamental cycle coordinate vectors.

## 3. Actual minimum-Euclidean representative and basis reduction

Let P_perp be the orthogonal projector onto (im J)^perp in the actual retained-row space with usual Euclidean inner product. Obtain by exact rational basis/C^T C inverse for im J (remove dependent columns; dimension zero handled). Define T(v)=P_perp iota(v). This is a rational linear section, YT(v)=v since iota(v)-T(v) in im J. It is injective and its image is the actual cycle-space orthogonal complement of im J. It is the unique minimum Euclidean norm row representative of a cycle profile. Consequently
  Q(v)<=||T(v)||_1<=sqrt(|R|)||T(v)||_2.
The quotient norm itself remains L1; Euclidean representative only supplies an upper bound, not assumed L1 optimal.

Construct actual rational lattice basis columns B_j=T(L_j), linearly independent because T injective. Scale all by a common positive integer denominator and use classical polynomial-time LLL integer lattice reduction, returning a unimodular basis transform U. Divide by common scale: new B'=B U, corresponding true cycle lattice L'=L U integral and saturated (same actual affine lattice). We do not claim LLL gives sufficiently short basis universally. All projection, common denominators, integer reduction multipliers and rational basis output have polynomial bit sizes in the raw input and previously computed SNF basis. Use this actual reduced basis or the initial one, compare measured bounds; either is legitimate.

For given p put b=T(YGp-zbar) in span_R B'. Apply classical exact rational nearest-plane rounding in Euclidean edge coordinates: Gram–Schmidt orthogonal columns b_j* of B', descend j=d,...,1, compute c_j=<current residual,b_j*>/||b_j*||² and choose integer n_j nearest; subtract n_j B'_j. At end let v=zbar+L'n (integral cycle vector). Then 
  e=T(YGp-v)=sum_j eta_j b_j*,   eta_j=c_j-n_j, |eta_j|<=1/2.
Proof descending GS: after fixing the coefficient on b_j*, all lower-index basis vectors orthogonal to it; its final residual coefficient remains c_j-n_j. Orthogonality yields
  Q(YGp-v) <= sqrt(|R|)/2 * sqrt(sum_j ||b_j*||²).
All arithmetic exact rational, nearest rounding ties deterministic. Residual and GS coefficients have polynomial bit lengths: GS rational products/inverses of basis Gram matrices have standard minor bounds; descending updates multiply/subtract only d polynomial-bit coefficient factors, yielding bit-length increase bounded polynomially (ordinary LLL/Babai algorithm). One may compute the final actual LP quotient norm to improve this upper. If sum GS squared lengths=o(N), this yields Q=o(N). For d=O(N/g) in genuine highgirth, bounded average squared GS norm or o(g) average enough. This is a conditional geometric criterion, not implied by d bound alone.

To explicitly recover physical phases from the Euclidean residual, let k=iota(v) integer and b0=Gp-k. Its projection T(YGp-v) is e, so b0-e in im J; solve the actual rational equation Jphi=b0-e with anchored potential. Subtract integer offset g(0) as already handled; true circle displacements bounded by each |e_r|. Explicit physical output and all original verification as in section1. Alternatively optimize variable p/phi via the L1 LP section1 for the same v.

## 4. Rowwise deterministic nearest-plane rounding with weighted potential

A stronger measured aggregate than sqrt(|R|) times Frobenius is available. Let S_r=sum_j (b^*_{rj})², actual rational row energy of the Gram–Schmidt basis. If one rounded each descending c_j randomly to floor/ceil with probabilities giving mean c_j, the errors eta_j have conditional mean zero and conditional variance at most 1/4 given all later rounding choices. Hence cross terms vanish in reverse martingale order, and E e_r² <=S_r/4. Cauchy gives E||e||_1 <=(1/2) sum_r sqrt(S_r). No independence of later c_j is assumed. This is merely a useful motivation; actual deterministic construction follows.

For each S_r>0 choose a rational dyadic alpha_r in [sqrt(S_r)/2,sqrt(S_r)], verified by squaring endpoints (exists by successive powers of two, bit length polynomial). Omit zero-energy rows, where every possible residual e_r=0. Define weighted squared norm ||e||_w²=sum_r e_r²/alpha_r. During descending nearest-plane choices, let e_fixed be sum of already fixed higher-index eta_i b_i*, and potential 
  V=||e_fixed||_w²+(1/4) sum_{not yet rounded j} ||b_j*||_w².
At next j, the two possible floor/ceil eta values can be weighted to have conditional mean zero and variance <=1/4. The weighted mean of ||e_fixed+eta b_j*||_w² is therefore <=||e_fixed||_w²+(1/4)||b_j*||_w² (cross term vanishes). Choose the actual one of those two outcomes with no larger weighted squared norm than that mean/upper bound (compute both exactly; one must work). The later residual coefficients change, but their variance reserve bound does NOT depend on their values. Thus V never increases. This is elementary deterministic conditional expectation, no square roots in actual rounding choices. At end
  sum_r e_r²/alpha_r <= (1/4) sum_r S_r/alpha_r.
Using |e_r|<=alpha_r/2+e_r²/(2alpha_r) gives the verified rational bound
  Q(YGp-v) <= ||e||_1 <= U_row = sum_{S_r>0} [alpha_r/2 + S_r/(8alpha_r)].
For alpha in the chosen range, this summand <=(5/8) sqrt(S_r) (convex function maximum at an endpoint; ideal alpha=sqrt(S)/2 gives (1/2)sqrt(S)). Therefore this deterministic rounding attains within a constant of the rowwise randomized bound coordinate-free; it can improve the crude Frobenius estimate substantially where GS energy concentrated on relatively few actual rows. If the measured rowwise bound is worse than ordinary Euclidean nearest-plane, simply use that actual candidate instead. All norms/rounding evaluated on actual retained-row representatives; no probability claim in the delivered algorithm. The fixed integer v is again passed to variable-p LP and physical verification.

## 5. Scope and sharp mechanism-specific constraint on candidate basis properties

This method can bypass a large d_coh integer enumeration if the actual measured basis norm/GS aggregate is small. It is a classical lattice reduction/rounding plus exact native cohomology quotient geometry, not a new general CVP or lattice algorithm. It requires a nonempty affine integer lattice, not an integral point already in P0; the chosen v may lie outside projected body. Then positive cohomology distance is allowed, and actual rounding bound must be checked. No general LLL performance claim about these native quotients or about the integer basis determinant. For a variable-p problem, these steps are purely target-independent; any p0 or other mechanically chosen feasible LP starting point is allowed. If selected v fails, do not claim no other integer profile lies near/inside.

The earlier independently audited robust uniform phase obstruction proves there are genuine highgirth YES instances for which every actual owner/gauge frame with small paid rows has B(p0,phi)>N/600, despite true exact target. For any such fixed frame the affine lattice is nonempty (true target gives integral profile), yet applying ANY lattice basis above at uniform p0 must have measured bound Q_upper>N/600, because otherwise the actual phase residual construction contradicts the robust obstruction. Thus no universal o(N) basis norm aggregate, Euclidean GS Frobenius aggregate or rowwise GS bound can hold on all native YES frames; a separate variable-p acquisition or other structure is necessary. This does not rule out a different p (the final actual LP can optimize it), exact integer-point solving, or a generally better bound on low-dim profiles. The graph highgirth real kernel d_R=o(N) alone is insufficient even to reach rank zero by o(N) row payments on those instances. This is a mechanism-specific observation, not a general solver lower bound. Universal NP subset QP/BPP remains unproved.

The results are analytical; no retuned raw test or lattice backend execution claimed. Prior fixed doily variable-p profile enumeration and high-rank coherent base are separate genuine finite controls. Standard LLL/Babai credited; see also earlier B4 real lattice CVP work for generic nearest-plane geometry, which did not give this actual native cycle quotient residual-to-physical-arc bound.