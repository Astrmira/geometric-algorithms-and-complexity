# Long-rank central-middle, outer isolated low: right-pocket quarter bound

This is a one-sided theorem for the actual adjacent two-pocket stock, not the entire half-mass bound.

Assume a,p,q,r,b in x order, nonempty left and right high pockets, all points above ab (reflect if needed), H_ab=4, H_pq,H_qr<=3 and H_pr<=4, t_p=t_q=t_r=1, high fees>=2, and pinned budget G_ab<=2. Assume q is global M-middle and p globally isolated. Then the prior forced-outer theorem gives p R all later, q M r, some left high s M q. Suppose H_ar=4 (the other H_ar=3 branch is treated by independent rank deletion). We prove right high mass <=1/4.

Here R/L/M are the two-pole comparisons. In an above-chord chart write alpha_i=m_ai and rho_i=m_ib for left and right ray slopes. R is exactly m_ij<alpha_i and m_ij<rho_i (equivalently decreasing alpha and increasing rho); L is increasing alpha and decreasing rho; M is decreasing alpha and decreasing rho. All edges within a common M chain have cup turns because a cap turn between M neighbors would give a,i,j,k,b a four-edge cap; a one-sided H_ab=4 forbids it. The same holds in any H=4 above-chord chart.

## 1. Triangle and local chart

The already established global q-middle role lemma says no pure source right of q, and q's edge to every later interior vertex is either L or M. A right high t with q L t cannot have t M r: t would be a middle, necessarily M-comparable with q since both word heads V,H, or a pure source, both impossible. Nor t L r by transitivity of L. If q M t, then t M r would extend the M cup from s,q,t to r and yield p,s,q,t,r a five-vertex cup. The same contradiction if t L r: the turn q,t,r is cup since m_qt<alpha_t<m_tr. (The initial p,s,q turn is cup since p R s and s M q.) So all right high t have t R r globally. Consequently q,t,r is cap, since the first edge q,t is globally B-positive and the second edge t,r globally B-negative, giving m_qt>rho_t>m_tr.

The anchored p,s,q,r cup has three edges. H_pr<=4 therefore forces every interior point between p,r strictly below pr. The right high t lies strictly in triangle pqr, above qr and below pr; in particular m_pq<m_pt<m_pr since p,q,r is a cup. All parent interior points after p are below pb by p's global R relations. In the local p,b chart reflect to above the chord before defining M/R/L; local B-positive edges are precisely globally B-negative edges (the same right pole b, opposite half-plane), and A-positive iff the original ray slopes from p increase. Therefore q R t and t M r locally, and q R r locally. All left highs i lie strictly below pq since p,s,q is a cup and H_pq<=3. Thus m_pi<m_pq<m_pt makes every left-to-right edge locally A-positive, as are all left-to-q and left-to-r edges. The local anchored p,t,r,b cup in original geometry has three edges because t R r globally and t is below pr. Therefore H_pb>=4, and p's fee-one singleton bound gives H_pb<=4.

## 2. Right-right compatibility and turns

For q<t<u<r, H_qr<=3 and both inner points above qr imply exactly one of q,t,u and t,u,r is a cup: they cannot both be cap (an anchored cap with three edges) nor both cup (all above qr). If local edge t,u is B-positive, original m_tu<rho_t whereas q,t globally B-positive gives m_qt>rho_t, so q,t,u is a cap and t,u,r a cup. It cannot be local M, because t M u M r would force a cup in the reflected local H_pb=4 chart, i.e. a cap t,u,r in original geometry. Hence it is local L. If t,u is local R, its original B-positive sign gives m_tu>rho_u>m_ur, so t,u,r is cap and q,t,u cup. Thus all right highs form a compatible set in the actual p,b chart, with true L-turn to r and R-turn from q as indicated.

## 3. Literal heads

In the local p,b chart, q and r both have total word length 2: H_pq=3,H_qb=3, H_pr=4,H_rb=2. They have no incoming L edges (all earlier vertices locally A-positive with them), hence r W1 is empty; q likewise has no outgoing B-positive edges. Therefore q W1 is empty. The edge s,q locally is R because s M q globally. The original s,q,r is cup by global consecutive M edges. In local A order (reversed original x order on these positive edges; the reflection reverses orientation once and reversing the triple reverses it again), the descending positive slope scan processes s,q before q,r. In phase2 q acquires an H before the V from its R edge to r, so q W2=HV. The q,r edge then puts at least two H into W2_r, which must be HH.

For any right high t, the local t,r M edge gives Y_t>=1 in phase1. All possible incoming L events to t are from right highs u (left-to-right and q-to-t are A-positive), and such u,t events occur after t,r because u,t,r is a true original cup (the local B chart preserves original orientation and has original x order along these positive edges). Thus t W1 starts V.

In phase2, s,q is processed before q,t: s,q,t is cup, whether q,t is globally L (then m_sq<alpha_q<m_qt) or M (the global M-chain cup theorem). Hence q,t sets X_t>=2. Every possible outgoing R event t,u to a later right high is processed only after q,t, since q,t,u is a true original cup; t,r is M (no phase2 Y update). Therefore t W2 starts HH. Any prior events only increase X, not Y.

## 4. Quarter bound

The local p,b pinned budget is <=2: prepend a,p to any local path, its extra edge contributes 1 while p costs 1. Every high i has t_i>=h_i-1 in this chart by its singleton path bound, with h_i=H_pi+H_ib-4=|W1_i|+|W2_i|. The right highs are mutually compatible, so their two-word dyadic rectangles are disjoint, and all lie in the cylinder with first coordinate prefix V and second coordinate prefix HH, of area 1/8. Product Kraft gives

sum(right) 2^(-t_i) <= 2 sum(right) 2^(-h_i) <= 1/4.

This is sharp in true integer data. It does not prove the left quarter; presently left can exceed 1/4 on this precise long-rank branch (while the combined mass remains <=1/2 in all controls). Further cross-pocket compensation is needed.

The independent exact verifier includes 60 explicit true integer stocks, 238 right word-head tests, 530 actual right pair/turn tests, maximum quarter exactly. No claim about all high-to-high compatibility is made.
