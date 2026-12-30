# Mandatory spanning ghosts restore submodularity of a paid normal cut, with simultaneous owner placement

This is a basis-independent *normal-span* alternative to optimizing paid primal width in a chosen coordinate support graph, though it uses a fixed actual normal basis as terminals. The earlier seven-line counterexample ruled out a naive submodularity assertion when the two retained shores may lose total rank. Keeping an independent spanning set of ghost terminals neutralizes exactly that lost-rank term. A ternary assignment of actual owner groups to the two shores, or payment and omission, becomes a submodular minimization problem. Much more than an individual cut test follows: lattice uncrossing produces compatible placements of every owner not paid on ANY tree cut, and a local rank bound gives an exact physical odd-chart solver. The total paid union is a *measured* certificate; small per-cut payments alone do NOT prove a globally small union. No general low-width or NP inclusion claim.

## 1. Exact cut function and polynomial oracle

Work over a fixed finite field (the eventual physical application below uses GF2). Let E be the labeled owner groups, each with a supplied subspace E_i in a common vector space V. In the actual application these are spans of the exact essential forms of physical odd-chart count-three factors; singleton, zero, repeated and coincident forms are permitted. Replace V by the span of all groups, dimension d. Fix ANY independent basis B of V, treated as additional DISTINCT ghost group IDs with one-dimensional spans. These ghosts have no physical owner, impose no cost and may never be paid. They merely guarantee the combined retained shore rank d. The ground G is the disjoint union E+B, r(A) is the rank of the span of groups with IDs A. It is integer, monotone and submodular. Let a>0 be an integer multiplier for rank, p_i>=0 integer owner prices. Rational prices/rank multipliers can be put over a common denominator, but the resulting INTEGER width parameter matters.

For S contained in B, choose A contained in C contained in G with
  A intersect B = C intersect B = S.
The left shore is A, right shore is G minus C, paid groups are C minus A. Define
  F(S)= min [ a(r(A)+r(G minus C)-d) + p(C)-p(A) ].
Here p assigns zero price to ghosts. Both shores together contain every basis ghost and span all V, so their intersection rank equals r(A)+r(G minus C)-d exactly. Thus F is the true best tradeoff between retained intersection rank and payment in this mandatory-terminal model; it is not merely a heuristic lower estimate.

On a doubled ground recording membership of A and C, r(A), r(G minus C) and the modular term are submodular (complementing all variables of one set preserves submodularity). The family A subset C is closed under coordinatewise intersection and union; fixing terminal membership is also closed. Constrained minimization is ordinary polynomial submodular minimization: fix terminal bits, add the penalty M for each ID in A but not C. This penalty is a directed cut submodular term. Off the nesting domain the original algebraic score is bounded below by -ad-sum p; some feasible score is <=ad+sum p. M=2ad+2 sum p+1 forces feasibility. All rank evaluations are Gaussian and the scores have polynomial bit length in the finite input and price encodings. Use a standard exact integer submodular minimization algorithm.

For any cuts S,T choose their respective minimizers. Their meet (A cap A',C cap C') and join (A cup A',C cup C') are feasible for S cap T and S cup T. Submodularity of their score proves F(S)+F(T)>=F(S cap T)+F(S cup T). Swapping shores is (A,C)->(G minus C,G minus A) and preserves paid set and score, proving symmetry. F(empty)=0 by putting everything on the right; nonnegative intersection ranks and prices give equality. In fact F({b})<=a by putting only basis ghost b on the left. Thus F is an integer symmetric submodular connectivity function on the d mandatory terminals. This construction does NOT contradict the previous pure paid cut counterexample, whose ground cut is prescribed on ALL owners and whose retained total rank may decrease.

