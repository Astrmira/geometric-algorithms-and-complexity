# Many possible owner placements: bounded local clause-variable cover gives a global paid 2SAT-deletion backend

Short addendum to the preceding actual anchor bank menu / majority downward 2SAT proof. There, a global paid variable-deletion backend was conditioned on at most two nondominated placement options per owner. Here placements may be many: eliminate them exactly using the tree Helly property, then measure a small variable cover of each owner's resulting local 2CNF group. The weighted gate reduction is exact when cover size one (known Group Deletion Almost2SAT scope), and gives factor h paid comparator when local covers have size <=h. No generic h bound, no arbitrary group deletion theorem. Same physical tree gluing/actual paid owner semantics.

## 1. Eliminate all owner placement variables by disjoint half-tree clauses

Given same fixed terminal tree and actual candidate banks per edge, first use binary menu phase variables b_e, or alternatively the prior verified majority downward mask family with assertion bits gamma_{i,e,L/R} and hard global unary/incompatible-pair 2CNF. For an owner i and edge, failure to cover its expensive left projection is a Boolean literal or constant in binary phase model (either one of two bank phases, both, or neither), or not gamma_L in assertion model. Failure L forces placement in the OPPOSITE right vertex half-tree. Failure R analogously forces left. Actual bank coverage tests are all exact expensive projection containment; if using assertion model, it is enough to place owner according to asserted coverage, because chosen bank covers every true assertion; no need to assert every possible projection cover.

List these at most two conditional forced-half-tree requirements per edge for i. For every pair with disjoint allowed half-trees, add clause forbidding their failure literals from both being true. For same edge both sides failing, this is included as disjoint opposites. Constants simplify to unit, empty, or redundant clause; literal-identical unit and tautology simplified. This produces polynomial size 2CNF F_i on ONLY global phase or coverage assertion variables, no local placement variable. Empty clause means this owner is unplaceable under all assignments and can be forced paid.

For any global assignment satisfying hard global menu clauses, owner is placeable iff its F_i holds. Necessity obvious, since its placement must belong to every actually imposed half-tree. Sufficiency: these half-trees then pairwise intersect, and nonempty connected subtrees of a tree have Helly property. A short proof: root tree, each subtree has unique nearest-root vertex lying on path from root to any of its vertices; choose deepest such nearest-root vertex among pairwise-intersecting subtrees. For any other subtree, use a common vertex with the chosen subtree; their two nearest-root vertices lie on that root path, and deeper chosen one lies on the other subtree's path to the common vertex, hence in it. Thus common vertex exists. Compute by simply intersecting allowed vertex sets or tree traversal. If no forced requirements, whole tree allowed. This is exact existential elimination for arbitrarily many placements. In binary phase model the bank selected directly; in assertion model choose actual maximal mask witness containing all globally asserted requirements. Hard global menu clauses always retained.

## 2. Measured local variable cover, private indicators and actual paying once

For each owner F_i find a set H_i of Boolean variables such that EVERY nontrivial clause of F_i contains at least one variable in H_i (a vertex cover in its local clause-variable graph). Mechanically simplify constants, tautologies, and duplicate literals first; unary clause forces its variable into H_i. Remove clauses touched by forced unary variables; in residual graph of distinct-variable binary clauses, endpoints of a maximal matching give a cover of size <=2 optimum residual cover. Together size <=2 optimum total cover (all mandatory variables necessarily included). Can also exact small VC search if desired. Record h=max_i |H_i|, no generic small h. Empty group needs no gate or payment; zero-price owner may be paid free upfront; owners with constant empty clause forced pay. Include actual price of those separately. Owner price p_i is exact physical row multiplicity for gap guarantees.

For every i and every selected global variable x in H_i introduce TWO fresh PRIVATE literal indicator variables u_{i,x}^0,u_{i,x}^1. HARD links
   (x=0) => u^0,    (x=1) => u^1.
