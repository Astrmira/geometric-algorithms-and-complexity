# Exact root–terminal slope duality for short rewards

Scope: a genuine local root module R of the homogeneous all-cross-H product, with fixed original x-order and separated slopes l<h, incoming LM-cap rank alpha, H-in indicator Hin, alpha+Hin<=3, H-only and L-only cup lengths<=1, and outgoing LM cups of length <=2. (The last bound follows for every root module with a later exterior H block from ordinary cup<=3.) The root-side short reward problem is exactly a terminal-type geometric short reward problem under the following invertible affine linear change of coordinates. This is not a claim of a new arbitrary multi-angle realization.

## 1. Exact comparison and slope map

For a point (x,y) of R put x'=h x−y and y'=−x. The determinant of this linear map is −1, so strict general position is preserved. No original comparison has slope h, hence all new x' are distinct. Order by increasing x'. For an original forward (in x) comparison of slope s, its new x' increment is (h−s) times its positive original x increment. Consequently if s<h (old LM), the edge stays forward in the new order; if s>h (old H), the edge must be reversed in the new order.

In either case the new slope is f(s)=−1/(h−s), which is strictly decreasing on each separate domain s<h and s>h (derivative −1/(h−s)^2). Let the new upper threshold be 0 and the new lower threshold l'=f(l)<0. Then the precise new sectors are:
- old L maps to new M', staying forward (new slope in (l',0));
- old M maps to new L', staying forward (new slope <l');
- old H maps to new H', with its edge reversed (new slope >0).
Every comparison is strict, and these are equivalences, not inclusions.

## 2. Exact root rank / terminal rank correspondence

An old forward H-chain is a cap because the H-only cup bound is one. Traversing it backwards and using the decreasing slope map gives a new forward H'-only cap. Conversely every new H'-only chain, reversed, is an old H-chain. In particular the longest old outgoing H-chain length h_R(u) is exactly the new longest INCOMING H'-chain (cap) length q'(u). Also an old H-only cup, reversed and mapped, is a new H'-only cup, and conversely; hence new H' cup length<=1.

An old outgoing LM cup stays forward and its increasing old slopes become decreasing new slopes. Thus it is exactly a new outgoing LM'-only cap. This is a bijection on actual vertex paths, so the old root reward lambda_R(u) is exactly new LM'-cap-out(u), with length <=2. In exactly the same way old outgoing L cups correspond to new outgoing M'-only caps, whose length is at most one by the old L cup bound. Therefore the old indicator ell_R(u) of an outgoing L edge is exactly M'-cap-out(u). This correspondence includes zero-edge paths and all maximizing witnesses, not only one selected witness.

The new ordinary cup length bound follows directly from old alpha+Hin, without requiring an unexplained interpretation of the measured rotated rank. Reverse any new increasing-slope cup. It first uses its positive-slope old-H edges in old forward orientation and increasing old slope order, thus this part is an old H cup of at most one edge. Its remaining negative-slope edges are old LM edges traversed backward in old increasing slope order; reversing that LM part alone makes an old decreasing LM cap ending at the joining vertex v. Thus their combined length is at most Hin(v)+alpha(v)<=3. If either part is empty use its zero length. Every old directional rank invoked here is a genuine original path rank. In fact the original scan H+,L−,M− is precisely this reversed new cup; the direct path argument suffices for the bound.

Every new ordinary cap splits into a positive H' prefix then a negative LM' tail. Each such prefix is an H' chain; conversely maximum H' prefix into u and maximum LM' cap from u can concatenate by strict sectors and new x-order. Thus the new ordinary maximal cap length is
```
max_u(q'(u)+LM'_out(u)) = max_u(h_R(u)+lambda_R(u)) = P_R.
```
Its analogous H'+M' cap maximum is
```
max_u(q'(u)+M'_out(u))=max_u(h_R(u)+ell_R(u))=S_R.
```
In particular the new stock has the exact terminal hypotheses of the cap-two theorem when S_R=P_R=2. We do not impose the old six-rank pattern on the new low sector: old M maps to new L', whose cup bound need not be one. That extra property is NOT needed for the terminal theorem.

## 3. Exact immutable-reward cover equivalence

The old root rank maximizers h_R+ell_R=S_R are the same actual vertices as the new terminal rank maximizers q'+M'_out=S_R. The old root polygon maximizers h_R+lambda_R=P_R likewise match new terminal polygon maximizers q'+LM'_out=P_R. For any deletion E of physical vertices, the same comparison/path bijections hold on the induced substock. Keeping the original h_R/q' labels fixed, the old local rank reward (L-out indicator) drops exactly when its new M' tail reward drops, and the old local polygon LM-cup reward drops exactly when the new LM'-cap reward drops. A root deleted on one side is the same terminal vertex deleted on the other. Thus the full root-side short-witness hypergraphs are isomorphic by this vertex bijection, with the same exact minima r_rank,r_poly,r_both as the respective transformed terminal minima, for any permitted deletion subset transported by the same map. This is reward-only equivalence; no prefix shortening is silently counted.

Apply the preceding terminal-cap-two human theorem to the transformed stock if S_R=P_R=2. It supplies a root-side joint reward cover of size at most six, regardless of the complexity of the other product module. The homogeneous product's integer difference law says one side has zero difference, the other one. Therefore whenever the zero-difference side has common score exactly two, the ENTIRE actual homogeneous product has short geometric reward cover <=6: if zero side is T use the original terminal lemma, if zero side is R use this exact duality. The global product critical-span hypotheses still apply.

A broader target is a terminal reward-cover theorem for every common score S_T=P_T>=2 under ordinary cup<=3, H-only cup<=1 and LMcap<=2. If that were true it would close all actual tight homogeneous products in the earlier scope by the same dichotomy and duality. It remains OPEN here. This packet supplies the exact transformation and closes the score-two case only.

## 4. Independent exact native controls

The replay uses the actual integer-coordinate homogeneous equality and both-difference examples. For rational thresholds represented by positive-denominator vectors l=(l_x,l_y), h=(h_x,h_y), it computes the integer-scaled map x'=h_y x−h_x y,y'=−h_x x and new threshold vector (h_y l_x−h_x l_y,−h_x l_x) for l', together with h'=(1,0). It validates every original and transformed GP determinant, comparison order and directional bound. For every retained vertex it independently computes all three equalities (old outgoing H, old outgoing LM cup, old L-out) against new incoming H', outgoing LM' cap, outgoing M' cap; it independently checks the new ordinary cup<=3, H'-only cup<=1, LM' cap<=2, M' cap<=1, and new cap maximum=P_R. Exact local witness-cover branching on both coordinate systems verifies equality of all three cover minima in the selected controls, not merely cardinality of root lists. The transformed low-sector cup is intentionally not asserted to be one. Random controls are actual canonical integer Pascal-sector prefixes with outgoing LMcup<=2. These remain supplemental controls for the human exact formulas.

Small: nine named module controls and thirty further true root prefixes (335 vertices, 1005 rank equalities, ten extra exact cover comparisons). Default: nine named modules and 146 further valid true root prefixes out of 150 attempted (1570 vertices, 4710 rank equalities, 48 extra exact three-cover comparisons). All checks match. The four skipped controls fail the necessary local outgoing LM-cup<=2 assumption and are excluded without a conclusion.
