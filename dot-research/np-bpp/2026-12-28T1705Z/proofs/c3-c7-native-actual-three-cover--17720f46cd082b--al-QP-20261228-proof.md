# Joint paid homology and mixed-face cover acquisition

## 1. Setting, ingredients, and goal

Use the actual three-cover formulation and its canonical three-factor surface: material IDs are the actual edges of a cubic bipartite L/R graph, U is the third exact dual row cover, and each paired-color alternating cycle is a surface vertex while every physical L/R row is a triangle. There are W=N/3 rows in each of L,R,U, hence 2W triangles. The full raw odd affine chart is target-containing; write K for its homogeneous variation, J for the image of K in ordinary L/R surface homology H^1=Z/B, and h=dim J.

Two previous exact conditional mechanisms are the ingredients.

- Pay the physical support of chosen ordinary L/R-even cocycles, even if their U parity is nonzero. If the paid supports touch P_L,P_R,P_U actual rows, quotienting the raw homology by their image permits a target transfer. A relaxed solution keeps full L/R parity odd, solves L/R count-one on all unpaid triangles, and U parity on all unpaid colors. Deleting two selected materials from each count-three row on one shore gives exact weight W and actual parity defect at most P_U+4 min(P_L,P_R).
- Within a residual chosen ordinary homology coset, surface phase variables express material bits by an actual coboundary plus a baseline. Unpaid L/R count-one is signed NAE3 on the triangle vertices. Fixing at least one phase per unpaid triangle reduces every such constraint to at most binary 2CNF. Retain the unpaid U affine equations; solve the resulting 2SAT+syndrome by the earlier exact small-rank or small-nullity backend. Signed phase alias saturation and truth-table reductions may further improve the parameters.

These are already measured conditional backends. The question here is to **acquire the paid supports and the mixed phase cover jointly**, rather than choosing them separately and hoping their union helps. The new joint optimization formulation and the exact coverage-essential branch are C3/C7; weighted submodular cover and linear-matroid greedy themselves are standard mathematical tools. No universal existence of low-payment/low-cover comparators or small residual rank is claimed. No raw stock is used.

## 2. Explicit actual cycle bank and combined cover

Take any verified finite bank C of actual simple cycles of the L/R bipartite graph. Keep each actual edge identity and its physical U owner. A simple cycle is an ordinary L/R-even cocycle, independent of its U syndrome. Compute its homology label by actual linear algebra. For the particular acquisition theorem below, restrict the bank to labels lying individually in J (zero labels are also allowed: they cannot help the homology rank but may cheaply cover triangles). This restriction is a sufficient scheme; advantageous combinations of individually external labels are not claimed to be recovered by it.

A mechanical choice of bank is all actual simple cycles of length at most ell. With cubic degree, nonbacktracking traversals from N-scale starting vertices have at most O(N*2^ell) explored walks up to that length; only simple closed walks are retained and actual edge sets can be deduplicated. Parallel-edge cycles are handled by actual edge identities. Thus ell=O(log N) is polynomial-size acquisition, with ordinary rather than U-neutral cycles. If only a smaller supplied sub-bank is used, all theorems are relative to it.

Every cycle c has the following explicit data:

- its physical material support E_c;
- its homology label lambda_c in J;
- the set T_c of original L/R triangles touching this support, to be paid;
- a nonnegative integer additive payment upper cost
      w_c = number of distinct touched U rows + 4 (length(c)/2).

In the bipartite graph a simple cycle touches length(c)/2 distinct vertices on each shore. Any union of paid cycles therefore satisfies

    P_U + 4 min(P_L,P_R) <= sum_paid w_c.                  (1)

This charges actual touched original rows, not U syndrome weight. Overlap may substantially reduce the true support-union payment; the right side is a safe upper bound. For all nonempty cycles w_c>0.

Every actual surface vertex v is also an available **face phase pin choice**. Selecting it means its phase value will later be enumerated (not fixed to an unverified target value). It covers all actual L/R triangles incident to that vertex. These are directly acquired from the pair-cycle gluing, and they always cover all triangles collectively. A phase pin itself pays no physical rows. Assign every face choice the positive weight lambda, representing the tradeoff against extra branching.

