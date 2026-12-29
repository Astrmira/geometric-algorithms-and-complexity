# B5 one-run exact budget calculation in linear compressed-input work

## 1. Statement

Assume the one-run circular old order and bipartite rectangle closure from b5-all-one-run-bipartite-circular-exact-budget-proof.md. Remove isolated labels for notation; the active A rows have full intervals [L_i,R_i] of the reversed active B order and both endpoints are nondecreasing. The exact paid budget is already proved to be

    |F| + tau(H_0 \ D),
    F = { (L_k,R_i) : i<k and L_k<R_i },
    H_0 = edges of H on no simple four-cycle.

This note proves three refinements:

1. H_0 is exactly the set of bridges of H. In particular its spanning edge graph is a forest.
2. The count |F| can be computed by two monotone pointers on the distinct endpoint runs, without enumerating eligible pairs, nonstar banks or the physical grid.
3. The bridge lists can be extracted directly from the monotone intervals using only adjacent-row intersections, in total linear work/output in the number of old labels; the residual minimum cover and one optimal old-copy set then follow by elementary tree dynamic programming.

Consequently given the compressed row-interval input and permitted-direct-edge set D, the exact budget and a minimum residual old-copy set can be computed in O(p+q+|D|) word operations, including listing the residual edges and hashing D (or using a supplied constant-time permission lookup). The usual deterministic sorted lookup can instead add its corresponding log factor if hashing is not used. Here p,q count old labels (including those isolated before notation reduction); endpoint indexes and the potentially quadratic answer fit O(log(p+q)) bits per word. If the input is the explicit simple edge adjacency list in its fixed boundary order, closure verification and this budget calculation have O(p+q+|E(H)|+|D|) work with the same lookup convention. No physical network of quadratic size needs to be emitted for the budget count. This is not a claim that producing all the actual paid points can take linear time; the previous sliding-band family has a provably quadratic output inventory.

## 2. Every cycle edge of a one-run graph belongs to a square

The one-run strong ordering says: if two demanded edges (i,j),(k,l) have i<k,j>l then both swapped edges are demanded (B indices use the increasing staircase orientation, which is the reverse of their boundary run).

Consider any induced ordinary graph cycle of length at least six. Being bipartite it alternates rows and columns. Choose the earliest (smallest index) row i appearing in that cycle. Its two cycle-neighbor columns have distinct indexes j<l. Let k be the other cycle-neighbor row of B_j. It is later than i because i was earliest. The original cycle edges (i,l) and (k,j) interleave since i<k and l>j, hence (k,l) is also a demanded edge. This is a chord of the chosen cycle: if k and l were adjacent in the cycle, it would already close the four-vertex cycle i,B_j,k,B_l,i, contrary to the simple cycle's length at least six. Thus every bipartite cycle of length >=6 with no chord is impossible; the graph is chordal bipartite by this direct proof.

Now take any edge e which lies on some simple cycle. Choose a shortest cycle containing e. Its length is even. If length>=6 it has a chord by the preceding argument. That chord splits it into two strictly shorter simple cycles, one still containing e, contradiction. Thus the chosen shortest cycle is a four-cycle. The converse is trivial. An edge lies on no cycle iff it is a bridge in an ordinary undirected simple graph. Hence H_0 is precisely the bridge set. No H_0 cycle can exist. Deleting the permitted-direct subset D leaves a forest too.

## 3. Count distinct forced endpoint pairs without enumeration

Let r_x be the increasing distinct R endpoint values and ell_y the increasing distinct L values. For each upper endpoint run define I_x to be its first (least) row index; for each lower endpoint run define K_y to be its last (greatest) row index. Both sequences of row indexes are strictly increasing.

The pair (ell_y,r_x) belongs to F exactly when I_x<K_y and ell_y<r_x: if any rows i<k realize those endpoint values, their min/max run boundaries meet this strict inequality; conversely choose i=I_x,k=K_y. For a fixed x, the first condition is a suffix of all y indexes (K_y strictly increasing), and the second a prefix (ell_y increasing). Thus count their intersection in O(1) given the two thresholds. With zero-based y indexes define lo(x) as the least index with K_y>I_x (or LrunCount if none), and hi(x) as the number of ell values strictly below r_x. Then

    |F| = sum_x max(0, hi(x)-lo(x)).

