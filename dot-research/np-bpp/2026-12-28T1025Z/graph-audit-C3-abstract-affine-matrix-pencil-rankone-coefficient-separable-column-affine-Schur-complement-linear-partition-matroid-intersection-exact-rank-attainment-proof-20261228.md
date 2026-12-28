# Exact rank attainment for affine matrix pencils with independent rank-one coefficient updates

Pure finite-dimensional binary linear algebra. This conditional theorem is distinct from generic noncommutative-rank / shrunk-space relaxation: it uses a supplied exact separable representation to solve the actual finite-field rank maximization problem via ordinary linear/partition matroid intersection. We invoke standard deterministic linear matroid intersection; no black-box commutative symbolic-rank solver is assumed.

## 1. Rank-one affine pencil

Let A0 be an arbitrary n-by-m binary matrix and

M(x)=A0+sum_{i=1}^p x_i u_i v_i^T,

where x_i are independent, unrestricted binary parameters, u_i∈GF(2)^n, v_i∈GF(2)^m. The coefficient matrices may have rank zero or one. They need not be independent as matrices. One can verify and factor each supplied rank-one coefficient by elimination. More generally a supplied invertible parameter change making every coefficient matrix rank at most one gives precisely this setting (after reexpressing the independent coordinates). No generic search for such a parameter basis is asserted.

Let U,V be the matrices of columns u_i,v_i. Form

B(x) = [[A0, U diag(x)],[V^T, I_p]].

The bottom-right identity is invertible over GF(2). Elementary row/column elimination gives

rank B(x) = p + rank(A0 − U diag(x) V^T)
          = p + rank M(x),

where subtraction is addition in GF(2). The first m columns are fixed vectors in GF(2)^{n+p}. Last column i is exactly one of two genuine vectors c_i(0)=[0;e_i] and c_i(1)=[u_i;e_i]. Parameter independence is essential: these column choices are unconstrained across i.

Construct a finite labeled ground set of the m fixed columns and both options for each last column. Use a linear matroid on these vector columns, and a partition matroid allowing at most one option per pair, with each fixed column its own singleton part. Compute a maximum cardinality common independent set S by ordinary deterministic matroid intersection.

For every x, a column basis of B(x) defines such a common independent set, so rank B(x)<=|S|. Conversely extend S to a full assignment x by choosing each parameter's selected option if one is present, and either option otherwise. All fixed columns are present automatically, even if omitted from S. The resulting matrix contains S as an independent subset of columns, so rank B(x)>=|S|. Thus equality holds, and

max_x rank M(x)=|S|−p.

The assignment just constructed attains the exact maximum. The value is nonnegative since the p identity-supported option columns always form an independent transversal. This proof handles arbitrary offset A0, rectangular matrices, zero columns, coincident options as labeled elements, and finite characteristic exactly. It is not a statement about formal polynomial determinants or evaluating a large-field rank witness at binary values.

## 2. Separable affine column-group strengthening

More generally let

M(x)=A0+sum_{j=1}^q w_j(x_j) v_j^T,

where each x_j lies in an explicitly parametrized full affine binary space, different groups' free coordinates are independent, and w_j is an affine vector-valued map. After using each group's affine origin, write w_j(t)=b_j+sum_l t_l d_{j,l}, with no restriction on the number of parameters in a group. The augmented matrix uses the variable column w_j(t) on top of unit bottom column e_j, fixed first m columns [A0;V^T] and bottom-right I_q, so rank identity now subtracts q.

For each group the actual option column set is the affine family c_j(t)=[w_j(t);e_j]. Instead of enumerating all 2^{dim x_j} possibilities, retain only the genuine options c_j(0) and c_j(e_l) for each independent coordinate l. These vectors span the entire family, since c_j(e_l)+c_j(0)=[d_{j,l};0] and any actual option is their affine expression. They are actual options with explicit preimages, not arbitrary vectors selected from their span.

The finite reduced bank gives the same maximum common independent cardinality as the full bank. Indeed consider any independent selected column subset from the full choice bank, at most one per group, with fixed columns included as desired. For any selected group option not among its representatives, its actual column is outside the span of all other selected columns. If every representative of that group belonged to this other-column span, so would the original option, since representatives span the full family. Thus some representative is outside the span and can replace the option preserving independence and all group constraints. Repeat sequentially until every chosen option is a representative. Conversely all representatives are themselves feasible original options. The reduced ground set is polynomial in the displayed matrix/parameter data.

Apply the same deterministic matroid intersection with one part per group, completing unselected groups with arbitrary preimages. The returned exact assignment attains maximum rank even if affine group dimensions are large. In particular a group may contain many independent rank-one coefficient matrices sharing the right vector v_j. No parameter may be simultaneously reused across distinct groups unless it has already been eliminated by an independently verified exact affine change; the product structure of feasible choices is required.

An analogous transpose construction applies to independent affine row-groups.

## 3. Strict limitation and comparison

It is not enough that each coefficient is a sum of rank-one updates if they reuse parameters across columns. For example M(x)=diag(x,1+x) is a two-by-two affine binary pencil with maximum rank 1, attained at both x values. Its single coefficient matrix is I_2 of rank two. Splitting the two diagonal updates as if they had independent bits gives diag(x_1,1+x_2), which attains rank 2; that relaxed rank does not correspond to a true assignment. Thus grouping a shared parameter into two independent option parts is invalid, even in a tiny example. One cannot invoke the preceding theorem on an arbitrary rank-one expansion of higher-rank coefficients.

The theorem establishes exact finite-field attainment and constructive witnesses in the verified separable column class. It is neither a general exact commutative-rank assertion nor a generic favorable coefficient-basis theorem. The known noncommutative-rank machinery applies to different matrix-space relaxations; the present rank identity and discrete choice matroids verify the actual binary parameter problem directly. Applications involving derivative directions or physical constraints must separately verify independence and the separable form on the actual affine domain.
