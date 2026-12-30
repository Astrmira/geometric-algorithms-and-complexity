# Mechanical weighted independent cycle-bank selection on combined conflict/gain cut rank

Date: 2026-12-29 UTC. C3 exact conditional acquisition. Follow-up to the periodic long-cycle bank scanner, its abstract arbitrary conflict-graph limitation, and the actual conditional-active disjoint cycles with independent U gains. This theorem concerns candidate selection once the explicit actual bank is constructed. Its combined connectivity parameter can be acquired mechanically under a measured small-width premise. It does not assume a generic favorable cycle bank or universally bounded width. No raw inputs read.

## 1. Exact combinatorial selection and two ranks

Let E be a finite explicit candidate bank of actual cycles in the L/R graph of a supplied-three-cover physical incidence inventory. Distinct candidates keep distinct IDs. Each has a measured physical U binary gain vector d_e (zero is allowed as input but cannot be selected in an independent bank), actual vertex support, and a nonnegative rational cost c_e if desired. Construct the conflict graph F on E by putting an edge precisely when their physical L/R vertex supports intersect. Its GF2 symmetric adjacency matrix M has zero diagonal.

The desired independent-gain bank is exactly a subset I of candidate IDs satisfying:
  (i) I is a stable set of F (physical cycles vertex-disjoint);
  (ii) the measured binary vectors d_e, e in I, are linearly independent.
We want maximum cardinality/rank, or for any specified attainable cardinality the minimum additive sum of c_e. This is not the dependent-cocircuit selection problem (which allows dependent gains), and a minimum additive cost is not a minimum union cost for general support costs. Physical weights can be chosen and verified separately. Every returned bank is literally checked for actual disjointness and gain rank before use in the nonlinear orbit solver.

For A subset E, write B=E minus A, U_A=span{d_e:e in A}, W_A=U_A intersect U_B. Define
  kappa(A)=dim W_A = rank(d_A)+rank(d_B)-rank(d_E),
  rho(A)=rank_GF2 M[A,B],
  lambda(A)=kappa(A)+rho(A).
Both are exact integer cut measurements. Kappa is the usual binary vector matroid connectivity (without the alternative +1 convention). Rho is GF2 conflict cut rank, not the number of conflicting vertices or edges. Sigma-like vertex boundary size would suffice for a more restrictive DP, but the cut-rank version below can handle very large symmetric conflict boundaries.

### 1.1 Lambda is an oracle connectivity function

Kappa is nonnegative, symmetric, submodular and vanishes on the empty set by matroid rank submodularity. For rho use a direct subspace argument. In GF2^E associate to each e the two vectors e_e (its coordinate unit) and m_e (the full adjacency column of e). The span of both kinds for e in A has dimension
  dim span{e_e,m_e:e in A}=|A| + rank M[B,A] = |A|+rho(A),
since modding out the whole coordinate space on A leaves exactly the adjacency columns restricted to B. The dimension of a sum of indexed subspaces is submodular: the sum of the two spans equals the union span and their intersection contains the intersection-index span. Subtract the modular term |A| to see that rho is submodular. Symmetry follows by transposition of the symmetric graph adjacency block. Also rho(empty)=0 and rho>=0. Thus lambda is an integer-valued normalized symmetric submodular connectivity function. Both oracle terms can be computed by literal GF2 Gaussian elimination in polynomial time in the candidate count and gain dimension.

We use a primary established branchwidth acquisition algorithm, not a new general connectivity-function algorithm. Tuukka Korhonen and Sang-il Oum, *Branch-width of connectivity functions is fixed-parameter tractable*, arXiv:2601.04756v2 (February 2026), https://arxiv.org/abs/2601.04756v2 and https://arxiv.org/html/2601.04756v2, main theorem in Section 1: for an integer normalized symmetric submodular function on n>1 elements given by an oracle of cost gamma, it finds a branch-decomposition of width <=k or confirms width>k in time
  2^{O(k)} gamma n^6 log n + 2^{O(k^2)} gamma n.
The abstract gives the weaker uniform bound 2^{O(k^2)} gamma n^6 log n, which also suffices here. This explicitly applies to arbitrary connectivity functions, not just matroids, rank-width or functions bounded by one on singletons. The older Oum--Seymour 2007 *Testing branch-width* oracle algorithm already gives gamma n^{O(k)}, enough for the quasipolynomial regime k=O(log n); the new FPT result gives a sharper general acquisition route. We credit these primary results and do not implement them in the finite replay. For n<=1 solve the bank selection directly.

Thus for any proposed integer k, the actual candidate data give a deterministic mechanical branch-tree acquisition under exactly this measured connectivity width premise. A reported width>k only excludes this parameter bound, not existence of a target or of a useful selected bank by a different method. The DP below verifies the width on whichever explicit tree is used.

## 2. Two finite subspace interface states

Root a measured subcubic branch tree by subdividing an edge, so it becomes binary, and each leaf corresponds to one candidate. Each node is identified with the leaf subset A it contains, and B=E minus A is the outside cut. We use two actual subspace states for each feasible partial bank I subset A:

  C_A(I)=span over GF2 of the adjacency ROWS M[e,B] for e in I,
  G_A(I)=span{d_e:e in I} intersect W_A.

