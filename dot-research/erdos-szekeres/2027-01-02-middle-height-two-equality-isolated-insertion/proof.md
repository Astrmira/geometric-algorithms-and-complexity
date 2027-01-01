# Isolated insertion saturation of middle-height-two no-isolation budget-two equality

Ordinary GP one-sided pinned ES stock: anchors a=(0,0), b=(1,0), interior above chord. Prices t_i>=1, G(t) pinned path budget as before. Middle poset M means i<j in original x order, r_i<r_j,s_i>s_j in coordinates r=x/y,s=(1-x)/y (equivalently the anchored triangles nonnested). Use the B-worker exact theorem in es-middle-height-two-no-isolation-proof.md: when M nonempty, height at most two, no isolated vertex, its source antichain S and sink antichain T are compatible internally; each full anchored h_i=alpha_i+beta_i exceeds its restricted h_i^S or h_i^T by at least one (outgoing cap for S, incoming cap for T); the two product Kraft inequalities imply mass<=2 at G<=2. We use that proved result on its precise scope, and the earlier actual two-phase/slice-chain method from compatible-budget-two-equality-saturation.

**Theorem.** Suppose the old one-sided stock is in this middle-height-two no-isolation class with G=2 and exact mass sum 2^-t_i=2. Insert any new GP point p above the same chord such that p is **isolated in the augmented middle poset** (compatible with every old point). Then the maximum pinned score over old paid paths, evaluating ranks on the augmented actual stock with p forbidden as a written label, rises from 2 to 3.

In particular saturation also holds for any insertion that remains in the prior no-isolation height-two class (nonisolated p preserving height follows the cited mass theorem); for an insertion on the opposite anchor side or a general insertion introducing height three, additional argument is needed or the applicable local mixed-side theorem. This packet handles the missing isolated-insertion case, not arbitrary equality stock.

## 1. Equality and exact two group tilings

Let h_i^X be restricted anchored rank sum in X=S or T with anchors. From B's proof t_i>=h_i^X, mass of each antichain <=1. Total two forces both masses one and all t_i=h_i^X. Singleton scores also force h_i^full<=t_i+1; combined with the exact external cap extension, h_i^full=h_i^X+1. In the two projective coordinates
 A=(u,v)=(y/x,(1−x)/x), B=(z,w)=(y/(1−x),x/(1−x))=(u/v,1/v),
this extra unit is precisely B+ (outgoing positive cup in B) for S, corresponding to outgoing original cap to b; and A+ (outgoing positive cup in A) for T, corresponding to incoming original cap from a. To see this identification directly, on one-sided points an original cap to b has all its earlier edges strictly above the corresponding final slopes to b, which project in B to positive slopes in increasing B horizontal order (all vertices before b). Original caps from a similarly project to positive A slopes with traversal reversed. The two projected half-chains from anchored hull ranks split at the eligible minimum vertical point as in the compatible projective Kraft theorem; the other half-rank is exactly the original cup contribution minus its anchor edge. In any case for the argument below we only need h_i^full=h_i^X+1 and the group mass equality; we do not need to assume where the extra unit appears in the final four counts.

Assume p unselectable insertion leaves G unchanged. All old singleton paths remain valid, so h'_i<=t_i+1=h_i^full, and monotonicity gives exact unchanged old h_i. The augmented stock still has the same old M graph (p isolated), hence old S outgoing M edges and T incoming M edges as before. We will use them to identify mandatory word heads.

## 2. Synchronized actual two-view scans on the augmented stock

Every compatible pair has opposite sign A/B slopes, every M pair (i in S, j in T with i<j original) has positive slopes in both views, and in A its horizontal order is j before i, in B i before j. Formula m_B=−m_A/(v−u m_A) and the orientation/same-relative-horizontal-sign comparison from the preceding compatible G2 equality saturation proof apply with all M edges, not just one discordant point. Compatible positive A comparisons are below pole v/u at either incident endpoint, M above; compatible B positives below 1/u, M above. Shared-endpoint event orders for compatible edges synchronize by projective orientation reversal. Thus the following two scans compute exact four sign-specific cup ranks, independent of whether M pairs interact:

