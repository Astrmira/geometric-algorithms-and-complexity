# Actual onehot moment extraction via row-span minimal projectors and sparse-support commutator kernel certificates

This is a conditional source-level algebraic criterion complementary to B4's independently audited almost-flat rank-jump-one universal theorem and separate full-active-defect-rank theorem. It uses the ACTUAL onehot row constraints to make commutators true physical homogeneous-kernel vectors, and eliminates them by a verified sparse-support column-independence test. It allows rank-deficient active defect maps, and arbitrary finite supplied exact moment order/rank jump under explicit row-span and pair-exclusion conditions. No blanket rank-gap2 or general low-degree integrality theorem; abstract jump2 obstruction remains. We correct an important possible overstatement: Y B_i symmetric only controls Y on im B_i for rank-deficient B_i, not the entire image of Y. Thus disjoint defect rowspaces ALONE are NOT used as general commuting criterion. Full/common defect-image cases below rigorously suffice; other pair exclusions can be certified by separate exact linear identities. No raw stock test.

## 1. Actual Boolean degree-2t Gram setup and row orthogonal ranges

Take exact normalized Boolean pseudoexpectation L of degree2t, t>=2, on actual n Boolean materials and actual onehot row constraints. PSD on squares degree<=t, all degree-admissible Boolean x_i²=x_i identities, and at least L((sum_{i∈r}x_i-1)²)=0 for every actual row r. Use actual Gram spaces H_t, H=H_(t−1), E=H_t⊖H as in B4. Let anchor h=[1], rank jump r_E=dim E not assumed small. For each i true multiplication M_i:H→H_t, [p]↦[x_i p], well-defined contraction by L((x_i p)²)+L(((1-x_i)p)²)=L(p²). Self-adjoint compression T_i on H, defect B_i:H→E. Then
  M_i=[T_i; B_i],
  M_i^* M_i=T_i,
  M_i^* M_j=M_j^* M_i,
  T_i-T_i²=B_i^* B_i.
All exact degree allowed, use adjoints in real Gram metric. Define active if B_i≠0, inactive otherwise.

We use actual onehot rows for STRONGER properties, not generic Boolean moment matrices. Let l_r=sum_{i∈r}x_i−1. Its Gram vector is zero by L(l_r²)=0. Multiplication preserves norm-zero when degree remains<=t by above contraction, thus all [l_r p]=0 for deg p<=t−1. Hence on H,
                        sum_{i∈r} M_i = inclusion into H_t.       (1)
For distinct cooccurring i,j in a true row r, all degree2 moments L(x_i x_j) nonnegative because equal L((x_i x_j)²) via Boolean and t>=2. Testing l_r vs x_i gives sum_{j∈r,j≠i} L(x_i x_j)=0; each nonnegative term zero. Therefore [x_i x_j]=0 in H_t. For any degree<=2t polynomial monomial containing both i,j, Boolean reduce and split its distinct set into factors each degree<=t with one containing BOTH i,j (possible t>=2, length<=2t). The Gram vector of that factor zero by iterated multiplication preserving null vector, so its inner product with other factor zero. By linearity then L(x_i x_j p q)=0 for p,q degree<=t−1. Thus
                         M_i^* M_j=0 if i≠j cooccur.              (2)

Let W_i=im(M_i)⊂H_t, and P_i^0 its actual orthogonal projector (minimal extension). Every material appears in a row (native cubic). By (1),(2) on any row containing i, each h0∈H decomposes as sum_{j∈r} M_j h0 in pairwise orthogonal W_j, so
                         P_i^0|_H = M_i.                         (3)
This is a globally defined minimal orthogonal projector independent of which actual row used. In H⊕E blocks write
             P_i^0 = [[T_i, B_i^*],[B_i,D_i]],
with D_i self-adjoint on E. No full active rank hypothesis needed. Put U_i=im B_i⊂E and R_i=im B_i^*⊂H. For e∈U_i^⊥ (inside E), e perpendicular W_i, hence P_i^0 e=0. Inactive i has U_i=0, W_i⊂H, P_i^0=diag(T_i,0).

On actual row r, W_i pairwise orthogonal and their sum contains H by (1). Its E projection is span_{i∈r} U_i uniquely; since it contains H, the sum is exactly H ⊕ span U_i. Hence
    sum_{i∈r} P_i^0 = projection onto H⊕span_{i∈r} U_i.           (4)

## 2. Exact row-span sufficient hypothesis and commutator stresses

Assume the MEASURABLE row-span condition
                  for every actual row r, span_{i∈r} U_i = E.    (RS)
This is ordinary subspace span rank in exact supplied moment coordinates. Not guaranteed by local feasibility or low r_E. If r_E=0 flat works as usual; useful here when positive. By (4),
                  sum_{i∈r} P_i^0 = I_{H_t} on every actual row. (5)
Now fix any actual label j. Put K_{ij}=[P_i^0,P_j^0], a skew-adjoint operator. By linearity and (5),
                  sum_{i∈r} K_{ij} = [I,P_j^0]=0.
Thus for each FIXED matrix entry of K_{ij} in any common basis of H_t, regarded as actual scalar word indexed by i, it lies in the true original homogeneous REAL kernel ker_R A. This is the key SOURCE dependency theorem: global noncommutation must itself form actual kernel stresses, not just local free pair interactions. We only use original actual row matrix, no hidden source target.

K_{ij}=0 if i=j or i,j cooccur (since (2) ranges orthogonal, projectors product0). It is also zero for both inactive: top projections T_i,T_j commute by actual moment identities, bottom0. More pair exclusions derived next. This is why the criterion may exploit actual onehot row graph and not merely moment rank.

