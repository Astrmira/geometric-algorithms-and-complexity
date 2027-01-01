# Many-offset moderate-center extension: arbitrary deleted PT substock, superpolynomial transverse norms

## Result

Let P_l be the full ordinary 3D layered PT stock of main49 or337, with N=(l+3)2^l/4, D=K8^l, B=4096 D², horizontal and angular coordinates as in341. Let S be ANY subset, M=|S|, and r>=N^a, r<=M for fixed a>0. Consider all ordinary balls with center (a0,b), transverse norm lambda=||b||<=B^L, where L is a positive integer with L=O(log l). Radii and horizontal center entirely unrestricted, open or closed. Set

    J=ceil(L/2)+1,   K_L=C_0 (L+2)2^L,  R=M/r,

where C_0 absolute sufficiently large. Then for all large l, with fixed a and fixed logarithmic upper multiplier on L,

 tau_r(S) <= O_a( 2^J K_L R [1+ln ln(4+K_L R)] ).

In particular, if L<=(2/3−eta)log_2 l for fixed eta>0, and r lies in a fixed polynomial window [N^a,N^b], b<1, this is o(R ln R) provided M/r grows polynomially in N (e.g. any constant retained fraction, or M>=N^(b+eta') for some eta'>0). More generally it is a quantitative upper for arbitrary label pruning even with no guards whatsoever. For fixed L the price is O_{a,L}(R[1+lnln(4+R)]). The norm allowance can be superpolynomial in B, up to B^{Omega(log log N)}. This still does not assert unrestricted lambda or arbitrary original free C1/C3 stock. The l→∞ sublog ratio statement deliberately distinguishes R polynomial from R bounded or small.

This extends344's L=1 center norm and uses its robust finite-proxy transfer at polynomial thresholds. We derive true ball signs, not arbitrary set-system simulation.

## 1. Fine prefix and finite row-exception budget

Recall x_row=a_u+theta_i m_i', theta_i=sigma B^(i-l), h_i>=1/D, 0.7<=m'<=1, and exact inside power (scaled by theta_i²)

    F=Delta/theta_i²+B_w−(m'_i−x)^2−theta_i²/4,
    x=(a0−a_u)/theta_i, B_w=b·v_w, Delta=s_ball²−lambda².

Let Mscore=max(1,lambda)<=B^L. For Delta>0 set W=sqrt(Delta), fine prefix theta_i<=W/(64Mscore), as344. Uniform both signs |B_w|<=Mscore give one true synthetic (i,x_row,w) box covering fine rows inside nominal horizontal interval after trimming, at most two actual boundary rows, all other fine labels excluded. For Delta<=0 no nominal fine prefix. Account top row separately.

If Delta>0, first nonfine layer i0 and next L layers (if lower than top) are transitions. For any hit on one of them, |a0−a_u|<=66 B^L theta_i. In general an interval of this width (radius 66 B^L theta_i) can meet aligned starts in at most two (i+L+1)-blocks when i+L+1<=l: their starts are separated by >15 B^(L+1)theta_i, within-block variation <=16 B^(L+1)theta_i/(B−1), much smaller than this separation; the interval length 132 B^L theta_i is also far smaller. Explicitly if three different blocks had starts in the hit interval, the first/last separation >=30 B^(L+1)theta_i less two tail spreads, exceeding 132 B^L theta_i. For i+L+1>l total row count <=2^L. Each block at i+L+1 has at most 2^L eligible rows of level i, so the transition has O(2^L) genuine hit rows per layer. After these L+1 transitions, at all later lower layers,
    0<=Delta/theta_i² <=4096 B^(2L)/B^(2L+2)
                        =4096/B² <=h_i²/4096.
For Delta<=0 all lower layers are late from the start.

Any late hit (either angular sign) satisfies
    |a0−a_u|<=2 B^(L/2) theta_i.
Since J=ceil(L/2)+1, the same aligned-block count at height i+J bounds possible hit rows by O(2^J) per late layer (if i+J>l, total count <=2^J). Let j be the first original late hit level, choose nearest full leaf a_s to a0, and treat first L+2 late levels j,...,j+L+1 as literal row traces. If no first, no late hit. Also treat all last J−1 levels i>l−J as literal row traces (total O(2^J), because geometric decrease in row counts). Everything thus far uses at most O((L+2)2^L) actual row traces plus the fine box. These are original-stock counts and cannot increase after arbitrary deletion.

## 2. Exact balanced-digit offsets and uniformly bounded angular cap error

For remaining later levels i>=i_min=j+L+2 and i<=l−J, use |a0−a_s|<=2 B^(L/2)theta_j. Every candidate hit start a_u is within 3 B^(L/2)theta_i of a_s. It must lie in same aligned (i+J)-block as s, since otherwise the address gap >15 B^J theta_i. Conversely we may include all eligible starts of that actual block for analyzing their powers, whether or not they hit.

Using the exact base-B digit addresses, define a signed digit type delta=(delta_0,...,delta_(J-1)) where
  delta_q = bit_(i+q)(s)−bit_(i+q)(u) ∈ {−1,0,1}, delta_0∈{0,1}
because row u is eligible and aligned. Define
     T_delta=16 sum_(q=0)^(J-1) delta_q B^q.
Then on this original row
     x=T_delta+e,   |e|<=2 B^(L/2)/B^(L+2)+16/(B−1)<=h_i²/200.
The tail is only from lower digits of s (u aligned) and nearest leaf error, as in343; constants independent of L>=1. If Delta<0, first hit gives |Delta|/theta_j²<=lambda<=B^L; later |Delta|/theta_i²<=B^L/B^(2L+4)<=h_i²/4096. Positive already suppressed.

Let c_delta=(1−T_delta)^2. Exact algebra gives
    F=B_w−c_delta+E,
    E=Delta/theta_i²+[1−m_i'^2−theta_i²/4]
          +2T_delta(m'_i−1)+2(m'_i−T_delta)e−e².
For i<l, |m'_i−1|<=h_i²/3 (norm correction of341 and theta_i<=sigma/B). Therefore
    |E|<=2(1+|T_delta|) h_i².                                      (1)
(All terms bounded directly: 0.52h² norm, <=(2/3)|T|h² displacement, <=.01(1+|T|)h² e, tiny others.) This bound is uniform even as T_delta enormous. Because T_delta is an integer multiple of16, c_delta>=c_*(1+|T_delta|)^2 for an absolute c_*>0 (e.g. 1/2: for positive T>=16, (T−1)/(T+1)>=15/17; nonpositive exact). Here i>=i_min>=3, so E relative to c_delta is arbitrarily small with uniform constants; in particular E<c_delta/2. Hence no negative-score label can hit in these subsequent rows, and genuine hit set differs from the fixed type cap
    I_delta={w:B_w>c_delta}
only at labels with |B_w−c_delta|<=2(1+|T_delta|)h_i². At such difference, lambda>=c_delta/2>=1/4, and divide by lambda to bound cosine difference O(h_i²/(1+|T_delta|))<=O(h_i²). By inverse-cos Hölder and level-i direction separation, at most absolute O(1) labels per original row differ, including all ties/open-closed cases. This uniform conclusion does not require any lower bound on remaining labels; arbitrary S only reduces differences.

## 3. Fixed artificial block encoding for EVERY type, still just 3 dimensions

There are at most 2*3^(J−1) signed digit types. For EACH fixed type delta define a proxy stock of original identity labels from rows (i,u), 1<=i<=l−J whose J-bit chunk (bits i...i+J−1) can be altered by delta to remain all binary bits. The remaining higher bits unchanged; set all lower than i to zero. This gives integer leaf block start
    L_delta(u,i)=u+sum_(q=0)^(J-1) delta_q 2^(i+q),
    R_delta=L_delta+2^i.
Validity of bits ensures this is exactly an aligned block of width 2^i within [0,2^l) and shares the (i+J)-block with u (even if some delta negative). For each fixed row, precisely 2^J possible type patterns are valid (each chunk digit may stay unchanged or switch the bit); hence across all type proxy stocks, total label multiplicity is at most 2^J times original stock size. Row-level eligibility already ensures delta_0 not negative. Map every valid label to fixed artificial triple (L_delta,R_delta,w).

For a given actual query's nearest leaf s and i_min from §1, let [L*,R*) be the dyadic block of width 2^i_min containing s (no tail if i_min>l−J). Condition on a row to have type delta relative to s, have same (i+J)-block, and lie at level i>=i_min is EXACTLY
      L_delta<=L*,     R_delta>=R*,
by binary chunk identity and dyadic nesting (as344). Thus the entire late cap proxy for this type is the box in these two artificial coordinates and interval(s) I_delta of angular w. I_delta is at most two intervals in full angular order, so at most two axis-aligned 3D box traces. It contains at most one candidate original row per level for a fixed delta: the required chunk of u determined by s−delta, upper bits from s and lower aligned zero. Consequently each such box has only O(l) total false-positive labels relative to actual ball, by (1) and angular separation. Conversely all actual later hits are in some cap proxy or at most O(l) missed labels per type. This is exact fixed-coordinate trace encoding, not a claim that query stem is a physical spatial box. Selected identities are mapped back to real survivor labels.

## 4. Strong-net price with growing number of types

On S, any actual r-heavy query decomposes into the fine true region, O((L+2)2^L) literal row traces and <=4*3^(J−1) cap boxes, plus O(3^J l) missed original labels. With L=O(log l), r>=N^a, this additive error is o(r). Therefore some one literal proxy or cap box has >=r/K_L labels for absolute C_0 sufficiently large, where K_L=C_0 (L+2)2^L (because 3^J=O((sqrt3)^L)<=O(2^L)). Its false positives are 0 or O(l).

Use344 robust transfer with threshold z=r/K_L instead of r. This is valid for the family of actual r-heavy queries and their chosen proxies: every such proxy has >=z labels. Since M>=r>=N^a and K_L=poly(l), z>=M^(a/2) for all large l. Error O(l)<=M^(a/8). Trace-pair count polynomial in M even with the poly(l) many types (each fixed box family at most polynomial traces, and number types=poly(l)=M^o(1)). Thus O_a(1) independent Bernoulli thinned stocks suffice, each size <=2pM, with threshold >=p z/2, such that every true/proxy pair has an error-free heavy sampled proxy in at least one of them.

On any thinned stock Y, purchase for EACH type proxy stock Y_delta its 3D axis-box net at threshold ceil(p z/2) (if smaller skip); each label identity valid in <=2^J types. Counts sum to <=2^J |Y|. Hence total type net price
    O( 2^J |Y|/(p z) [1+lnln(4+|Y|/(p z))] )
       <= O(2^J K_L R [1+lnln(4+K_L R)]).
Also purchase literal row and fine box nets at same threshold on Y, smaller cost. Their union over the constant independent samples gives asserted actual strong net. All are actual S labels. Label ties in artificial triples handled as341; no weak nets.

For L<=(2/3−eta)log_2 l, product 2^J K_L=O((L+2) 2^(3L/2))=O(log l * l^(1−3eta/2)). If R grows as a fixed polynomial in N, ln R=Theta(l), and lnln(4+K_LR)=O(ln l), giving o(R ln R). The argument does not say such normalized bound at R close to one (though quantitative bound holds there), nor for general original stocks. For fixed L, all arbitrary survivor ratios covered by the claimed sublog-style bound.

Dependencies: exact coordinates and marker facts from341, robust transfer 344, standard strong 3D box nets of Aronov–Ezra–Sharir (DOI 10.1137/090762968). New step is balanced digit type encoding with error scale controlled relative to square offset, not treating actual huge offsets as fixed small numbers. Controls check multiple real large-L ball powers, actual nonzero signed digit offsets, cap proxy equality and arbitrary survivor restrictions.