* Phase1: descending all positive B edges, update Y at B-source by max(Y,Y_target+1), and for compatible pairs simultaneously update X at A-target by max(X,X_source+1) (ascending negative A dependency order). Record unit X changes as H and unit Y as V.
* Phase2: descending all positive A edges, update X at A-source by max(X,X_target+1), and compatible pairs also Y at B-target by max(Y,Y_source+1) (ascending negative B dependency order). Record H/V similarly.

As before final words have lengths A^-+B^+ and A^++B^-, sum h'. Every compatible pair separates by incomparable timed grid positions in one phase, with X_i<X_j and Y_i>Y_j when written in original x order i<j.

Every old S point has at least one outgoing M and no incoming, and every T has at least one incoming M and no outgoing. In phase1, all M events at both endpoints occur before their compatible positive events by the pole inequality. Each M edge updates Y_S from Y_T+1, and Y_T has no M increments and is still zero at any of these events. Thus each old S point's first word begins V (its mandatory first Y increment). In phase2 each M edge updates X_T from X_S+1, with X_S still zero before compatible events, so every old T point's second word begins H. Inserting p isolated adds no M event and cannot disturb these strict local order facts.

In S remove the first V of each actual phase1 word; in T remove the first H of each actual phase2 word. Within each group incomparable-event prefix separation is preserved (all words share the removed first letter in that coordinate, leave the other coordinate unchanged). The total areas in each group after removal are sum 2^(-(h'_i-1))=sum 2^-t_i=1. Thus the modified S and T rectangle families separately tile the full unit square. Equivalently, at common virtual word lengths K_1,K_2 (sufficient for all actual words including p), **every** virtual pair starting V in the first coordinate has exactly one S label with both actual phase prefixes; every pair starting H in the second coordinate has exactly one T label with both actual phase prefixes. These two virtual sheets overlap in the (V,H) corner but do not need to separate between groups; within each they are full.

Since p is compatible with every old point, its actual rectangle cannot meet any old rectangle in either sheet (event separation). If p's first word were empty or began V, pick a virtual extension beginning V and any extension of its phase2 word; the S sheet would provide an old label sharing both prefixes, impossible. Similarly p's second word cannot be empty or start H by the T sheet. Hence p begins **H in phase1 and V in phase2**.

## 3. Four corners with two distinct sheet endpoints

Choose any virtual extension of p's two words, written (H w_1,V w_2). Define four old labels via the separate full sheets:

    s = S-label(V w_1,V w_2),
    l_S = S-label(V w_1,H w_2),
    t = T-label(H w_1,H w_2),
    l_T = T-label(V w_1,H w_2).

Crucially l_S and l_T share the same pair of virtual words (V w_1,H w_2) in their **actual full** augmented phase words. They are distinct old group labels and cannot be a compatible pair, since a compatible pair separates in one phase. Thus their pair is M, so l_S<l_T in original x order and in A-horizontal order l_T<l_S. Its A slope is positive strictly above the pole v_{l_S}/u_{l_S}.

Use the usual natural first-bit pairing chains in a single varying coordinate, fixing the other coordinate. If all projected distinct labels along a chain are mutually compatible and share the other virtual word, their pair event must be in the varying phase. The differing prefix indices of consecutive swaps/flips form strictly increasing intervals for the cup/X incoming-direction construction, and strictly decreasing for the cap/Y outgoing-direction construction; common vertices outside the difference interval imply actual event indices inside it. Thus the same full-rank proof for variable-depth words in the earlier compatible saturation packet applies. The only extra care here is which sheet supplies each intermediate label. For a canonical cup virtual chain from Vw to Hw, every internal word starts H; for a canonical cap chain every internal word starts V. These follow immediately by moving the initial extra V through H positions or the final extra H leftward through V positions respectively. Endpoints may use p instead of a sheet label; any relevant step still connects a real pair of compatible labels in the fixed slice. Empty legs occur only when two virtual words share one actual label with empty varying word, in which case both ranks on that leg are zero.

Apply as follows:
* Phase1 **cap** chain from virtual (Vw_1,Vw_2) (=s in S) to (Hw_1,Vw_2) (=p with its actual prefixes). Every intermediate first symbol V, so use its S-sheet label. Thus it stays in S plus p, all mutually compatible, and gives a B outgoing positive cup chain s→p of full length B^+_s (phase1 descending B, decreasing event times along original order means increasing B slopes).
* Phase2 **cup** chain from virtual (Hw_1,Vw_2) (=p) to (Hw_1,Hw_2) (=t in T). Every intermediate second symbol H, so use T-sheet label. Thus it stays in T plus p and gives A outgoing positive cup t→p of full length A^+_t (reverse original chain, since phase2 descending A).
* Within S sheet fix first Vw_1 and vary second Vw_2→Hw_2. The phase2 cap chain gives B incoming negative cup l_S→s of length B^-_s (reverse original chain).
* Within T sheet fix second Hw_2 and vary first Vw_1→Hw_1. The phase1 cup chain gives A incoming negative cup l_T→t of length A^-_t.

These paths are in the respective view-horizontal orders. Original increasing x order from their natural pairing gives s≤l_S, l_T≤t, and s<p<t (the first two pairs with p distinct). All intermediate labels lie inside their own original pair interval by the dominance argument.

## 4. A convex witness raising the paid pair score

The B lower cup l_S→s→p has length beta_s=B^-_s+B^+_s. All its vertices lie in S plus p, a compatible stock, so it becomes A upper cap on the same horizontal order. The A lower cup l_T→t→p has length alpha_t=A^-_t+A^+_t. Prepend the real M edge l_T→l_S in A to the first (upper) chain. Its positive slope exceeds the pole v/u at l_S, whereas any compatible positive A edge from l_S has slope below that pole, and any negative edge is smaller as well. The original upper chain contains the nonempty leg s→p, thus a first slope exists. Prepending this M edge makes a strict upper cap of length beta_s+1. Its starting A endpoint is l_T, the same as the lower cup. The other shared endpoint is p. The two strict hull chains lie on opposite chord sides and have disjoint interior vertices; their union is convex in A and hence in original physical coordinates.

All vertices' original x lie between s and t. The upper chain before prepending is in [s,p] (since s≤l_S<p and the two legs have original intervals [s,l_S] and [s,p]); the prepended l_T has l_S<l_T≤t. The lower chain l_T→t→p uses intervals [l_T,t] and [p,t], all above s. Both paid endpoints s,t are included, with s<t. Thus the union is a genuine original convex subset with x-extreme endpoints s,t and cardinality alpha_t+beta_s+1. In the augmented stock,

    H'_st >= alpha_t+beta_s+1.

All old h_i unchanged, and their prices t_i=h_i-1. The pinned paid pair (s,t) therefore has score

    1+(h_s-t_s)+(h_t-t_t)+(H'_st-1-beta_s-alpha_t)
    >=1+1+1+0=3.

This contradicts the assumed G^-=2. Since insertion raises any old written pinned path by at most one, G^-=3 exactly. This completes the isolated-insertion theorem.

## Scope and replay

The proof does not assume the two source/sink groups have complete M comparability; only each old vertex's true one-sided incidence, no height-three middle chain, and equality in B's mass bound are needed. It permits any isolated p location, with no cost restriction on p. A new p introducing height-three M comparisons is not covered by this theorem, and the old equality stock could itself have isolated vertices, also outside scope.

The exact independent replay generates actual height-two nonisolated old equality stocks with group masses one and prices t_i=h_i^group, filters old G=2, inserts isolated GP above-chord points, then whenever all old singleton ranks h remain unchanged explicitly constructs the two mandatory-head sheets, the four virtual paths and the prepended real M edge, verifying actual convexity, extreme endpoints and paid-pair score. Finite controls are not used as a proof of the theorem.