The ground set consists of the cycle choices and face choices, with their distinct types. If A is a subset, write A_C for its paid cycles and A_F for its selected vertices. Let

    r(A) = rank_F2 {lambda_c : c in A_C},
    T(A) = union of triangles covered by either kind of choice.

Choose an intended removal rank b with 0<=b<=h. We require

    r(A) >= b,     |T(A)| = 2W.                             (2)

Then the supported paid homology span contains at least b dimensions of the actual raw J, so the number of residual homology branches is at most 2^(h-b). In fact the support union may contain additional supported cocycle directions, which can be computed by restricted Gaussian elimination; this only improves the dimension. Every **unpaid** L/R triangle is met by at least one chosen actual phase vertex, since its coverage cannot have come from a paid cycle. Thus every retained NAE factor becomes binary once the selected vertex phases are assigned. Additional paid cycles completed later only remove more triangles; they cannot invalidate this coverage property.

Let W_C(A)=sum w_c and k_F(A)=|A_F|. By (1) the eventual near-word guarantee is at most W_C(A), while at most 2^k_F(A) phase assignments are needed per residual homology branch (or fewer if actual affine dependencies are used). The phase rank/alias/syndrome recomputation is done **after** the complete paid union is fixed; no old affine phase rank is incorrectly assumed to persist after dropping U rows.

## 3. Weighted submodular greedy acquisition with a Pareto grid

Define the integer set function

    F(A) = min(b,r(A)) + |T(A)|.                           (3)

It is monotone submodular. Linear matroid rank has diminishing returns; truncating its rank at b preserves this property (an added vector increases rank by at most one, and only while below b). Set union coverage also has diminishing returns, with each triangle contributing its indicator of being met. The sum remains submodular. Its feasible target is

    M = b+2W,

and F(A)=M holds exactly when (2) holds. If even the full ground set cannot reach M the supplied bank cannot meet the requested rank; this is not a statement about unknown target homology or existence.

Assign each cycle cost w_c and each face cost lambda. Apply standard weighted submodular cover greedy: start at the empty set; at each step choose an unchosen item with positive marginal gain maximizing marginal F gain divided by its positive cost. Stop when F reaches M, or if no positive gain remains. These exact marginals are computed by actual GF2 rank and actual triangle-set updates. Positive rational lambda is handled by exact rational comparison (the replay uses dyadic integers after a common scale). No phase-bit values or target are needed to perform the acquisition.

For completeness the standard harmonic guarantee is short. Let O be an optimum comparator for (2) of total weighted cost OPT. At any current A with deficit d=M-F(A)>0, monotonicity gives F(A union O)=M. Diminishing returns gives

    d <= sum over e in O\A of [F(A+e)-F(A)].

Thus some comparator item has gain/cost at least d/OPT. The greedy item's cost is at most OPT times its marginal gain Delta divided by d. Over the greedy process the deficit decreases through integers from M to zero, and

    Delta/d <= sum_{j=d-Delta+1}^d 1/j.

Summing proves

    W_C(A_greedy) + lambda*k_F(A_greedy)
       <= H_M * OPT,        H_M=sum_{j=1}^M 1/j <= 1+log M. (4)

The argument uses no assumption about the surface besides the exact coverage/rank accounting. It approximates weighted **additive** payment plus phase count, not the actual physical union cost; the latter is safely no larger than the paid additive part.

### Balancing the two resources

Suppose a comparator meeting (2) has total additive cycle payment P^*>0 and k^*>0 chosen face vertices. Both are integers, with k^*<=q (actual number of surface vertices) and P^*<=C_tot=sum_{c in bank} w_c for distinct selected cycles. Include in a fixed grid the dyadic weights lambda=2^j from an integer exponent floor(log_2(1/q)) through ceil(log_2 C_tot). For any such comparator some grid point satisfies

    P^*/k^* <= lambda < 2 P^*/k^*.

At this point its weighted cost is at most 3P^*. Equation (4) therefore yields simultaneously

    W_C(A_greedy) <= 3 H_M P^*,
    k_F(A_greedy) <= 3 H_M k^*.                            (5)

Indeed the second follows by dividing the total cost bound by lambda >=P^*/k^*. The grid size is O(log(q*C_tot)), hence polynomial and logarithmic when the bank/cost range is polynomial. This is a conditional bicriteria approximation via a grid, not a claim that scalarization computes every Pareto-optimal point. The acquired list can be filtered by measured actual support-union payment, phase count, residual homology rank, and the later residual affine solver parameters.

