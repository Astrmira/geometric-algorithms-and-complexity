# Sharp additive r gain from small shared codimension for GLOBAL original rank-one derivative banks

2026-12-28, C3. Short consequence of exact global rank≤1 derivative direct-sum selection and native sharp 2r private stabilizer bound. Imposing a small shared-dual budget can enlarge a bank whose individual FULL original derivative ranks≤1 by at most r, and this is sharp on a conditional actual cubic chart. Hence dramatic improvements from shared-Z acquisition must involve directions of larger full derivative rank (e.g. rank2 with one shared and one private line), not just original rank1. No generic bound on original optimum, no raw or solver lower.

Let actual native odd affine chart and original row polynomial span Q as in previous proofs. Let W0(Q) its translation stabilizer. Denote by M1 the GLOBAL maximum cardinality of independent direction banks of FULL original derivative rank≤1 with derivative dual subspaces mutually direct, including the full zero derivative basis. Previous exact polynomial algorithm computes M1 via actual guard subspaces, plus automatic primal independence for nonzero derivative-direct-sum and independent W0 basis.

Take ANY independent bank of h directions with FULL original derivative ranks≤1, whose intrinsic shared dual overlap Z_* has dimension≤r. Thus their projected derivative dual spaces U_v mod Z_* form a direct sum (previous exact overlap theorem). Partition:
- Outer items: U_v rank1 and its nonzero line not in Z_*, so projected derivative nonzero.
- Inner items: U_v⊆Z_* (includes full rankzero).
Write h_out,h_in counts.

All outer ORIGINAL rank1 lines are independent and their span intersects Z_* trivially: a nontrivial combination in Z_* would project to relation among distinct mutually direct nonzero quotient lines. Let Z'≤Z_* span the ORIGINAL nonzero derivative lines of inner items, rank r'≤r (ignore zero items). Because each inner full derivative dual image contained in Z', its direction lies in W0(P') with P'=ann Z'⊆Q, codim r'. Native 2r stabilizer theorem (previous exact complement-r native table proof) gives

       h_in ≤ dim W0(P') ≤ dim W0(Q)+2r',

first inequality since all chosen bank directions independent. This counts rankzero directions correctly, not assuming all inner nonzero.

Choose r' inner nonzero-derivative items whose abstract full dual lines form basis of Z' (by actual Gaussian). Together with ALL outer items their nonzero derivative lines are mutually direct: outer span independent from Z', inner chosen basis independent. Thus these form a legitimate full-Q rank1 direct-sum bank. Primal independence automatic for nonzero derivative direct sum, and can append ENTIRE basis of W0(Q) independently (prior theorem, because all nonzero maps plus stabilizer directions no nontrivial mixed relation). Therefore by definition of M1,

       M1 ≥ h_out + r' + dim W0(Q).

Combine:

       h = h_out+h_in ≤ M1+r' ≤ M1+r.                         (1)

This holds even if original chosen bank includes no full-zero directions, or Z rank smaller than supplied cap, because we used global optimum with full W0 included. If no original rank1 derivatives, M1 consists just translation stabilizer; shared low-dimensional budget cannot create arbitrarily many additional directions of FULL original rank1 (zero possible directions remain zero). This does NOT bound a private-rank≤1 bank whose FULL original derivative ranks may ≥2 due shared equations.

Sharp same actual conditional chart from previous native stabilizer factor2 proof: connected proper cubic occurrence-cloud of r logical private rows plus bridge rows, explicit conditional z=0 and canonical private split; exact branch independent phase variables a_i,b_i, original nonzero target polynomials q_i=a_i b_i on disjoint pairs (all actual payload copies counted). Q rank r, W0(Q)=0. A nonzero phase direction touching a pair yields nonconstant derivative among a_i,b_i,1+a_i+b_i; across different pairs their homogeneous supports disjoint, so rank equals number of touched pairs. Hence any FULL-rank1 direction confined to one pair, dual line exactly its row-basis coordinate. Global full derivative-direct-sum optimum M1=r (one per pair). Bank of all 2r coordinate directions independent, each full derivative rank1, intrinsic Z_*=Q* rank r (each row line repeated twice). Thus shared budget r permits h=2r=M1+r, equality (1). Conditional chart actual YES, no claim all raw targets lie in this chart or direct highgirth recurrence.

So there is a sharp additive bound for overlapping original rank1 derivative banks in native row geometry, even though abstract unrelated subspace families may show different surplus. To obtain macroscopic shared-allowance gain with small r one must allow higher original derivative ranks (private low-rank plus shared overlap), exactly the scope of prior supplied-Z/private-only acquisition and sparse correction. No generic lower/upper on full target solving difficulty.
