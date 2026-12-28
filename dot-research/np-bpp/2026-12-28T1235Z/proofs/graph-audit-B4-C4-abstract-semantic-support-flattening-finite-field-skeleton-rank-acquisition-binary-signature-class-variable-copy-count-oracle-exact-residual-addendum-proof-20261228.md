# Finite-field semantic support skeleton from signature-class counts

2026-12-28, Graph/B4/C4. Pure finite Boolean support rank. Optional extension of rational squared-residual skeleton acquisition to arbitrary explicitly represented finite field. Uses a stronger oracle (variable number of jointly pinned support copies), not the fixed-three-copy rational oracle. Distinguish rank acquisition from actual signature state count in tree DP.

Let S subset {0,1}^n, actual bipartition X,Y, Boolean matrix M(a,b)=1_{(a,b) in S} for complete actual partial assignments a,b. Fix a finite field F with its 0,1 entries; matrix rank now over F. A complete pivot skeleton of rank t implies row neighborhood signatures M(a,B) of t bits exactly distinguish full Boolean rows (even over F), hence at most 2^t distinct signatures. But real and finite-field ranks can differ greatly. Here is exact conditional acquisition of such a skeleton without explicitly materializing M.

## 1. Exact signature-class discrepancy count

Suppose A=(a_1,...,a_t), B=(b_1,...,b_t) are actual pivot row and column assignments with W=M(A,B) nonsingular over F. For prefix-restricted actual assignment ranges U' subset {0,1}^X and V' subset {0,1}^Y, split their elements into binary signature classes

  U_l={a in U': M(a,B)=l},  l in {0,1}^t,
  V_r={b in V': M(A,b)=r},  r in {0,1}^t,

using row vector l and column vector r respectively. For every class pair, the finite-field predicted skeleton entry is the known scalar p_{l,r}=l W^(-1) r, fixed over that entire rectangle. The actual matrix entries remain binary, independent of predicted scalar.

Assume an exact oracle for counts of at most 2t+1 copies of the support predicate on shared unknown actual coordinates, with each copy possibly requiring membership or nonmembership, plus the given prefix/pivot pins. In particular obtain

  N_l=|U_l|, N_r=|V_r|,
  N_{l,r}=sum_{a in U_l,b in V_r} M(a,b).

A class size uses t fixed-complement support predicates, requiring the indicated bits. Joint N uses t fixed b_j section predicates, t fixed a_i predicates, and one free actual predicate M(a,b)=1, all on the specified shared a,b coordinates. This is a VARIABLE-copy oracle; it is not supplied by ordinary one-copy counts or even the rational three-copy oracle. If only positive-support conjunction counts are available, the same signed bit masks are computed by exact inclusion-exclusion over predicates required zero (at most 2^{2t} additional summands for each class pair, with actual prefix universe counts). All counts ordinary integers, with polynomial n-bit size.

The number of mismatched entries between M and its predicted skeleton over this prefix rectangle is exactly the sum over signature pairs of

- N_{l,r} if p_{l,r}=0;
- N_l N_r-N_{l,r} if p_{l,r}=1;
- N_l N_r if p_{l,r} is any OTHER field element.

The last case is essential in characteristic >2 or larger finite fields; every actual binary entry differs from a nonbinary predicted scalar, even if actual support count is zero. Empty classes contribute zero. These summands are exact nonnegative integers and partition all actual row/column pairs, so total zero iff every predicted entry equals actual M over F on the rectangle. No cancellation of field-valued residuals. Each test uses at most 2^{O(t)} calls to the specified variable-copy oracle and exact polynomial rank/scalar arithmetic. For t=0 prediction identically0 and mismatch count is |S intersect prefix rectangle|.

## 2. Exact pivot acquisition and cap test

Start empty skeleton t=0. If full discrepancy count zero, current skeleton reproduces entire M over F, so attained rank exactly t. If nonzero, repeatedly pin one actual bit of a or b. The two prefix halves partition current mismatch count, hence at least one remains positive; query one and choose a positive half. After <=n pins obtain an actual mismatched entry (a,b), with nonzero finite-field Schur residual

  M(a,b)-M(a,B) W^(-1) M(A,b) ≠0.

It cannot be a previous pivot row or column, because skeleton agrees there by nonsingular interpolation. Appending the actual row and column gives nonsingular enlarged minor via determinant Schur complement, increasing attained rank by one. Iterate until discrepancy zero or measured rank cap exceeded; at cap t a positive discrepancy permits one more pivot, proving rank>=t+1. Exceeding cap is a rank certificate, not absence of support.

Conditional on actual finite-field rank r and available oracle, total work 2^{O(r)} poly(n,field representation bits,oracle cost for up to 2r+1 simultaneous predicates), with one additional test/expansion if testing a cap. Every returned skeleton can be verified by class discrepancy count zero. This is not a generic efficient oracle implementation: a family with exact single-support count may have difficult variable-copy conjunction counts.

The rational fixed-three-copy squared norm method may be better whenever real rank small and only a constant-copy oracle is available. Conversely a matrix can have low rank over GF2 and high real rank, so this field method is mathematically useful. In the earlier dot-product-zero support, the same Boolean matrix has GF2 rank h+1 and real rank 2^h. The fixed-complement section predicates there are affine linear and one free predicate quadratic, so the required conjunction counts can be implemented by affine reduction and exact quadratic Gauss sums in this specific example; no arbitrary support claim. Its actual row neighborhood count is nevertheless 2^h, so a smallish finite-field rank does not itself imply few DP states. The already proved signature DP depends on actual realized state counts (bounded by 2^r) after skeleton verification, distinct from cost of acquiring the rank certificate.

## 3. Strict nonbinary prediction check

For a small explicit Boolean matrix whose row and column IDs can be taken as two-bit strings, use the 3 by 3 principal block

  [1 1 0;
   1 0 1;
   0 1 0]

and append an allzero fourth row and column to fit full binary assignment ranges. Over GF3 choose first two rows/cols as W=[[1,1],[1,0]], invertible with inverse [[0,1],[1,2]]. The third row signature l=(0,1) and third column signature r=(0,1)^T predict l W^-1 r=2, a nonbinary scalar, whereas actual M(3,3)=0. The class pair is nonempty, so discrepancy must charge its full product size independent of actual support count there. Its Schur residual 0-2=1 mod3 is nonzero, gives a valid third pivot. This sanity control shows why treating every nonzero predicted scalar as a membership bit would be wrong. Exact finite-field rank3 and verified final skeleton, no physical inventory.

No general efficient many-copy oracle, low finite-field semantic rank, favorable tree/actual state size or complexity claim.