Zero-budget endpoints need explicit treatment. If P^*=0, there are no nonempty paid cycles and b=0; run the analogous restricted greedy on face choices alone at equal positive weights. If k^*=0, run restricted cycle-only greedy; when its target is feasible its cycle payment is at most H_M P^*. These are separate runs, not limiting infinite or zero costs. With both zero the target requires empty coverage (not an interesting nonempty surface case). Infeasible restricted endpoints simply report infeasible within that choice family.

### Conditional gap complexity

Suppose a true target exists and a comparator from this supplied bank meets (2), with enough rank removed that h-b=O(log^2 N), additive payment P^* < delta*N/(3 H_M) with strict slack, and phase count k^*=O(log N). Then the dyadic acquisition list contains a candidate with actual paid trim bound strictly below delta*N and k_F=O(log^2 N). If its residual unpaid phase problem, after each needed branch and substitution, has the measured small linear syndrome rank O(log N) or small affine nullity O(log^2 N) for the exact backend (or another verified qualifying solver), searching the list/cosets/phase assignments is quasipolynomial and finds a legal near witness. More generally the explicit parameters in (5) and the previous paid theorem give the running-time and defect caps without choosing asymptotic constants. This is conditional on the relevant solver branches and comparator; no inference of fixed-gap NO follows just from failing to acquire these measured conditions.

## 4. Exact coverage-essential branch and contracted rank completion (no logarithmic payment loss)

A separate comparator regime admits an exact additive-payment guarantee even if the total number of paid cycles is large. Let a comparator consist of a paid bank subset O_C of homology rank at least b and a face set O_F of size at most k. Assume that **some** subcollection O_0 subset O_C of at most p_0 paid cycles, together with O_F, already covers all 2W triangles. The other paid cycles may purely be needed for homology rank completion; they need not help the cover. p_0 is a different parameter from |O_C|. We do not infer it generally from homology rank.

Start with no selected cycles or faces. If a triangle is not covered, select the first such actual L/R row. Branch on one of:

- its three actual surface vertices as a face choice (unless the k face cap is exhausted);
- an actual bank cycle touching that physical graph vertex (unless the p_0 cover-cycle cap is exhausted).

Retain the selected choices, update the covered actual triangle set, and continue. The chosen item has not already been selected, since otherwise the current triangle would be covered. At each uncovered triangle, along a hidden comparator path there is a choice in O_0 or O_F that covers it; selecting that choice remains inside the respective comparator subset. Thus one branch covers every triangle with at most p_0 cycles and k faces. This argument uses the actual row/face incidence and does not assume the target's unknown phases. If the bank consists of cycles of length<=ell, the number touching a fixed graph vertex is at most O(2^ell) (all possible bounded nonbacktracking traversals from that vertex, deduplicated). The number of branches is at most (3+O(2^ell))^(p_0+k) times polynomial work. For an arbitrary supplied bank use its measured maximum local multiplicity instead.

**After coverage completes**, keep every selected cycle even if some selected labels are dependent, and complete homology rank to at least b by ordinary linear matroid greedy. Contract the span of the already selected labels: equivalently sort all remaining bank cycles by their w_c and greedily add those that raise the current label rank until b is reached. This is the minimum additive extra cost of an independent extension to the required rank in that quotient; any feasible extension can discard dependent extra labels without raising cost, since costs are nonnegative. If no such extension exists, this branch is infeasible for the rank goal.

On the successful hidden comparator path the cycle set selected for coverage is a subset of O_0, hence of O_C, and O_C still spans rank at least b. The remaining comparator cycles contain an extension to the needed rank. Therefore the minimum-cost greedy extra cycles have total additive cost at most the cost of O_C minus that already selected subset. Adding the selected subset back proves

    total additive paid cost <= sum_{c in O_C} w_c,
    number of chosen faces <= k.                          (6)

The added extension only pays more triangles, so the previously verified all-triangle coverage remains good. There is no logarithmic multiplier in (6). This is a comparator-containment and contracted-rank proof, not a claim that arbitrary greedy ordering of cover choices alone is optimal.

