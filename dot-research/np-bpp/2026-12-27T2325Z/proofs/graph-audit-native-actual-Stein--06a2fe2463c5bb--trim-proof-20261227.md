# Actual Steiner feedback masks: subtree packing for exact disjoint odd-word batches

## 1. Mechanical raw mask bank

Use the original actual degree-at-most-three proper positive exact-one region with a verified private feedback material set D exposing a retained incidence forest, all original degree-one materials boundary and retained. The preceding unique Steiner same-boundary recourse theorem computes for each v∈D the only possible one-feedback-bit flip support via its incident rows and their unique actual retained Steiner subtree T_v. Keep a candidate whenever the structural row/material full-edge checks pass: all original incident rows of v lie in a single retained component and are leaves of T_v; nonterminal touched rows have degree two in T_v; every material vertex in T_v is private retained and all its original incident rows/edges are in T_v. Let

    F_v={v} union retained material vertices of T_v.

Every actual row incident to F_v contains exactly two bits from F_v, every other row contains none. Thus F_v is a genuine binary homogeneous mask of the original row matrix and its projection on D is the unit vector e_v. For the present odd-word batch problem, the additional proper two-coloring/exact-word orientation test is not required: a mask failing Boolean exact-to-exact executability can still be a valid odd-chart direction because it changes two bits per row. No arbitrary parity mask is substituted for an uncertified tree structure.

All candidate subtrees and physical masks are acquired mechanically from actual incidence. Each retains its actual row IDs and changed material IDs. There is no target, known satisfying word or hidden source label.

## 2. Exact intersection/conflict relation

For distinct candidate labels v,w, the retained subtrees T_v,T_w either lie in separate retained components or are connected subtrees of one actual tree. If they intersect at a row then both masks touch that original row; if they intersect at a material then full-edge structure of both masks makes every incident row common as well. Conversely any shared touched original row is a vertex in both subtrees. Therefore subtree intersection is equivalent to overlap of their touched rows. Disjoint subtrees also have disjoint changed physical materials, since retained material sets are disjoint and the respective distinct D bits v,w never appear in the other's mask.

Moreover any intersection contains a common row at which the TWO-CHANGED-MATERIAL PAIRS of the masks differ. To prove this, suppose all common rows have identical selected pairs. Start at one common row. If its pair contained v, it could not be the same as the pair of w's mask because F_w contains no D label v. Otherwise all paired material neighbors are retained and common to both masks. Every common changed retained material includes its FULL original incident row set in both masks. It follows that along any path within T_v, common membership propagates through the equal pairs at common row vertices and the full incidences at common material vertices. Since T_v is connected, it reaches a v-terminal row. There its pair includes v, contradicting equal pairs. More explicitly the propagation uses only the retained edges of T_v; a terminal has its one retained neighbor and the D bit v, so if the terminal is reached as a common row equality is already impossible. Hence the claimed different-pair row exists.

Thus define the pair-type conflict graph whose vertices are candidate labels, with an edge iff some common actual touched row uses different changed pairs. This graph is EXACTLY the intersection graph of the actual subtrees T_v. It is chordal: root each retained tree, order candidate subtrees by decreasing depth of their unique closest-to-root vertex, breaking ties arbitrarily. Any later subtree intersecting a fixed earlier subtree contains that earlier subtree's top vertex (the two tops are ancestors on the path to their intersection, and the earlier top is at least as deep); hence all its later neighbors pairwise intersect there, giving the usual perfect elimination property. Separate forest components give disjoint graph components.

This conflict definition is structural pair type, not a general assertion that overlapping XOR moves can NEVER produce a feasible physical word. At an exact word, if both individual moves are executable at a shared row with distinct pairs, the XOR of those two pairs flips the two formerly zero bits in that row and is not exact there; but additional masks or other starting words can change this conclusion. We optimize only disjoint-mask batches, not all simultaneous parity-mask sets or all nonlinear recourse.

## 3. Exact weighted disjoint batch by direct tree DP