## 3. Safe geometric pair exclusions, including rank-deficient active cases

For any i,j the top-left block of K_{ij} is ZERO because M_i^* M_j=M_j^* M_i:
  T_i T_j+B_i^* B_j = T_j T_i+B_j^* B_i.
So in orthonormal coordinates (or same metric adjoints)
            K_{ij} = [[0,Y],[-Y^*,Z]],                 
Y:E→H, Z:E→E skew. Projector identities yield
       P_i^0 K_{ij}+K_{ij} P_i^0 = K_{ij},
and same with P_j^0 (direct expansion). Its top-left equation gives
       Y B_i = B_i^* Y^* (self-adjoint on H), similarly j.
In particular Y(U_i) ⊂ R_i: if z=B_i h, then Y z belongs to im B_i^*. Same for j. **For a rank-deficient B_i this does NOT imply im Y⊂R_i on all E.** Keep exact limitation.

Useful exact exclusion: if two active labels have SAME defect image U_i=U_j=U≠0, and their defect rowspaces R_i∩R_j={0}, then K_{ij}=0. Indeed both P_i^0,P_j^0 annihilate U^⊥ inside E (minimality), hence so does their commutator. On U, Y maps into both R_i,R_j, so Y vanishes, and outside U it also vanishes. Then projector commutator identity top-right with Y=0 gives B_i^* Z=0. Since K annihilates U^⊥ and skew, Z maps U into U; B_i^*|_U injective (ker B_i^* = U^⊥). Thus Z=0 too. This covers all full-defect image pair U_i=U_j=E with disjoint rowspaces, AND rank-deficient common-image pairs of any positive dimension; no assumption r_E=1 or2 needed. In codim1 every active has common image E; in codim2 rank-one active with same leakage line and nonparallel/disjoint rowspace commute without knowing full-rank defect.

More general verifiable exclusions possible without a new theorem: solve the following homogeneous LINEAR system for unknown skew-adjoint operator K with top-left H block0:
    P_i^0 K+K P_i^0=K,
    P_j^0 K+K P_j^0=K,
    K|_{U_i^⊥∩U_j^⊥}=0.
Last necessary because both minimal projectors annihilate that literal E subspace. If this exact linear system only admits zero operator, K_{ij}=0. This handles further rank-deficient arrangements without falsely extending the above disjoint-rowspace condition. It uses only pair projectors and their necessary commutator identities, not directly assuming computed commutator zero; ordinary rational linear solve. Alternatively any independently verified pair commuting identity (including directly measured) is a valid exclusion. Keep explicit which pairs ruled out. Inactive pairs with an active not automatically excluded; (2) cooccurrence or separate test may exclude, else retain in possible support. No blanket claim all inactive extend by same scalar for r_E>1; our minimal projection choice and RS suffice for row equations.

## 4. Actual sparse-support kernel certificate and extraction

For each active j, form S_j subset of actual material labels i not yet mathematically excluded as possible nonzero commutator K_{ij}. Always remove i=j, cooccurring pairs, and all certified pair exclusions such as same-image/disjoint-rowspace above. Include ALL unresolved pairs conservatively (e.g. inactive i not otherwise excluded); no generic sparsity premise. Verify exact actual restricted column independence:
                    ker_R A[:, S_j] = {0}.                 (SK)
This is actual source linear algebra, polynomial in original matrix, not random normal assumption. If S_j empty immediate. Can use any stronger valid true kernel support certificate (e.g. actual short-distance/projection) in place of full column independence.

Under RS and SK for every active j, the true homogeneous kernel stresses of §2 supported within S_j have every matrix entry zero by (SK). Thus K_{ij}=0 for all i and every active j. Both inactive pairs already commute. ALL minimal projectors P_i^0 on existing H_t now pairwise commuting self-adjoint orthogonal projections extending exact actual multiplication. This is a deterministic sufficient criterion using both moment defect geometry and actual row-source kernel, no need rank jump<=1. It can be checked entirely in exact rational data. It is not a generic theorem about how large S_j or row-span availability; fails UNKNOWN if a hypothesis missing. Computing all exact commutators directly also verifies commuting sufficiency; our new criterion is the source-level explanation/structural sufficient test based on supports rather than assuming their global vanishing.

Consequent true full degree-2t law exactly as B4: for |S|<=t, [x^S]=prod_(i∈S) P_i^0 h by induction on true multiplication within H. Joint Boolean spectral projectors Q_a (prod P_i or I−P_i, actual commuting) give true mu(a)=||Q_a h||², normalized and nonnegative. Degree<=2t moments split into two degree<=t products, so realized exactly, not just row means. All actual row residual squared expectations zero -> each positive atom exact physical onehot (and native square cubic legal by count). Exact rational extraction in actual Gram quotient with metric adjoints, per-bit splitting at most dim H_t nonzero orthogonal vectors, polynomial in explicit supplied moment data. No generic efficient exact pseudoexpectation acquisition; PSD feasibility/rank promise cannot be inferred from absence/presence of source solution without separate work.

This is a conditional commutator-kernel bridge for actual onehot constraints. Prior codimension1 theorem needs no RS or SK and is separate, and prior general all-full-active defect theorem may handle some other cases. Rank-deficient actives are permitted here when measured pair/support conditions pass; we have not claimed a universal r_E=2 result or embedded the abstract rank2 fractional knapsack into actual cubic source. In particular RS can fail if a row has insufficient local leakage span, and minimal projectors then need not sum I; stress argument as written cannot be used. No raw run or NP result.