The algorithm enumerates coverage branches only up to the two coverage-essential caps p_0,k; it need not cap the number of additional rank-completion cycles by their sum. If ell=O(log N) and p_0+k=O(log N), acquisition is quasipolynomial. If ell is constant and p_0+k=O(log N), it is polynomial. Afterward the actual homology quotient and unpaid phase/affine solver are as in §2, measured from the complete paid union. All fully explored good branches use the same legal trim (1), with the exact actual upper bound from the previous theorem. This conditional acquisition is distinct from enumerating every paid cycle of the comparator.

## 5. Actual fixed strict payment/phase tradeoff controls

Use the analytic paid-homology hard-plus-neutral cube chain from the mother proof, with m neutral blocks, N=12(m+1). The actual raw homology projection has rank1. A fixed short ordinary cycle r=0x780 supported on the first hard cube, non-U-neutral, has precisely the raw homology direction; its support touches P=(2,2,3), so its additive cost and actual guaranteed trim bound are both 11. Paying r alone leaves residual homology dimension zero and gives an actual near word of weight W, defect2 on that chain. The growing original surface has two global Hamilton pair-cycle vertices A,D merged through the factor1 cuts, each incident to every actual L/R triangle. Choosing one of these actual faces covers all triangles, independently of the paid support. Thus there is a known comparator with rank goal b=1, additive payment11 and face count1; its coverage-essential paid-cycle count is p_0=0.

The fixed companion replay uses only the seven predeclared analytic chain sizes m=0,...,6 and their actual simple cycle bank of length<=4, keeping labels in the actual raw homology span J (including zero labels for coverage). It recomputes all physical cycle supports/touched U counts, surface vertex triangle incidences, actual raw homology labels, and item data. It runs exact rational dyadic greedy over the range in §3, and separately the cycles-only endpoint. Every acquired solution is checked for homology rank and full actual triangle coverage. It verifies the actual support-union cost bound and a legal physical near backfill by XORing a known true target with a selected representative of its paid homology direction and applying the exact trim; this is a check of the target-transfer/payment invariant, not a claim of an additional solver run on a raw inventory.

For the first three fixed sizes (m=0,1,2), and predeclared lambda=1,4,16,64, an independent exhaustive subset comparator computes the exact minimum weighted cover cost. The greedy approximation inequality is checked on all twelve. Both strict nonoptimal greedy cases are retained: m=0, lambda=16 gives 27 vs optimum23; m=2, lambda=64 gives81 vs optimum75. Thus no claim of exact greedy optimality is implied by many other ties.

The complete observed nondominated additive-payment/face-count pairs from the tested dyadic greedy list, and the exact coverage-first rank completion, are:

| m | N | retained bank cycles | nonzero useful labels | greedy pair with one face | cycles-only payment | exact cover-first completion cost |
|---|---:|---:|---:|---|---:|---:|
| 0 | 12 | 4 | 2 | (11,1) | 23 | 11 |
| 1 | 24 | 5 | 1 | (11,1) | 57 | 11 |
| 2 | 36 | 7 | 1 | (11,1) | 81 | 11 |
| 3 | 48 | 9 | 1 | (11,1) | 105 | 11 |
| 4 | 60 | 11 | 1 | (11,1) | 129 | 11 |
| 5 | 72 | 13 | 1 | (11,1) | 153 | 11 |
| 6 | 84 | 15 | 1 | (11,1) | 177 | 11 |

The "cycles-only" entries are additive worst-case payment costs, not measured physical defects. Some exceed N, which is allowed for an upper bound but undesirable for a gap certificate. In contrast the one-face joint choice maintains payment11 across all sizes. The exact coverage-first branch selects a face covering every triangle, then its independent rank-completion bank chooses a minimum-cost useful label with cost11; this is a test of the p_0=0,k=1 regime, not a claim that it must hold generally.

Totals: 64 actual retained bank items, 81 dyadic joint greedy runs plus seven cycles-only endpoints, all 81 joint support/rank/coverage and actual quotient-transfer/legal-trim verifications; twelve exact subset-objective comparisons (11,574 oracle recursion nodes), and fourteen full-face completion branches. The source-level growing geometry and constant near defect on this paid chain were independently proven in the mother paid-homology theorem. Here only the new combined acquisition and its tested tradeoff are asserted. No raw stock, universal budget cap, or fixed-gap solver is claimed.
