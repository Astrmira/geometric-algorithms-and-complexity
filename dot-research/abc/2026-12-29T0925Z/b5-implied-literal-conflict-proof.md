# Implied literal incompatibility controls trace flatness for arbitrary hidden comparison banks

**Setting.** Use the same physical polar network and planar clique geometry as in the preceding trace-flatness and unate-modulator theorems. Let W be any nonempty hidden sign bank defined by binary forbidden comparison faces, or more generally any majority-closed nonempty subset of a binary cube. All actual sign banks are majority closed. We now give a structural obstruction based on the **implied literal incompatibility graph** without any unate assumption.

## 1. Pairwise-compatible literals always extend in a majority-closed bank

A literal is a specified coordinate sign, viewed as a predicate P={x∈W: x_i=a}. Omit predicates that are empty or equal to all W. Identify two literals if their predicates are identical. Thus distinct vertices represent distinct nontrivial predicates; any original literal fixing the same condition will later be counted only once for extension purposes. The resulting predicate classes are finite and their number is at most 2t.

**Lemma (two-consistency).** For any finite set of literal predicates, if each pair has nonempty intersection in W, then all have a nonempty common intersection. A single feasible predicate is the trivial initial case. For three or more predicates, choose any three distinct predicates l_1,l_2,l_3. By induction on the set size, choose a W-vector satisfying every predicate except possibly l_i, for i=1,2,3 respectively. Their coordinatewise majority remains in W and satisfies every specified predicate, since each original literal condition is satisfied by at least two of these three vectors. Identical predicate classes may use any representative; satisfying all those representatives implies satisfying all members of each class. This proves the lemma for every finite set of pairwise-compatible literal predicates. Conversely a common intersection implies pairwise compatibility. In particular the lemma remains valid for projections of W, since majority closure survives projection.

Define the implied incompatibility graph C(W) on those nontrivial distinct literal predicates, with an edge exactly when the two predicate sets are disjoint. Edges include complementary signs and all logically implied conflicts, even when the corresponding comparison is not a direct physical wire. By the lemma, the independent sets of C(W) are exactly the consistent collections of those predicate classes. Equivalence and omission of constant predicates matter: for example a bank where every coordinate equals one common bit has only two nontrivial predicate classes, although the unquotiented literal conflict graph would have a large artificial multiplicity.

## 2. The general sampling bound

Suppose C(W) admits an edge orientation with maximum outdegree D. Let q_0=2 and for D>=1 let

    q_D = (D+1)(1+1/D)^D <= e(D+1).

Use the independent-set marking procedure already justified in the unate theorem, but now on C(W) rather than directly on the comparison-coordinate graph. For D>=1 mark each predicate vertex independently with probability p=1/(D+1). Select a marked predicate exactly if none of its outgoing neighbors is marked. The selected predicate set is independent in C(W). Extend it to some full W-vector by a fixed deterministic rule (e.g. the least compatible corner in a fixed order), which exists by Section 1. At D=0 use fair marks instead. This defines a valid probability measure on W; every event described below is a condition on simple independent marks, so no assumption about the chosen completion rule's distribution is needed.

Take any nonempty original trace S specifying d coordinates. Its nontrivial predicate classes form an independent set A in C(W), with |A|<=d; constant-true literals can be discarded and a feasible trace cannot include a false literal. The event of marking all A and leaving all their outgoing neighboring vertices unmarked ensures that the selected independent set contains A. The completed W-vector then belongs to S. The mark and unmark requirements are disjoint because A is independent. There are at most D|A| outgoing neighbors. Thus for D>=1 its probability is at least

    [p(1-p)^D]^{|A|} >= q_D^{-d},

and for D=0 it is at least 2^{-|A|}>=2^{-d}. This holds simultaneously for every nonempty trace under the same sampler. Hence

    q(W) <= q_D.

The sampler is an existence construction and gives conditional structural information; the fixed extension rule need not be efficient. The proof does not assume W is itself an independent-set family or that the original comparison graph is unate. It uses majority closure only to extend pairwise-compatible predicate sets. This is the new generalization of the earlier unate-graph sampling result.

## 3. Consequence for physical planar clique capacity

If K_n is realized with t paid pairs, the physical matching contraction gives total contact cost <=2(n+t)-4. The general trace-flatness entropy inequality therefore yields

    n log_2 n <= (2(n+t)-4) log_2 q_D.

For n>=2t and n>1 this implies n<q_D^3. Thus any physical near-linear or superlinear clique sequence must have implied literal incompatibility graph with growing minimum achievable maximum outdegree; for D>=1 it must satisfy

    D+1 > n^{1/3}/e.

If D=0 the same inequality n<2³ already excludes all sufficiently large cases.