For d=0 solve constant factors directly; d=1 use a single terminal node, no payment needed, enumerate at most two phases in the physical case. For d>=2 use Korhonen--Oum, *Branch-width of connectivity functions is fixed-parameter tractable*, arXiv:2601.04756 (https://arxiv.org/abs/2601.04756), exact integer symmetric submodular oracle theorem: width <=k or certificate >k, time 2^{O(k)} gamma d^6 log d + 2^{O(k^2)} gamma d, gamma the oracle time. Test EVERY returned edge cut by the exact oracle and obtain both the score and minimizer. A supplied terminal tree may instead be tested directly with rational scores; no scaled-parameter acquisition claim for arbitrary binary-precision prices. In particular scaling a tiny payment price by a huge denominator may destroy a low integer width bound.

## 2. Canonical lattice minimizers and simultaneous placement

For a fixed S, the minimizer pairs form a distributive lattice under componentwise meet and join. Indeed both are feasible, submodularity gives their total score at most 2F(S), and each score is at least F(S). Let (A_S,C_S) be its coordinatewise minimum, the meet of all minimizers. It is mechanically obtainable by a lexicographic secondary objective minimizing |A|+|C|: multiply the primary integer score by 2|G|+1, then add the cardinality. The least pair is included in every minimizer and uniquely minimizes that cardinality. The maximum pair is obtained by maximizing cardinality among minimizers. Nesting penalty can be increased accordingly or included in the primary score.

If S subset T, meet of their two minima is feasible for S and join for T. Same score argument makes both minimizers. Minimality at S forces that meet equal the original minimum, giving A_S subset A_T and C_S subset C_T. For disjoint S,T, S subset B minus T, and the least minimizer at B minus T is at most its greatest. The shore swap is an order-reversing lattice bijection; that greatest is exactly (G minus C_T,G minus A_T). Consequently
  A_S intersect C_T = C_S intersect A_T = empty.
No arbitrary choices of equal-score minimizers are needed.

Root the subcubic terminal tree at an internal node (or subdivide an edge for a root, harmless). For each downward edge take S to be its descendant terminal set, and its least minimizer as above. Pay once the union P of all C_S minus A_S. For a row i outside P it is left or right on every edge. The downward cuts on which it is left are upward nested: being left in a child implies left in each ancestor cut, and it cannot be left in two disjoint child shores. Start at root and follow that unique left-child edge while one exists. The stopping vertex v is its unique placement. By monotonicity/disjointness, i is placed in the downward shore of an edge iff it was assigned left in its cut witness. This is an actual simultaneous partition of retained owners among vertices, not independent incompatible edge replies. Ghost b stays at its terminal leaf. No owner duplicates, and each row in P is charged only once even if dropped many times.

At each edge the ACTUAL retained shore spans are subspaces of the witness left and right spans, respectively. They also jointly span V by the ghosts. Hence the actual intersection W_e of the retained spans has dim <= floor(F(S)/a). If terminal tree max score k, let w=max_e dim W_e<=floor(k/a), directly recomputed by Gaussian elimination. The measured true paid price p(P) <= sum_e p(C_S minus A_S), but might be far smaller. There is no general small-union bound from merely controlling each cut.

## 3. Local packet rank and exact tree functional gluing

At vertex v, let M_v be the span of all actual retained owner groups placed there and B_v the local basis ghost span (zero, except possibly rank one at a terminal leaf). The other terminals partition among the at most three incident branch sides. Write U_i for the span of all retained owners and ghosts in the ith such branch. Its edge adhesion is
  W_i = U_i intersect span(B_v+M_v+sum_{j!=i} U_j).
Every m in M_v expands uniquely in the original BASIS as m=m_0+sum_i m_i, m_0 in B_v and m_i in the span of basis terminals on branch i, hence in U_i. Rearranging, m_i lies in the other-shore span and thus in W_i. Therefore
  M_v subset B_v + sum_i W_i.
The local bag J_v = B_v + sum_i W_i already contains all its actual placed factors and has rank <=3w+1, using the actual degree <=3. We do not enumerate full global V^*.

In fact the span of the bags J_v in either edge shore equals the true shore span: each internal or incident boundary W_e in those bags lies in that shore (use the smaller edge component that lies inside it), and each assigned owner and ghost lies in its bag. Therefore the intersection of the two bag-shore spans is precisely the recomputed W_e. Enumerate linear functionals on J_v; an edge matches restrictions to W_e. They glue to a single linear functional on V by induction. When attaching a child subtree to the parent bag and already attached siblings, the previously glued span is inside the child's opposite shore, contains W_e and intersects the child span exactly W_e. Agreement there is necessary and sufficient for a linear extension to their sum. This proves exact feasibility and minimum additive local factor cost by tree DP, with per-bag at most q^{3w+1} profiles over GF(q), polynomial per-profile field arithmetic and pair-owner checks. Child choices are independent once the parent profile is fixed. Backfill gives a true global functional.

For an optional ordinary leaf-group refinement, expand vertex v into a subcubic tree containing its incident branches, local ghosts and owner-group leaves. At any new cut all original branch spans U_i lie wholly on one side or the other, and local owner/ghost spans lie in J_v. If x is in both shores, equate its two decompositions as sums of branch components and local terms. Each component from U_i lies also in the span of the other branches and local groups, hence in W_i. Thus x lies in B_v+sum W_i=J_v. New width at most 3w+1. No need to use this refinement in the DP.

## 4. Actual physical application, hidden comparator, and scope

Use the exact actual GF2 odd chart x=x0+eval(h), where material bits are actual affine readouts with their actual offsets. For each row take its actual nonconstant defect/count-three factor on its true normal span E_i, rank <=2 (odd parity gives sum of homogeneous forms zero). A row with a constant defect can be included as a zero-span factor. If groups collect identical or same-span actual physical owner rows, store the complete actual local truth/cost table and their multiplicity m_i. No physical row belongs twice. The span V of these normals may have rank smaller than the supplied full chart; any functional on V extends by Gaussian to the full chart. Actual offsets stay in each cost table. Basis ghosts cost nothing. An exact target satisfying every true physical row remains feasible after paying P. DP can minimize the sum of count-three factors of retained groups, or require their zero values. On YES it obtains zero retained defects. Then the recovered full odd word has Q3<=sum_{i in P}m_i; evaluate ALL original rows to verify. In a cubic square inventory weight W=N/3+(2/3)Q3. Delete arbitrary W-floor(N/3) selected materials to obtain a legal word, whose parity defect count is at most 3 times the number deleted, i.e. D<=2Q3+(N mod3). Thus when the verified paid physical union R=sum_{i in P}m_i is small enough compared to the required promise gap, actual YES has verified near-legal output and promised NO cannot pass. If the retained exact system is infeasible, the full exact system is also infeasible. If the measured paid union is too large and no verified near result is obtained, return UNKNOWN rather than an unjustified NO. Using p_i proportional to actual multiplicity helps select cuts but p(P) and actual R are distinct if different prices used.

A useful sufficient condition for *terminal tree width*: suppose a hidden retained owner family (delete P*) has a subcubic ordinary normal-span tree of width t, with each chosen basis vector lying in at least one retained owner span. Attach each basis ghost at such an owner leaf, replacing that leaf by a small subcubic local tree. Cuts inside this expansion have one side in that owner's span, rank at most b=max_i dim E_i (<=2 here); old cuts are unchanged. Restrict to the minimal tree on the ghost leaves. Each terminal cut corresponds to an edge of this expanded tree. Assign retained groups as on that cut and pay all P*: F(S)<=a max(t,b)+p(P*). If a basis vector is absent from all retained owner spans, adding it as a new leaf can increase old and new cut ranks by at most the total number of such extra ghosts (attach in a local tree); the preceding bound can be increased by that number. The basis can be chosen among actual normals. This proves a measured hidden-comparator implication for the integer oracle, NOT that its output tree has union P of weight O(p(P*)). Even on the good hidden tree, individual minimizing cuts may select different paid rows. No such simultaneous budget theorem is used here.

This exact construction addresses the failed submodularity of the earlier min-deletion paid normal cut. It is distinct from the earlier coordinate-dependent weighted primal menu hypergraph decomposition, which has a stronger logarithmic paid-budget approximation given its different hidden comparator. Here no good support basis for small primal scopes is assumed. The expensive mandatory basis terminal cut, integer width, and especially globally measured paid union remain conditions. No universal comparator, generic high-girth conclusion or solver lower bound is asserted.

## 5. Independent replay specification and controls

Pure represented-space controls only, no physical source or new raw inventory. Companion `c4-synthetic-fixed-mandatory-basis-ghost-paid-cut-all-ternary-minimizers-lattice-uncrossing-owner-placement-bag-rank-replay-20261228.js` uses fixed GF2 dimensions 4,5,3, respectively 6,7,7 labeled soft groups, including rank zero, zero prices, dependent and mixed spans. For EVERY terminal cut it enumerates all 3^m assignments and both extremal minimizers; checks the exact least/greatest remain optimal, all submod inequalities, all nested monotonicities, all disjoint inequalities and complement reversal; then fixed terminal tree simultaneously places all retained rows and verifies each edge span, local span inclusion, and rank. Controls were deliberately small and not optimized to produce a tractability claim.

Exact output:
{
  "controls": [
    {
      "d": 4,
      "m": 6,
      "a": 3,
      "evals": 11664,
      "subChecks": 256,
      "nestedChecks": 81,
      "disjChecks": 81,
      "compChecks": 16,
      "extremalChecks": 32,
      "terminalWidth": 5,
      "paid": [
        2,
        4
      ],
      "paidCost": 2,
      "width": 1,
      "maxLocal": 2,
      "maxBag": 2,
      "placements": [
        [
          1,
          0
        ],
        [
          5,
          0
        ],
        [
          0,
          1
        ],
        [
          3,
          4
        ]
      ]
    },
    {
      "d": 5,
      "m": 7,
      "a": 2,
      "evals": 69984,
      "subChecks": 1024,
      "nestedChecks": 243,
      "disjChecks": 243,
      "compChecks": 32,
      "extremalChecks": 64,
      "terminalWidth": 4,
      "paid": [
        1
      ],
      "paidCost": 0,
      "width": 2,
      "maxLocal": 5,
      "maxBag": 5,
      "placements": [
        [
          2,
          0
        ],
        [
          0,
          1
        ],
        [
          3,
          1
        ],
        [
          4,
          1
        ],
        [
          5,
          1
        ],
        [
          6,
          1
        ]
      ]
    },
    {
      "d": 3,
      "m": 7,
      "a": 5,
      "evals": 17496,
      "subChecks": 64,
      "nestedChecks": 27,
      "disjChecks": 27,
      "compChecks": 8,
      "extremalChecks": 16,
      "terminalWidth": 5,
      "paid": [
        4,
        6
      ],
      "paidCost": 4,
      "width": 1,
      "maxLocal": 2,
      "maxBag": 2,
      "placements": [
        [
          0,
          0
        ],
        [
          1,
          1
        ],
        [
          2,
          2
        ],
        [
          3,
          2
        ],
        [
          5,
          2
        ]
      ]
    }
  ]
}

Totals: 99,144 actual ternary assignment evaluations, 1,344 submodular checks, 351 nested and 351 disjoint checks, 56 complement and 112 extremal checks. Actual fixture widths 1,2,1; local bag ranks 2,5,2; paid union price 2,0,4. The replay does not itself test the general large-scale SFM or branchwidth implementations; those are the cited known algorithms with the proved oracle and parameter.
