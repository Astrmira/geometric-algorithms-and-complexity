# Balanced exact5 high-SOURCE-girth: sign-token matching, acquired degree2 half-phase support, true source error <= 1/20 + O(1/g)

A new deterministic approximation theorem for the ACTUAL ordinary source class with proper 3CNF, each variable exactly5 occurrences split 2/3 between the two literal signs. It acquires small mixed row budget and support degree2 without any assumed low rank, supplied target, or unknown matching phases. Require actual SOURCE Berge girth g growing for the asymptotic bound. This is NOT the high girth of a native cubic B2 lift of an arbitrary source, and the positive constant 1/20 does NOT give arbitrary smaller fixed gap epsilon or NP inclusion. We use classical Tutte–Berge matching deficiency and ordinary bipartite augmenting paths; all actual phase reconstruction and original clause checks explicit.

## 1. Actual sign tokens and a genuine fractional perfect matching in token graph

There are n variables, m=5n/3 actual proper triple clauses (no repeated variable in a row). Each variable has both phase signs, with literal occurrence counts2 and3. For each actual variable v introduce two distinct tokens (v,0),(v,1). An actual row with three signed literals gives three DISTINCT tokens (satisfying phases of its three distinct variables). Put the three pair edges among them into a loopless undirected token graph H, retaining the actual row-owner label of every pair edge. Parallel pair occurrences may be merged with summed weights for the fractional argument; a selected matching edge can later retain any actual row owner. Token occurrence degree d(t) in the literal-incidence inventory is 2 or3, not its pair-graph degree.

At each actual row let a,b,c be the reciprocals of its three token occurrence degrees, each in {1/3,1/2}. Assign nonnegative weight to the three actual row-owner pair edges:
       weight(ab)=(a+b-c)/2,
       weight(ac)=(a+c-b)/2,
       weight(bc)=(b+c-a)/2.
All positive, smallest possible >=(1/3+1/3-1/2)/2=1/12. Within this triangle the pair weights incident to token a sum exactly a, similarly b,c. Summed over the d(t) real occurrences of each token, its full fractional pair degree equals d(t)*(1/d(t))=1. Thus we have an explicit FRACTIONAL perfect matching in H, 2n actual tokens, every degree sum1. This alone would not imply integral perfect matching; odd components must be controlled.

## 2. Small real token sets give boundary mass; Tutte–Berge defect O(n/g)

Write g for the ACTUAL SOURCE Berge girth, i.e. actual bipartite row-variable incidence girth 2g. The token incidence graph splits variable nodes by sign but retains EACH actual row occurrence once. Any simple cycle in this split graph projects to an edge-DISTINCT closed trail in the true original incidence graph: two opposite-sign token vertices of one original variable may identify, but an actual incidence edge cannot repeat because its row has that variable only once and fixed sign. Such a nonempty undirected edge-distinct closed trail contains a simple cycle no longer than itself. Thus a token-incidence cycle using fewer than g distinct token vertices would contradict the original source Berge girth. This avoids an unjustified assumption that original variable projections remain distinct.

For a nonempty actual token subset T of s=|T|<g, consider the bipartite graph on T and all real clauses meeting T, keeping their incidences to T only. It is a forest by the above cycle projection. Let a_j be number of clauses meeting T in exactly j tokens (j=1,2,3). The number of retained edges ell satisfies
              ell=a_1+2a_2+3a_3 >= 2s
since each token has >=2 actual occurrences. Forest with at least one component gives
              ell <= s + (a_1+a_2+a_3) -1,
hence a_2+2a_3<=s-1. In particular
       a_1+a_2 = ell-a_2-3a_3
                >=2s - (3/2)(a_2+2a_3)
                >= (s+3)/2.
A clause meeting T in exactly one token contributes to fractional cut mass in H exactly that token's weight reciprocal, >=1/3. A clause meeting T in exactly two tokens contributes exactly the OUTSIDE token's reciprocal, also >=1/3 (sum its two pair weights). Other clauses contribute0. If s is odd >=3 and <g, there are at least3 boundary clauses, so fractional cut mass >=1. For singleton s=1, cut mass exactly the token's fractional degree1 (no loop). Therefore EVERY odd token subset of size <g has fractional perfect matching cut mass at least1. All these counts are genuine literal-occurrence and pair-owner mass, not an unweighted shortcut through a triangle graph.

Apply classical Tutte–Berge formula to H: the deficiency delta (number of unmatched tokens in maximum integral matching) is
                    delta=max_{S subset V(H)} [odd(H-S)-|S|].
For any S, separate its odd connected components into small (size <g) and large (>=g). Every small odd component has fractional cut mass >=1, and all its external neighbors are in S (components of H-S have no edges between them). Total mass of such cuts at S <= sum of fractional degrees of S = |S|, so number of small odd components <=|S|. Number of large odd components <=2n/g by disjointness and size. Thus uniformly
                               delta <= 2n/g.
