# Neutral low-full row anchor crossings force further low debt (partial analytic lemma)

Work in any actual no-four-cap legal weighted stock, arbitrary costs and D. A regular row of low (fee1/2) mass exactly1 which is not low-propagating has one of two types:
- A: exactly two fee-one points, occupying e=λ,λ+1; its last low point is a tight anchor with e=λ+1 and S=λ.
- B: one fee-one and two fee-two points in offsets0,1,2. Nonprop means the second low is not tight, so fee-one must be first (fee-one at offset1 would be tight), second has E=λ+1 (fee2), third E=λ+2. The last low anchor is tight with e=λ+2,S=λ; second low is non-tight. The first low E is either λ or λ+1.
All higher-fee members of either row are strictly after its last low anchor, since all lower offsets are filled.

Let consecutive such rows y and y+1 have anchors p and r. Let q be any high point of row y before r in x order (hence p<q<r). Call this a crossing. All statements below use full actual states, not only a selected stock.

## A→B crossing

Next B low points z0,z1,z2 have e=y+1,y+2,y+3, E_z1=y+2,E_z2=y+3. All lie after p: an earlier higher-row point would have e≥y+1, and the type-two edge into p would force e_p>y+1, contradiction. If q<z1, cup p,q,z1 would force e_z1≥e_p+2=y+3 by type-two first edge p→q. Cap p,q,z1 yields C_{p,z1}≥2 and U_{p,z1}≥2 via z0 (p,z0,z1 cup because z0→z1 same-row type two). Pair legality S_p=y would force E_z1≥y+3. Both contradict. Thus z1<q<z2.

Now p,q,z2 must be cup, since cap plus U_{p,z2}≥3 via z0,z1 forces E_z2≥y+4. The first actual next-row witness after q is z2: any other full-row member after z1 and before z2 would need an e offset strictly between1,2, impossible. Therefore q→z2 is type one and q,z2,w is cup for every later w. The resulting cup p,q,z2,w with first type-two edge forces e_w≥e_p+3=y+4. Any point w of row y+2 with e=y+3 cannot precede z2 (higher λ, equal e violates type-two transfer), so it would have to follow z2 and contradict. Consequently row y+2 has NO e-offset-one point. Its low mass is at most3/4. This conclusion holds if that row exists (and its low mass is meaningful even in true tail).

## B→A crossing; B→B early crossing

For B source p, e_p=y+2,S_p=y. In next A, the first two low points z0,z1 have e=y+1,y+2, and z1 is anchor. In next B, they are same first two e offsets; z1 is non-tight. Assume q<z1 (automatic for A destination, called early crossing for B destination). The equal-e higher-row point z1 cannot precede p. Hence p<q<z1 and p,q,z1 must be cap (cup would e_z1≥y+4). If z0>p then U_{p,z1}≥2 via z0, and cap forces E_z1≥y+3, contradicting E_z1=y+2 in either destination. Thus z0<p. Its type-two edge into p forces cup z0,p,z1 to have e_z1≥e_z0+2=y+3, impossible, so z0,p,z1 is cap. Hence p→z1 is type one and every subsequent p,z1,w is cup.

In row y+2, any point r0,r1 at offsets0,1 has e=y+2,y+3, respectively, so neither can precede z1 (type-two transfer would force e_z1 strictly greater). If both exist, then p,z1,r0,r1 is a cup: first turn from type1 p→z1, second from type2 r0→r1. Thus U_{p,r1}≥3. Also p,q,r1 must be cap, since cup with type-two first edge forces e_r1≥y+4. Pair legality gives E_r1≥S_p+3+2−1=y+4. A fee-one point at offset1 is forbidden; if fee-two it is tight. It follows that the next low mass is at most1 (two fee-one heads impossible), and if it equals1 its offsets0,1,2 are all occupied, second is fee-two tight, so it is low-propagating. The already established low-propagation lemma then forces a future low-deficient row with mass≤3/4 after a sequence of low-propagating mass-one rows, no unmatched top propagator.

## Remaining problem

The B→B late crossing (q between next second low and last low anchor) is not covered. A crossing point that lies after every later anchor in a neutral dense run pays an exponentially increasing fee by actual type-two transfer from those anchors, generalizing the first step of the earlier double-head run argument. To establish full weighted amortization one must handle late B→B crossings and show charges from different high points are assigned to disjoint low deficits with sufficient total capacity. The local forced-deficit claims above do not give that global assignment or the original conjecture.