For any given rational weight g_v for each candidate subtree, choose vertex-disjoint subtrees of maximum total weight (the same as weighted independent set in the conflict graph). A direct actual tree DP avoids needing a graph-recognition theorem. Root each retained tree. The top of a connected subtree is its unique vertex nearest the root. Define F(u) as the optimal weight of chosen candidate subtrees contained entirely in the descendant tree of u, with no crossing into its ancestor. The empty selection has value zero. Compute bottom-up:

    F(u) = max {
      sum over children z of u of F(z),
      max over candidates T_v with top(T_v)=u of
          [g_v + sum F(z) over all child vertices z of
                         vertices t in T_v, with z outside T_v]
    }.

In the first case no selected subtree contains u, so every selected connected subtree lies wholly in one child branch. In the second any selected subtree containing u has top u; at most one such candidate is possible. Removing this connected T_v separates the remaining descendant part into precisely the child-rooted components indexed by the indicated z. Every other disjoint selected subtree lies in one of them, and their decisions are independent. This proves both directions inductively. Negative weights are allowed since selecting none is permitted. Add root optima across retained components and backtrack the selected actual labels.

The number of candidates is at most |D|. Listing their subtrees, top nodes and child boundary edges, followed by the DP, is polynomial (at most total candidate subtree/edge-boundary sizes plus the retained graph size, apart from rational arithmetic). This is an exact mechanically acquired maximum-weight DISJOINT batch, not an approximation to that restricted problem.

## 4. Odd-word objective and legal physical trimming

Let x be any actual binary odd word of the original inventory: each proper positive row has sum odd (one or three). In particular the all-ones word is odd, so acquisition starts without a target. Every F_v preserves row parity when flipped. For unit material weights define the exact gain of individually flipping mask v at the CURRENT word as

    g_v = W(x)−W(x XOR F_v) = sum_{i in F_v} (2x_i−1),

where W counts selected physical materials. For arbitrary specified coordinate weights insert the actual material weight in each summand. For a disjoint batch, changed material sets and touched rows are pairwise disjoint, so its total physical weight gain is exactly the sum of individual gains. Similarly any additive true per-row defect objective has additive per-mask change for disjoint touched row sets.

Apply §3 with these measured current gains. If the best batch has positive gain, flip exactly its selected physical masks, recompute the actual original word and all rows, and repeat. Each accepted batch strictly decreases integer unit-weight W and preserves odd parity, so there are at most the initial material number of accepted iterations. For rational arbitrary weights this simple integer-step count need not hold; the one-batch optimum remains exact. The procedure terminates at a verified optimum among disjoint batches of this fixed raw Steiner mask bank at the current word. It may stall well above the global optimum; no universal gain or near guarantee is asserted. No arbitrary overlapping multi-mask moves are considered in that stopping certificate.

For a full actual square cubic inventory of N rows/materials, let Q be the number of count-three rows at the resulting odd word. Exact degree-three incidence gives

    3W=N+2Q.

In particular W>=N/3. To make a legal binary word with W<=N/3, remove exactly W−floor(N/3) actual selected materials (nonnegative integer, feasible), chosen by any deterministic actual labels or a separately verified improvement rule. Each removal affects three actual row parities, so the resulting even-row parity defect D_legal satisfies

    D_legal <= 3(W−floor(N/3)) = 2Q+(N mod 3).

If N is divisible by three this is D_legal<=2Q. For an all-ones start, a disjoint batch touching M distinct rows changes exactly two formerly-one material bits in each touched row, so those rows have count one and all untouched rows have count three. Thus Q=N−M and the verified legal trimming bound is D_legal<=2(N−M)+(N mod 3). In particular if M=N, the word is already an exact-one legal word (necessarily N divisible by three). If M>= (1−epsilon)N, this gives an actual legal near witness with parity defect at most 2epsilon N+2. The best such initial coverage is acquired by §3 with weights equal to touched row counts because the touched owner sets are disjoint. No claim that such covering exists on arbitrary promised YES instances.

All statements apply to measured actual Steiner masks from a verified retained forest. Finding a small useful feedback set, obtaining many masks, and obtaining near-full coverage on an arbitrary native high-girth YES graph remain unresolved. This is a target-free actual odd-weight restricted-batch optimization and exact legal backfill, not a proof of any universal fixed-gap decision, NP inclusion, or lower bound on other algorithms. No raw stock rerun.