Compute an ordinary maximum integral matching of actual H (parallel owner labels do not alter cardinality). No low rank, spectral mixing, expansion or truth target assumed. If H is fragmented it may have an integral deficiency; this bound correctly charges its actual small-odd-cut structure.

## 3. Acquire degree2 half-weights by preserving all previously occupied row slots

Replace each actual source row by two identical capacity-one slot vertices. Each sign token adjacent to both slots of every actual row in which it occurs. We need saturate all 2n tokens. Fractional feasibility is explicit: token sends 1/d(t) to each of its rows, total1. Each actual row receives at most3/2<2 total token mass, which can be split equally between its slots (each load<=3/4), so standard bipartite maximum matching saturates all tokens by fractional integrality/Hall.

Initialize a partial integral token-slot matching from the computed pair matching of H. For each selected token pair choose one ACTUAL owner row of its pair edge, fill the two slots of that row with its two actual tokens. Distinct selected pair edges cannot need the SAME owner row: that original clause has exactly three token positions, hence any two pairs in its triangle share a token, contradict disjointness of matching. So no owner collision. Initially 2n-delta tokens and exactly (2n-delta)/2 full rows matched; all other rows empty.

Extend this partial matching to complete token saturation by standard augmenting paths in the true token-slot bipartite graph. Each augmentation starts an unmatched token, ends an unmatched slot, and every interior previously matched SLOT remains matched after toggling. Thus every previously occupied slot stays occupied, including both slots of every already-full row; partners can change but its occupancy cannot drop. All token incidence signs actual. After exactly delta augmentations, all tokens matched. A row with one matched slot can only be created by adding the first slot to an empty row, so number a_1 of mixed rows (one occupied slot) <=delta. Some may later become full, never increase this bound. Row counts now a_0 zero, a_1 mixed, a_2 full satisfy
               2 a_2+a_1=2n,  a_0+a_1+a_2=m,
hence a_0=m-n-a_1/2 <= m-n=2n/3.

Assign fractional original variable–row incidence weight1/2 to each such token-slot match (discard slot identities after). Each real variable's TWO opposite sign tokens necessarily matched to TWO distinct real rows: a proper actual clause contains its variable at most once, with only one literal phase, so the opposite sign cannot also use that row. Thus every variable has exactly two positive fractional edges of weight1/2 with opposite signs, variable sum1, genuine bit marginal1/2. Full rows two support variables (distinct) of weight1/2; mixed rows one; zero rows no edges. SUPPORT maximum degree2 acquired mechanically, no high branch mass or small LP active rank assumption. This is an underlying fractional maximum matching of the actual source, which in particular still has expected true count3/2 on every row. (An optional ordinary weighted matching with row-slot pairing edges could minimize mixed count exactly for fixed half marginals, not needed for the proved bound.)

## 4. Actual phase segments, independence and deterministic near word

Pay all a_1 actual mixed rows once. Original support variables each have two ORIGINAL incident opposite-sign half edges, including any edge to a paid mixed row. Remaining uncharged full rows link their TWO selected support variables. The support after removing mixed rows decomposes into paths/cycles of variables joined by full row vertices, with possible singleton variables. Orient each path/cycle along its consecutive variable order; each variable's original left/right edge fixes its actual satisfying bit in that edge's real clause. At path endpoints the outward missing edge leads into a paid mixed row and is still a legitimate phase choice; singleton chooses orientation of its two original edges. The two choices are opposite bits. On a consecutive segment of variables choose all-left or all-right phase: every full row between consecutive variables in that SAME segment gets exactly one selected true support incidence, so is certainly true. This is actual matching support phase, not synthetic Boolean row law.

For integer L>=1 with conservative strict L+1<g (the proof only needs L<g), split each path into consecutive segments of at most L actual variables; last short segment allowed. Paths pay ceil(q/L)-1<=q/L boundaries for q vars. Cycles of q<=L keep one full consistent cycle phase, no boundary; larger cycles pay ceil(q/L)<=2q/L gaps INCLUDING wrap. Count each actual full boundary row ID once. Total new paid boundaries <=2n/L. No branch pay in this degree2 support case.

Choose independent fair phase per segment, each variable then fair bit. Every actual uncharged full row has a true witness regardless of all variables in other segments. A ZERO actual row r outside support cannot contain two variables in the same segment: along that segment between them there is a simple actual path through at most L-1 distinct full rows, and adjoining r (not a support row) closes an actual simple bipartite cycle of Berge length <=L<g. For whole short cycle segments use a simple arc along its support with the same bound. Therefore every zero row's three variables lie in THREE DIFFERENT INDEPENDENT phase groups. Each literal fair, exactly independent for that actual clause, so probability all three false is exactly1/8. No independence between different clauses needed.

