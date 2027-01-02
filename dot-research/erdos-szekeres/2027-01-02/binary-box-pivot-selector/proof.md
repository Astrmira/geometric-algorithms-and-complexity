# Binary box pivot selector: repeated cuts and block interiors may be entirely missing

## Theorem and scope

Ordinary physical planar ETV geometry. Let actual general-position stock's U,C be longest first-edge cup/cap lengths (edges). U≤p,C≤q. For a point its outgoing Young ideal has q rows of widths in [0,p]. Strictly nested actual types B⊃D give a true ordered edge with rank cell in B\D. Nondecreasing true U along a path forces every turn a strict cap. These follow directly from the two first-edge recurrences. In the full-column framework, middle X has nonincreasing widths in [0,p-1], X_q=0, W(X)=(p,X_1+1,...,X_(q-1)+1), and A_j(X) is first j rows W(X), remaining X. A double means both X,W(X) are actual. Full columns give the true p-edge cup from W(X) to X.

Take consecutive active rows [a,b]⊆[1,q-1]. Valid low/high middles L,H agree outside [a,b] and L_j<H_j for each inside. Suppose **every binary endpoint mixture is valid**, equivalently H_j≤L_(j-1) at adjacent active rows (also fixed preceding width at a>1, and ordinary boundary constraints, as already implied by L/H validity). Write R(X)=A_(b+1)(X), P(X)=A_(a-1)(X).

Assume actual:
- For every i∈[a,b+1], the threshold middle X^i with high rows j≥i in [a,b], low rows j<i, is an actual double;
- All R labels formed by putting HIGH on one interval [i,j] of [a,b] and LOW elsewhere, including empty (R(L));
- All P labels formed by putting LOW on one interval [j,i-1] and HIGH elsewhere, including empty (P(H)).

These are only quadratic-size exterior-label demands. Stronger sufficient premise: every binary corner exists as an actual double and both its R,P labels are present. In either version all actual A_t labels INSIDE [a,b] may be absent; none used. At a=1, P is the actual inner preimage, and at b=q-1, R the actual outer preimage, so mixed prescribed boundary labels at these two extremes must really be supplied, not deduced from generic full-column occupancy.

**Conclusion:** a true cap of exactly b-a+2 edges from R(X^i) to P(X^i) for some actual threshold double, first rank U≥X^i_(b+1)+1 and last U≤W(X^i)_a. Thus an ordinary block selector independent of every arranged internal row hole, tree topology, cut repetitions, or internal overlap. If this selected double's exterior canonical rows are occupied, extend it to full q-cap and use full columns to obtain forbidden convex (p+q)-gon. Or it can join external ordinary windows with compatible end bounds.

In particular a repeated adjacent-cut path j,j+1,j with all four actual corners of a valid rectangle is closed as an ordinary selector when these exterior labels are supplied. Both contexts of repeated j may be missing, and even both contexts of j+1 may be missing (cycle); the proof uses neither. A complete binary box over m consecutive active coordinates can contain arbitrarily many repeated edges or cycles. This is a block selector, **not** general SDR with overlapping boxes/external missing ports, nor a claim for arbitrary repeated-cut trees or unrestricted ETV/ES.

## Proof: one actual pivot decides the entire cap

Consider the genuine edge R(L)→P(H). It exists in forward x order because types strictly nested. Its ideal difference consists exactly of rows a,...,b+1:
- row a: U from H_a+1 to W(L)_a (fixed preceding width+1, or p if a=1);
- row a<i≤b: U from H_i+1 to L_(i-1)+1;
- row b+1: U from X_(b+1)+1 to L_b+1, where X_(b+1)=L_(b+1)=H_(b+1).
These intervals nonempty by valid binary mixtures. All other rows unchanged. Let actual rank cell have row i, and U value u in its stated interval. Treat H_(b+1)=L_(b+1) and L_0+1=p at upper boundary. Then always
             H_i+1 ≤ u ≤ L_(i-1)+1.