The first lies in the rowspace of M[A,B], of dimension rho(A); the second lies in W_A, of dimension kappa(A). These are subspaces of explicitly known ambient coordinate spaces; store exact canonical RREF bases over GF2, not a rational or real span. The first records which outside conflict interactions can arise from the selected vertices without enumerating their identities. The second records precisely the selected gain span seen from outside.

For each state pair (C,G) and each integer q=|I|, keep the minimum additive cost and a backpointer to an attaining actual feasible partial bank. If only maximum rank is wanted, retaining the largest q for each pair also works, but storing cardinality profiles makes the weighted theorem immediate. Empty solutions have zero subspaces. At a leaf {e}, either select nothing or select e provided d_e is nonzero (a zero gain is a matroid loop). Compute the two states literally. Stability is trivial at a singleton.

### 2.1 Exact cross-conflict test by a canonical bilinear pairing

Let A_1,A_2 be the disjoint children of A, whose union is A, and let O=E minus A. Put X=M[A_1,A_2]. Each child conflict state includes adjacency to the sibling and to O.

Restrict C_1 to coordinates A_2, obtaining a subspace R_1 of the rowspace of X. Restrict C_2 to coordinates A_1, obtaining (using symmetry and transposing column/row conventions) a subspace R_2 of the column space of X. These subspaces are exactly the spans of the cross adjacency rows (respectively columns) of the selected child candidates.

There is a canonical bilinear pairing on those image spaces:
  b(a^T X, X b)=a^T X b in GF2.                                      (1)
This is well-defined independent of preimages: changing a by a left-kernel vector or b by a right-kernel vector leaves the value unchanged. Compute it by solving X^T a=r^T for each basis row r in R_1 and dotting a against each basis column c in R_2. Equivalently solve the other side. This is polynomial linear arithmetic, without knowing actual selected vertex preimages of the stored bases.

The two child selections have no actual cross conflict if and only if this pairing is identically zero on R_1 times R_2. In detail, for a selected candidate i in child1 and selected j in child2, the actual row and column give b(e_i^T X, X e_j)=X_ij; a value one is precisely their adjacency/conflict. Conversely if every such selected pair entry is zero, bilinearity makes the pairing zero for all combinations of their rows and columns. Thus the pairing test on bases is EXACT; it is not a parity-sum cancellation test (zero must hold for every basis pair, which is equivalent to every selected entry zero).

This yields a genuine improvement over storing all chosen conflict boundary IDs when many such IDs have low-dimensional adjacency profiles. After a successful merge the parent's conflict state is
  C_A = (C_1 restricted to O) + (C_2 restricted to O),
since projecting a rowspace commutes with taking row spans and the selected bank is the union of both disjoint children. Again use a canonical basis.

### 2.2 Exact cross-gain independence and parent interface

Let V_i be the actual gain span of the child selection I_i, so it has dimension |I_i| by child feasibility. A union of independent sets from the two disjoint child dictionaries is independent precisely when V_1 intersect V_2=0. Every vector in V_1 intersect V_2 is in U_{A_1} and also in the outside span for A_1 (it is in U_{A_2}), hence in W_{A_1}; similarly it is in W_{A_2}. Thus
  V_1 intersect V_2 = G_1 intersect G_2.
The inclusion from right to left is immediate from the definitions. Checking G_1 intersect G_2=0 is therefore exactly the required gain test even when each child has many gain dimensions invisible outside.

After a successful merge,
  G_A = (G_1+G_2) intersect W_A.                                     (2)
One inclusion follows since G_i subset V_i, so this expression is inside (V_1+V_2) intersect W_A. Conversely, take x inside the latter. Write x=v_1+v_2 with v_i in V_i. Since x is in W_A, it is also in the gain span U_O outside the parent. Therefore v_1=x+v_2 is in U_O+U_{A_2}, exactly the outside span for child1, while v_1 remains in V_1. Hence v_1 in G_1. Likewise v_2 in G_2. This proves (2) with no loss of cross-dependent hidden vectors. This argument does not require the gain spans of siblings to be direct until the earlier independence test; even in the proof of equality a suitable decomposition always exists.

## 3. Dynamic programming exactness and running time

At a parent try all pairs of retained child states. Require zero conflict pairing (1) and zero intersection G_1 intersect G_2. If both pass, combine the actual representatives, add cardinalities and costs, and form new states by outward projection and (2). Keep the minimum cost for the resulting pair and cardinality. The two tests guarantee that the representatives' union is stable and gain-independent. Conversely any feasible bank of the parent restricts to feasible child banks; the state and cardinality of each are represented by a minimum-cost equivalent bank. Replacing a child by another bank with the same states and cardinality cannot change either compatibility test or the computed parent states, and cannot increase the total minimum cost. Induction proves exactness of all state cost profiles. The root has outside empty, both interface subspaces zero; its retained profile yields the exact attainable cardinalities and minimum costs, with actual selected backfill pointers. The final literal verification is independent of the DP derivation.

