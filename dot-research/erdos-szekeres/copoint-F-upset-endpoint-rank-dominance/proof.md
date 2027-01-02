# Endpoint-restricted cumulative rank domination for arbitrary F-upsets

## Theorem

For any one role between two strict total orders on a finite root universe S, ordinary chains increase both orders and F-chains increase input while decreasing output. Let E be the genuine unit critical arc bank for the ordinary-chain rank table. For any F-upset U in S (upward toward larger input, smaller output), let E_in(U) retain precisely the critical arcs whose input endpoint root is in U, and E_out(U) retain precisely those whose output endpoint root is in U. For every rectangle of the rank-table type, each of these retained banks, independently, has cumulative count at least the genuine ordinary-chain rank of the restricted stock U. This is purely a two-order fact, not dependent on actual score additivity or three-order consistency.

## 1. Critical input and output terminal chain covers

A minimum cover by F-chains exists with terminal set equal to the critical input endpoints, and likewise one with terminal set the critical output endpoints. Here terminal means the F-largest root of that chain.

For the input cover, process roots in decreasing input order; their outputs form a sequence of distinct real values. Partition that sequence into increasing subsequences by patience sorting: append the next value x to the subsequence whose current last value is the largest last value strictly below x, or start a new subsequence if no such value exists. At every prefix, the number of subsequences equals the longest decreasing-subsequence length. A direct proof is to sort the current last values in decreasing order t_1>...>t_k. Maintain that t_i ends a decreasing subsequence of length i. The update replacing the first t_i<x by x preserves this fact (if i>1, t_(i−1)>x can be prepended), and if none exists a new t_(k+1)=x has a length k+1 witness. Conversely any decreasing subsequence meets each increasing subsequence at most once. Hence the equality holds at every step. In original root language these increasing subsequences, scanned in descending input, are F-chains in reverse order; their first roots are the F-terminal roots.

The decreasing-subsequence length in the scanned prefix is the ordinary-chain rank at that input suffix with no output restriction, L(input threshold,+infinity). A new subsequence starts exactly when that rank gains one. By the unit critical arc expansion this happens at precisely the input labels of critical arcs; each input label carries at most one critical arc. Therefore the resulting cover has exactly the prescribed input endpoint terminals.

For the output cover, scan in increasing output order and apply the same greedy rule to the negative input values. An increasing subsequence is again a reversed F-chain whose first root is F-terminal. The decreasing subsequence length of the scanned prefix is the ordinary-chain rank with no input restriction and that output prefix. A new subsequence starts exactly at the critical output labels. This proves both exact covers without any assumption that their terminal labels are globally F-maximal.

## 2. Exact rectangular restriction of an arc bank

Let R be the roots with input≥s and output≤t. For arbitrary ambient thresholds s',t', the genuine rank of the substock R is
    L_R(s',t') = L_S(max(s,s'),min(t,t')).
The right-hand side counts exactly the full-stock critical arcs with input≥s and output≤t that also satisfy the query s',t'. By uniqueness of cumulative mixed differences, the critical bank of R, embedded at its original ambient stage coordinates, is exactly that restricted full bank. The ordinary endpoint property guarantees that both endpoints really lie in R: if p→q is the arc, p.input≤q.input and p.output≤q.output, so the input bound at p and output bound at q imply both bounds for both endpoints. No renumbered ranks are compared across substocks.

## 3. Upward inheritance

Fix any rectangle R. Take a longest ordinary chain A in U∩R. Apply the exact input-terminal F-chain cover to the genuine bank of R. Two distinct A roots cannot lie in one F-chain, since their ordinary comparisons have the other sign on output. The respective F-terminal roots of these distinct chains dominate their A members in F; they remain in U by upward closure and lie in R by construction. Each terminal is the input endpoint of one distinct critical arc of R. By Section 2 these are exactly full-stock arcs counted in the rectangle. Thus the cumulative count of full arcs in R whose input root belongs to U is at least |A|=L_U(s,t). Applying the output-terminal cover instead proves the same for output retention. This proves the theorem for every rectangle simultaneously. It is not claimed that retaining both endpoints suffices for nonrectangular U, nor that either retained bank equals the genuine bank of U.

## 4. Two-sided count corollaries

In the three-role box model, if U is F_r-upward for some role r, the full-bank counted boxes limited to those whose role-r input endpoint is in U number at least J(U). Indeed start from the genuine three arc banks of U with witnesses U; replace just role r by E_in(U) using the theorem, then the two other role banks by the full S banks using ordinary substock rank dominance. Two-sided cumulative monotonicity proves count nondecrease, even before enlarging the witness sets to S. The proof works identically for role-r output endpoint restriction. In a rectangular F-upset, one can instead retain both endpoints in U by the exact restriction identity.

For a hypothetical smallest J counterexample with J(S)=n−1, any nonempty proper F_r-upset U satisfies J(U)≥|U|. Therefore the number of counted boxes whose role-r input label, respectively output label, lies in its complement D=S\U is at most |D|−1. In particular a singleton F-minimal label cannot occur as either endpoint in that role among counted boxes. In pair-consistent orders every genuine critical arc extends to a counted box, so such a singleton cannot be a genuine endpoint at all in the minimal counterexample. This conclusion only applies under the stated smallest-counterexample premise. It does not by itself make the paid box sets for disjoint root upsets disjoint.

## Replay

Run node check.js. The independent checker uses both actual and pair-consistent abstract stocks, explicitly derives the unit critical bank from DP tables, restricts it to each rectangle and recomputes the bank of that substock, constructs the two patience chain covers of every rectangle, compares their terminal labels to the correct arc endpoints, checks both cumulative inequalities for many nonrectangular generated F-upsets, and independently verifies the mixed-bank whole-count corollaries. All stage positions remain in the original universe for count comparisons.