Select X=X^i, the actual high-suffix/low-prefix threshold double.

For j=b,b-1,...,i, change its high suffix to low in descending row order. Use at each step the R label of current shape. Since R uses W on rows through b+1, each such change drops only its row j+1, giving exact true rank interval [L_j+2,H_j+1]. All involved shapes have their high rows forming one interval [i,j], so their R labels actual by hypothesis. Consecutive such drops have nondecreasing U because H_j≤L_(j-1). They reach R(L) after b-i+1 edges, empty segment if i=b+1. Last U≤H_i+1≤u.

Follow actual pivot R(L)→P(H), with the genuine rank u. Then for j=i-1,i-2,...,a lower prefix rows of H in descending order. Use the P label of each shape, whose low rows form one interval [j,i-1]. Shapes actual at required P type. As P uses unchanged middle rows from a onward, each such change drops only row j, giving interval [L_j+1,H_j]. First U≥L_(i-1)+1≥u; consecutive drops nondecreasing because H_j≤L_(j-1). Reach P(X) after i-a edges, empty if i=a. Total length (b-i+1)+1+(i-a)=b-a+2.

Every step genuinely nested; at every seam actual U nondecreasing. Thus all true turns strict cap. Exterior first rank if prefix nonempty ≥L_b+2≥X_(b+1)+1; otherwise pivot row b+1 has prescribed lower bound. Last rank if suffix nonempty ≤H_a≤W(X)_a; otherwise pivot row a has same upper bound. No hidden transition requiring internal canonical labels.

For a whole rectangle with adjacent j,j+1 a minimal explicit variant is useful: take low widths (e,s), high (f,t), e<f,s<t≤e. Pivot R(e,s)→P(f,t). If it uses bottom row j+2, the low-low corner's cap is R(e,s),P(f,t),P(f,s),P(e,s); U ranges ≤s+1, [s+1,t], [e+1,f]. If middle row j+1, select low-high: R(e,t),R(e,s),P(f,t),P(e,t) with U≤t+1, [t+1,e+1], [e+1,f]. If top row j, select high-high: R(f,t),R(f,s),R(e,s),P(f,t) with U≤t+1, [e+2,f+1], [f+1,fixed previous+1]. Thus corners used as selected targets are only three thresholds, not all four. This demonstrates actual repeated adjacent cuts rather than reducing them to numerically isolated values.

## Exact controls

The replay computes every possible pivot cell, not merely one sampled guess, for each synthesized symbolic box and verifies strict nested actual type differences, all pure row rank strips and monotone joins, exact number of edges and exterior bounds. Widths vary from one to large uneven increments; depths up to 20. It additionally constructs genuine full Pascal integer stocks by low/high slope joins, computes all true U,C by determinant recurrences, verifies outgoing rank ideals biject full Young grid, and checks the actual pivot-selected paths by exact determinant signs. For physical controls it extends the cap through the true exterior rows and matches the true p-cup. Exact marked-hole controls use full Pascal banks, not an assertion that deleting marked hole points preserves original ranks.

23,120 symbolic boxes, 200,503 actual possible pivot cells, 2,292,287 edge strip checks; 8158/8234 lower/upper grid-end cases. 52 physical integer stocks, 13,120 physical boxes including 4640 two-coordinate rectangles; max real depth 4. All 13,120 matched full cap/cup; 69,760 cap turns plus 41,440 cup turns verified exactly. Every pivot row 0,...,4 relative to a occurred. The verifier does not use a finite grid as the proof of arbitrary dimensions.

## Natural future boundary

Precise repeated adjacent path j,j+1,j without exact rectangle may have both outer widths unequal. Some such paths already admit ordinary selectors from only their actual boundary labels (supplement); in others the same minimal bank is insufficient for formal rank consistency and one needs new mixed types, alternative windows, or physical geometry constraints. The arbitrary binary box theorem does not fill holes in an incomplete corner family, and a whole incidence sink still requires compatible nonoverlapping unit windows.