If all branch cuts have lambda<=k, then rho+kappa<=k on each. The number of subspaces of any GF2 dimension a is at most sum_{j=0}^a 2^{a j} <=(a+1)2^{a^2}, by selecting spanning tuples as an upper bound (RREF canonicalization removes duplicates). Hence pairs of subspace states across one cut have total count at most
  2^{O(rho^2+kappa^2)} <=2^{O(k^2)}.
Adding cardinality q costs a factor n+1. Pairwise merges and all polynomial basis projections, preimage solves, intersection computations and cost comparisons preserve the 2^{O(k^2)} poly(n,N,coefficient encoding) running time. This is an exact finite-field state enumeration bound, not an analogous unbounded real-subspace enumeration claim. Combined with the oracle acquisition in Section 1, a verified width k=O(log N) for a polynomial-size candidate bank gives a deterministic quasipolynomial maximum independent-gain stable bank solver, and k=O(sqrt(log N)) gives polynomial time with the stated exponent bound. There is no assumption that arbitrary candidate banks have such width. If multiple costs or further physical coverage objectives are requested they may require additional state; this theorem minimizes the stated additive cost at fixed cardinality only.

## 4. Strict boundary-versus-cutrank separation

On the abstract conflict graph K_{l,l}, take independent abstract gain unit vectors for every candidate. The gain connectivity kappa is zero for every cut. Choose a binary leaf tree separating the two color shores at its root cut and splitting each shore internally. Every nontrivial cut isolates a subset of one shore from the rest, or separates both shores. Its conflict cut adjacency is a nonzero all-ones block with perhaps zero rows/columns, so rho=1. The combined width is exactly1 for l>=1. By contrast the total number of conflict boundary IDs can be 2l even on the shore cut, and is l+1 already on a singleton leaf cut. Any approach storing all conflict boundary vertices can therefore face linear boundary here despite cutrank-one exact selection. Our state records only a one-dimensional conflict row image, enough to retain the correct all-pair exclusion between shores. This example is an abstract conflict-and-independent-gain dictionary, not asserted as a physical U gain realization. The earlier period-two conflict-graph construction separately shows such conflict graphs can occur at the abstract period-two candidate level; it did not realize these gain units in physical incidence.

The exact optimum on K_{l,l} is choose an entire shore for maximum rank, and to minimize cost at fixed q<=l choose the q least-cost candidates in the better shore. These values are independently checked by the replay. The purpose is a strict parameter separation, not claim that solving a biclique independent set was itself difficult.

## 5. Fixed independent actual and abstract controls

The replay implements the interface DP on explicitly supplied balanced leaf trees (a special shore split for dense bicliques). It does not implement the general Korhonen--Oum branchwidth algorithm, which is an established independent theorem as cited. For every created state it reconstructs the selected ID set and checks actual stable-set property, actual gain independence and literal state identities. For every proposed child merge it independently compares the bilinear conflict condition to actual cross selected-vertex adjacency, and the G_1/G_2 intersection to the literal full selected gain intersection. It compares the full exact minimum-cost-by-cardinality profile with exhaustive stable independent gain subsets in the small banks.

Fixed controls:
- 128 explicit abstract conflict/gain banks (n=4..9, binary gain dimension 1..6, fixed pseudo-random integer costs), 2,560 rank-identity/symmetric-submodular tests on predeclared subset pairs;
- all 56 actual proper U partitions of the ordinary cube, plus actual hard-pair bases p=1,2. Candidate banks are the complete period<=2 simple alternating scanner outputs in their given L/R factorization; conflict is exactly shared physical vertices, gain is the literal U syndrome of the cycle, cost is actual material support length. The abstract objective is exactly the actual bank's disjoint independent-gain test;
- dense abstract K_{l,l} for l=4,8,16,32, with independent unit gains and predeclared positive cost pattern; combined width1 on the supplied cut tree while total boundary width equals 8,16,32,64 and maximum rank4,8,16,32, respectively. Maximum stored states are only5,9,17,33 in that control.

Exact replay counts across these controls:
  1,426 exact brute-force weighted rank-profile entries (excluding the separately checked dense biclique profiles);
  2,530 tree nodes across all banks, 13,945 child state comparisons, 4,748 conflict-rejected and 540 gain-rejected merges;
  all tested candidate states and exact profiles agree with direct verification/brute enumeration.
Actual balanced-tree measured combined widths range 4..7 for the 58 actual banks. In the hard-pair p1 full period<=2 dictionary of eight cycles the maximum independent disjoint gain rank is3 (width5), and in p2 with fourteen candidates it is6 (width7). These improve on the displayed particular analytic local-rank2/4 banks as maximum cardinality selections, but we do not infer that the extra cycles are active on the true target or yield favorable residual filters. Measurements use supplied trees, not necessarily optimal widths; the exact acquisition theorem is conditional on a small optimal width.

This result addresses the exact joint conflict/gain acquisition problem of the candidate bank, with a verifiable small combined oracle connectivity parameter. It does not replace the subsequent activity, target reachability, or Mahler residual hypotheses. It makes no universal graph width guarantee, no claim of a general period-two candidate solution across arbitrary hard conflict graphs, and no B2/NP containment conclusion.