There is an exact density interpretation of this orientation parameter. A finite simple graph admits an orientation of outdegree at most D exactly when every vertex subset U has at most D|U| induced edges. Necessity follows by summing outgoing edges of U. For sufficiency apply Hall's theorem to edge nodes versus D copies of their possible tail endpoints: any subset of edge nodes with endpoint set U has size at most the induced edge count and hence at most D|U| copies. A matching assigns each edge to its tail. Therefore the minimum achievable maximum outdegree is the ceiling of the greatest induced-subgraph edge/vertex density. Large near-2t cliques require some increasingly dense subgraph in the **implied conflict closure**, not necessarily in the sparse physical comparison graph itself. This is quantitative and measurable; it is not a universal c(t) upper bound.

In the fully unate normalized case, W is the independent-set family of G. Every literal sign is feasible and nontrivial. Literal 1_u is incompatible with literal 1_v exactly when u,v are adjacent in G; literal 0_u and 0_v always coexist in the empty set; literal 1_u is incompatible with 0_v exactly when u=v (a singleton independent set witnesses coexistence when u≠v). Different coordinate predicates are distinct (the same singleton witnesses distinguish them). Hence C(W) is just G on positive literals with one attached negative-literal leaf per vertex. If G is planar, so is C(W), recovering the orientation bound D<=3 and the earlier q<=256/27. The new conflict-graph theorem therefore strictly includes that proof's setting while also handling nonunate graphs whose implied conflict closure has low orientation density.

## 4. A sparse physical chain can have dense implied conflict closure

For the monotone threshold bank C_k={0...01...1} on k coordinates, all 2k sign predicates are nontrivial and distinct. Its positive literal i conflicts with negative literal j exactly when i<=j, using indices 1,...,k. Its graph is the triangular Ferrers bipartite graph with k(k+1)/2 edges. The physical hidden comparison graph for this bank is only a path: the extra edges in the literal graph measure implied propagation, not extra physical wires.

One can compute its exact orientation parameter. For an induced subgraph selecting a positive literals and b negative literals, the maximum edge count for these sizes is obtained by selecting the a smallest positive indices and b largest negative indices; moving a positive index earlier or a negative index later never removes an allowed edge. The maximum count is

    a b - binom(max(0,a+b-k), 2),

where the subtracted term is the triangular count of pairs with positive index larger than negative index. Thus the minimum maximum outdegree is

    D_k = ceil max_{0<=a,b<=k, a+b>0}
                 [a b - binom(max(0,a+b-k),2)]/(a+b).

In particular it grows linearly. To see the asymptotic coefficient explicitly, fix s=a+b; the product ab is maximized by balancing a,b and equals floor(s²/4), with each at most k for s<=2k. For s<=k the density is at most k/4. For k<s<=2k the density expression is

    k - s/4 - k²/(2s) + O(1)

uniformly; it is maximized near s=√2 k. The leading maximum is (1-1/√2)k, giving D_k=(1-1/√2)k+O(1). This contrasts with the exact flatness q(C_k)=1+√k: the orientation bound is a useful universal certificate, not sharp for this particular chain. The example nonetheless shows concretely how long propagation creates the high closure density required by large near-linear clique constructions.

## 5. Exact finite controls

The companion replay exhausts every nonempty majority-closed bank on one through four coordinates: respectively 3,15,165,4,169 banks. It builds the distinct nontrivial literal predicates, exhausts every independent set of their incompatibility graph, and independently checks a common compatible allowed corner exists (154,752 sets across the tests). It obtains the minimum outdegree orientation by exact edge-to-tail capacity matching, enumerates all candidate mark configurations, completes every selected predicate set by a literal allowed corner, verifies total mass one, and checks every nonempty original ternary trace inequality with exact integer numerators/denominators (207,112 inequalities). Forced and equivalent predicates are genuinely removed/merged in the code.

For every threshold chain length k=1,...,64 the replay builds its literal conflict graph directly, computes the maximum induced edge-density formula using integer rational comparisons over all a,b, and verifies the predicted orientation bound D_k by a capacity matching success at D_k and failure at D_k-1. At k=64 the graph has 2,080 edges, maximum density 1,738/92, and minimum maximum outdegree 19. These finite checks are independent controls; the majority induction, sampler and edge-tail matching arguments establish the theorem for all dimensions.

**Scope.** This is a general structural certificate for arbitrary physical comparison banks (after exact implied conflict construction), not a solution of c(t) beyond the verified equality through seven pairs. It need not be computationally cheap to build all implied literal conflicts in an arbitrary representation; the result specifies the necessary structure in terms of their exact graph and distinguishes it from the physical comparison graph.