As x increases, I_x and r_x increase, so both lo and hi move only forward. Compute endpoint run boundaries by one scan of the active rows, then advance two pointers over the lower runs during the upper-run scan. Total work O(p+q), no list of F or physical grid required.

## 4. Extract the bridge edges directly from neighboring active intervals

For a demanded edge (i,j) to lie on a four-cycle is equivalent to the existence of some other row k!=i also containing j and some other common column. Thus j must belong to the row intersection [L_i,R_i] intersect [L_k,R_k] of size at least two.

If k<i, monotone endpoints imply that intersection is [L_i,R_k]. It is contained in [L_i,R_(i-1)], the intersection with the immediately preceding active row (if any). So any such square using a preceding row is already witnessed by the immediately preceding one, including the size-at-least-two condition. The converse is direct. If k>i, its intersection is [L_k,R_i], contained in [L_(i+1),R_i], the following-row intersection. Hence for every row i the columns of its square edges are exactly the union of up to two intervals

    [L_i,R_(i-1)]       if i>1 and R_(i-1)-L_i+1 >= 2,
    [L_(i+1),R_i]       if i<p and R_i-L_(i+1)+1 >= 2.

Subtract these intervals from [L_i,R_i] by constant-time interval arithmetic. At most three intervals of residual old edges remain on that row. Enumerate these residual intervals explicitly, retaining their mapping to the original old labels. By Section2 they enumerate precisely the bridge set, a forest with at most p+q-1 edges when nonempty. Therefore total work across rows including that enumeration is O(p+q). This is valid even with repeated lower/upper endpoints (twins), disconnected H, and isolated original ports which were removed for notation.

Probe the permission set D for each residual edge and delete allowed residual edges. This leaves another forest.

## 5. Minimum residual old-copy set on the forest

Root every nontrivial component of H_0\D at an arbitrary vertex. The elementary cover recurrence is

    f_v(0) = sum_{child c} f_c(1),
    f_v(1) = 1 + sum_{child c} min(f_c(0), f_c(1)),

where state 1 selects the old vertex for copying, state 0 does not. This is exact because if a parent is not selected every child across a residual forbidden edge must be, while if the parent is selected each child may choose either state independently in its subtree. Leaves have f(0)=0, f(1)=1; isolated old labels cost zero. Sum min(f_root(0),f_root(1)) over components and optionally backtrack choices to obtain the selected old set. Thus residual budget and witness old-copy set both take linear work in the residual forest size. Together with the endpoint count and interval extraction, this yields the stated work bound.

If given an explicit simple graph input with one-run boundary order, remove inactive rows/columns using degrees, reindex active columns, and for each active row compute min, max and count of its incident active columns. The row is interval exactly when cnt=max-min+1. Check the two endpoint sequences nondecreasing. These linear checks are equivalent to the closure theorem; failure means impossible at any budget, success gives the compressed interval data used here. No sorting of row neighbor lists is needed. For an interval-encoded input with gaps of isolated columns, a difference scan across the endpoint intervals identifies all used columns and reindexes them in O(p+q).

The counted answer may be quadratic (the sliding band lower bound), but the computation does not enumerate the paid output. The previous exact construction can be used when the actual geometry is needed.

## 6. Controls

The companion replay independently checks, on all small one-run closed bipartite matrices and random monotone interval stocks:

* direct enumeration of distinct forced endpoint-value pairs versus the two monotone threshold pointers;
* explicit four-cycle edge detection, ordinary bridge finding by graph DFS, and the adjacent-row interval subtraction, with equality of their residual sets;
* tree cover recurrence and returned cover versus brute-force cover on small old counts.

It also evaluates a large compressed sliding-band instance without materializing any demanded edge matrix or paid geometry: for p=m, q=2m, L_i=i,R_i=i+m, the count is m(m-1)/2 plus an exact two-edge residual (the two corners) if neither is allowed direct. This tests the difference between a quadratic exact budget and a linear-size interval input. Such counting controls are not a claim of producing the quadratic actual network at the same work.