In all clauses of F_i replace occurrences of selected x literal by its corresponding indicator. Other global literals not in H_i remain unchanged. All transformed F_i clauses are HARD. Crucially every clause has at least one replaced literal. Soft conflict clause for each private copy:
   (not u^0 or not u^1), price p_i.
The same actual global variable may appear in many groups, but every private copy is separately linked to SAME actual bit x, not a replacement of x globally. The global original bank compatibility clauses remain hard.

If a private copy has at most one indicator true, hard links force exactly the correct global literal truth (one link premise always true). If both true, that copy's owner may be paid, with soft cost p_i. In output pay owner i ONCE if ANY of its private copies has both indicators true. All other owners have all copies truthful, so their original F_i satisfied and actual placement possible by §1. For a paid owner its transformed clauses may still be satisfied using extra copies, but no placement is required and its entire physical owner group removed. The actual paid price <= sum of violated soft conflict prices, regardless multiple copies for same paid owner. If no conflict on an owner, must be placeable, so no uncharged failure.

Conversely, any global bank/coverage assignment with retained placeable owners and paid set P gives feasible hard transformed system: for retained owners set correct indicator only, for paid i set BOTH indicators true for ALL x in H_i. Since every clause in F_i has a replaced literal, these paid clauses automatically true. Soft cost exactly sum_{i in P}|H_i| p_i <= h sum_{i in P}p_i. Paid owners may choose arbitrary unused gamma assertions consistent with hard masks; e.g set all their gamma false in a witness when allowed, downward family ensures no new conflict. The hard global assignment of retained comparator otherwise unchanged. Thus transformed minimum soft cost lies between true paid optimum and h times optimum (after forced constants handled). When h=1 the reduction is EXACT weighted owner deletion, even with many placements. This known common-variable-group setting aligns with Foucaud, Hocquard, Lajou, Mitsou, Pierron, *Parameterized Complexity of Edge-Coloured and Signed Graph Homomorphism Problems*, IPEC 2019, Proposition 11, Group Deletion Almost 2-Sat FPT (primary https://drops.dagstuhl.de/storage/00lipics/lipics-vol148-ipec2019/LIPIcs.IPEC.2019.15/LIPIcs.IPEC.2019.15.pdf). Their condition is shared variable in every clause of each group, not arbitrary groups. Here the explicit indicator reduction also proves the integer-weight h-bicriteria.

If wanted, a structural explanation of possible placement compression: fix values of H_i, simplifying all F_i clauses to at most unaries on residual global variables. In assertion-bit model each remaining variable can impose only one specific half-tree (when false). For any phase on H_i and residual unary pins admitting a solution, the possible forced half-trees over all still-free residual assignments pairwise intersect: otherwise a residual binary conflict between two distinct free variables, impossible by cover; constraints involving pinned variables already simplified. Thus one common placement suffices for that H_i phase. In binary bank model at most one still-free edge phase can have two opposite possible forced half-trees, since for two distinct such edges some allowed half-tree pair is disjoint, creating an effective binary conflict. Split that phase once and use same Helly argument. This gives at most 2^h (assertions) or 2^{h+1} (binary phases) universal representatives if desired, but no enumeration needed for gate backend. This optional explanation presumes clauses retained in the cover test before tautology/duplicate simplification and only truly free variables after phase/unit conditioning; impossible branches ignored.

## 3. Existing clause-deletion kernels and true physical gap

Use previous exact integer-weight clause replication/path-gadget reduction: for target soft budget b, each hard clause b+1 independent fresh-variable path copies, each soft conflict p_i copies (cap at b+1 for decision). A path (a or z),(not z or c) charges one violation iff original a or c false at optimal auxiliary assignment; all z fresh. Therefore hard clauses cannot be violated within b. Apply known ordinary clause deletion Almost2SAT Razgon--O'Sullivan arXiv:0801.1300 15^b poly, recover globals and indicators, owner paid once if any copy both true. If hidden true paid integer comparator eta and measured h, b=floor(h eta) suffices, yields actual price <=h eta. h=1 exact weighted comparator. No generic small integer budget. For randomized polynomial approximate backend use primary Agarwal--Charikar--Makarychev--Makarychev STOC05 Theorem3.1 O(sqrt(log n)) approximation as previous note; hard M polynomially large replication, verify hard clauses, soft physical total <=hN (h<=number variables polynomial), choose M=(N+input_size+2)^4 or larger fixed polynomial ensuring approximate all-paid bound below M, handle finitely small direct, success probability and witness verification. With integer physical weights, paid <=O(h sqrt(log expanded_n)) eta. This extension is known clause-deletion optimization, not new general approximation algorithm.

After global bank/coverage selection, retained actual owners have explicit allowed placements; choose one by Helly intersection. Per-edge selected banks cheap rank cap k and expensive projection containment, earlier true-span gluing yields exact retained physical row solver using <=2^{3k+1} local profiles. True target in common charts survives all actual anchors; if retained profile infeasible exact target impossible in scoped chart. Reconstruct physical expensive word, clamp only nonbinary outside retained rows, count Q bad<=actual paid row mass R, legal trim D<=2R+(N mod3). Thus conditional promised gap if integer comparator * h (and approximate factor if used) is small enough; actual original rows checked. If no near witness no universal decision. Given explicit bank menus all conflict clauses and covers polynomial; optional complete rank-k bank acquisition from previous note QP for k=O(logN). No generic small cover, no arbitrary weighted real budget theorem, no new raw inventory or highgirth reduction.

## 4. Pure finite controls

Companion `c4-synthetic-anchor-bank-owner-Helly-clauses-variable-cover-indicator-gate-many-placement-paid-replay-20261228.js` uses the prior exact pure represented GF3 star coverage masks (3 owners, 3 cut banks, each owner can use 4 placements) and three fixed submenus. Every bank combination checks Helly-eliminated clauses vs actual feasible vertices. Each owner has six pair clauses and a cover of three right-coverage variables. Exact brute force of private indicator relaxations verifies true paid optimum vs gate optimum and once-paid price. Also all 27 ways to restrict each edge to two of its three bank masks, all 8 binary bank phases and owner placement checks. No physical raw data. Does not assert approximation tightness; these fixed controls happen to attain equal paid and gate optima despite h=3.

{
  "clauses": [
    6,
    6,
    6
  ],
  "cover": 3,
  "controls": [
    {
      "menus": [
        [
          42,
          9,
          24
        ],
        [
          33,
          42,
          36
        ],
        [
          18,
          6,
          42
        ]
      ],
      "bankComb": 27,
      "heliChecks": 81,
      "gateChecks": 648,
      "paidOpt": 0,
      "gateOpt": 0,
      "gateActualPaid": 0,
      "sol": {
        "B": [
          42,
          42,
          42
        ],
        "choices": [
          0,
          0,
          0
        ]
      }
    },
    {
      "menus": [
        [
          9,
          24
        ],
        [
          33,
          42,
          36
        ],
        [
          18,
          6,
          42
        ]
      ],
      "bankComb": 18,
      "heliChecks": 54,
      "gateChecks": 432,
      "paidOpt": 2,
      "gateOpt": 2,
      "gateActualPaid": 2,
      "sol": {
        "B": [
          24,
          42,
          42
        ],
        "choices": [
          1,
          0,
          0
        ]
      }
    },
    {
      "menus": [
        [
          9
        ],
        [
          33,
          36
        ],
        [
          18,
          6
        ]
      ],
      "bankComb": 4,
      "heliChecks": 12,
      "gateChecks": 96,
      "paidOpt": 10,
      "gateOpt": 10,
      "gateActualPaid": 10,
      "sol": {
        "B": [
          9,
          36,
          18
        ],
        "choices": [
          2,
          4,
          1
        ]
      }
    }
  ],
  "phaseChecks": 648
}