Conditional expectation gives deterministic full actual word: sequentially choose each segment's phase with conditional expected number of zero-row failures not increasing. For a zero row, if any already assigned literal true, conditional false probability0; otherwise 2^{-u} where u is number of as-yet unassigned literal groups (each at distinct group). Rational arithmetic even scaled by8 suffices. Paid mixed/boundary rows pessimistically charge1; they may also be true. Verify every actual original row. Result:
       B <= a_1 + 2n/L + a_0/8
         <= delta + 2n/L + (m-n)/8
         <= 2n/g + 2n/L + n/12.
For m=5n/3 this yields
                      B/m <= 1/20 + 6/(5g) + 6/(5L).
Take L=floor(g/2) for g>=4 (strict L+1<g), or L=g-2 where >=1; as actual source g grows, B/m<=1/20+O(1/g). The 1/20 comes from the uncovered row fraction (m-n)/m=2/5, each with exactly 1/8 failure probability, not from mistaking a native row error objective. For small g bound may be weak; actual returned word check can be much better.

Polynomial construction uses ordinary general maximum matching, bipartite augmentation, support segment traversal, and exact conditional expectation. This is a natural structural positive upper bound for BALANCED proper exact5 HIGH-SOURCE-GIRTH, even without satisfiability. It does NOT cover arbitrary signs/occurrences, does not show source girth preserved by native fixed-gap reduction, and cannot distinguish arbitrary fixed PCP gap epsilon<1/20 via this bound. No NP inclusion, arbitrary native B2 near solution, or general lower bound follows.

## 5. Natural fixed finite real source control, independent checks

Actual rows generated without target using the 27 nonzero singular vectors of explicit GF(2)^6 quadratic form
        Q(x)=x0*x1+x2*x3+x4+x5+x4*x5  (mod2).
Use points sorted by 6-bit value; for every distinct pair of singular points whose xor is also nonzero singular, take the actual triple of those points (dedup and sort). This gives the classical small generalized quadrangle incidence but all counts independently verified from this explicit construction, no reliance on name/external data. Actual n27 variables, m45 proper triple rows, degree5 every variable. Actual bipartite incidence BFS girth8, hence g=4 source Berge. Deterministically give each variable's first two incident rows literal satisfying bit1, other three bit0. No seed or target. Set L=2 (strict L+1<g).

One fixed hosted JS run with standard Edmonds blossom maximum matching, exact integer scaled pair masses (scale12), token-slot augmentation, actual degree2 phase segments and conditional expectation (risk scale8) passed:
 * 54 actual sign tokens, every degree2/3; each pair fractional degree total12; independent exhaustive singleton and triple token cut checks 54+choose(54,3)=24,858, minimum cut mass12=1, forest incidence inequality also checked.
 * Actual token graph connected components sizes16,9,29, so independently any matching misses >=2 tokens; blossom matching size26 achieves delta2, confirmed maximum (empty-set odd component witness).
 * 26 selected owner rows fill both actual slots, owner distinct. Token augmentation saturates all54 tokens, occupied-slot checks each step. Full rows26, mixed2, zero17. Each actual variable two distinct opposite-sign incidences.
 * After segment split into14 independent phase groups, actual paid row union15 (mixed2 and13 boundary rows), all zero rows have distinct actual group IDs in their three variables, initial risk17/8. Exact phase conditional expectation outputs actual word [0,1,0,0,1,0,1,0,1,1,1,0,0,1,0,0,1,0,0,1,1,0,1,1,0,0,0].
 * All45 original rows checked; actual bad IDs [0,7,9], all paid, ZERO zero-row failures. This is true B3 (far below crude bound), finite g4 control only, no asymptotic sampling claim.

Standalone public files (no private input paths):
  B2-ordinary-balanced-exact5-source-GQ-g4-token-matching-phase-20261227-raw.json
  B2-ordinary-balanced-exact5-source-GQ-g4-token-matching-phase-20261227-result.json
  B2-ordinary-balanced-exact5-source-GQ-g4-token-matching-phase-20261227-replay.js
Replay regenerates actual GF2 points/rows, source girth, sign assignment, exact fractional pair/odd cut checks, blossom matching + independent odd-component lower bound, token-slot extend, segments and verified integer word. Node.js no dependencies.

Independent C3 mathematical audit PASS (no raw rerun): token triangle weights positivity and degree, edge-distinct closed-trail projection from signs, forest incidence/boundary inequality, small odd comp mass into S + large count Tutte–Berge, triangle owner distinct, integral slot augmentation preserves occupied slots, opposite tokens cannot occupy same proper row, degree2 path/cycle phase consistency, short segment actual incidence geometry, exact zero-row independence, conditional expectation and 1/20 ratio all checked. Parent independent coarse chain audit also passed; strict L+1<g conservatively retained. These are internal proof checks, not a claim of external peer review. No generic low-risk assumption, no arbitrary source/no arbitrary epsilon closure.
