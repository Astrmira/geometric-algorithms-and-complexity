# Three- and four-point periodic motifs for thin rotating ellipses: explicit stronger stocks and exact triangular three-motif minimum

Use the fixed-area all-rotation weak piercing problem and maximal empty-strip functional G(P) from c4_two_motif_thin_rotating_ellipse_exact. For a period lattice of area A with m distinct motif residues, the thin-aspect coefficient is c(P)=m G(P)²/(4A). The global fixed-m infimum δ_m(K)/K tends to inf c(P) as K→∞, by the earlier physical strip-compactness theorem.

We construct genuine three- and four-point periodic motifs with
       c(P_3)=sqrt3/2−3/4 ≈0.1160254,
       c(P_4)=3/32=0.09375.
Both improve the global fixed-two-motif exact coefficient1/6. In addition c(P_3) is the exact minimum **within the triangular period-lattice class**, and P_4 reaches the best possible strip value among period lattices of its own reduced height 3/2 (or higher normalized height), by the average-gap lower. We do NOT assert either as the global unrestricted-period m=3 or m=4 minimum.

There are also explicit finite actual ellipse covers, not just strip limits:
  * P_3 at minor semiaxis b=1/5 meets every actual open translated/rotated ellipse with K≥2400, with normalized density δ=(2sqrt3/25)K.
  * P_4 at minor semiaxis b=17/80 meets every such ellipse with K≥1900, with δ=(289/2400)K.
Scale both the stock and ellipses uniformly for any specified common physical area πs. These coefficients are already below the exact fixed-two-motif lower K/6. They give rigorous quantitative savings from permitting a few more motif sites; arbitrary large-m honeycomb and variable-aspect families remain separate.

## 1. Three-motif triangular period: exact core obstruction

Fix the triangular period lattice with v=(1,0), w=(1/2,sqrt3/2), hence A=h=sqrt3/2. Write the three motif coordinate lists x_i,y_i,z_i=x_i+y_i mod1. Let G denote the genuine maximal empty-strip width and T=G/h. The primitive directions v,w,w−v all have unit length, so each of these three lists has maximum cyclic gap≤T. If T≥1/2 the cost already exceeds the value to be established. Otherwise all three residue lists are distinct, because having at most two residues forces a gap≥1/2.

Order the three labels by the clockwise x cycle, and let X_i be its three positive consecutive gaps. The y order around these same three labels is either the same clockwise order or its reverse. If reverse, write its increments along the original cycle as −Y_i where each positive Y_i≤T<1/2. Each raw z increment X_i−Y_i lies in (−1/2,1/2), with total zero. Since the z list is distinct with all simple gaps<1/2, its cyclic order along these three labels is one of two directions. If clockwise, each raw increment must be strictly positive (a negative raw gives a modulo-one gap>1/2), contradicting total zero. If reversed all raw increments must be strictly negative, again impossible. Thus the y cycle agrees with the x order.

In that case both X_i,Y_i are positive≤T, and the directed z increments along the shared order are X_i+Y_i in (0,1), summing to two. Hence z has the reversed three-label cyclic order, and its positive reversed gaps are Z_i=1−X_i−Y_i≤T. For each i,
                       X_i+Y_i+Z_i=1.
In particular |X_i−Y_i|≤3T−1. The three directed raw increments of the residue x−y are exactly these differences, summing to zero. Real lifts of the three residues can therefore be taken in an interval of length≤max_i |X_i−Y_i|≤3T−1 (every pairwise difference of three lifted consecutive values is one increment or the negative of the remaining increment). Their largest cyclic gap is at least 1−(3T−1)=2−3T.

The primitive period direction v+w has length sqrt3 and normal residues of sign ±(x−y). Its actual strip gap is thus at least h(2−3T)/sqrt3. By definition of G this proves
                       T ≥ (2−3T)/sqrt3,
                       T ≥ 2/(3+sqrt3).
It follows that G≥(sqrt3−1)/2 and c(P_3)=3G²/(4h)≥sqrt3/2−3/4 within the triangular period class. This proof is unaffected by ties, which would already violate the considered T<1/2 regime.

## 2. Actual three-point extremizer for that class

Use the triangular period above, and put r=1/sqrt3. In integer lattice coordinates the three motif points are
                  (0,0), (1−r,2r−1), (r,r).
For the three unit-length primitive directions, the residue gaps of x, y, and x+y are permutations of (1−r,1−r,2r−1), hence maximum1−r. For the three next-shell primitive directions of length sqrt3, the three relevant lists x−y,2x+y,x+2y each have largest gap sqrt3−1: their residue multisets have only two distinct values (0,2−sqrt3) or (0,sqrt3−1). Direct projection division by the respective vector lengths therefore gives the same actual physical strip gap (sqrt3−1)/2 for all six unoriented short directions.

All longer primitive directions cannot beat this. The Eisenstein norm p²+pq+q² is the squared vector length; norms 2 and 5 are excluded modulo3, and norm4 forces both coordinates even, so those directions are not primitive. The next possible squared length beyond3 is at least7. Indeed the threshold h/G=(3+sqrt3)/2 has square strictly between5 and6, less than7, so any direction of larger length has full row spacing already below G. Dense projection directions also cannot contribute. This proves the exact physical maximal empty strip G=(sqrt3−1)/2. The motif is not a subgroup of the period torus; for example twice (r,r) is not any of the three residues. Its cost equals the triangular-period lower just proved.

## 3. A rational four-motif with G=3/8

Take the rectangular period v=(1,0), w=(0,3/2), so A=3/2. In its integer basis use motif
        (0,0), (7/10,3/4), (3/8,1/2), (7/10,1/4).
These are genuine four distinct residues and not a subgroup (doubling the fourth residue gives (2/5,1/2), which is not the third). Let v_ij=i v+j w be primitive. Its length is sqrt(i²+9j²/4), and its normal projected residues are i y−j x mod1.

The target strip width G=3/8 means that only directions of length< A/G=4 need checking. The unoriented possibilities are exactly v, (i,1) for i=−3,...,3, and (±1,2). For v the y gaps are all1/4, so the actual strip gap is 3/8. For all nine other directions the exact rational residue gaps satisfy
                   16 gap² ≤ i²+9j²/4.
This follows by sorting the four listed residues and directly comparing their consecutive and wrap gaps; the independent replay supplies the complete exact list. Thus their physical gaps (A/length)*gap do not exceed3/8. All other primitive directions have row spacing≤3/8 and the other normal directions are dense, so G=3/8 exactly. Its thin coefficient is 4*(3/8)²/(4*(3/2))=3/32.

For any reduced period lattice with shortest vector normalized to1 and height h≥3/2, its largest gap in the shortest direction is at least h/4 by the average of four residue gaps. Thus c(P)≥h/16≥3/32 for such motifs. The exhibited period is sharp in this subclass. This is not a lower for periods of smaller height.

## 4. Effective finite-ellipse upgrade for both actual motifs

For completeness extend the earlier constructive Dirichlet argument with explicit, possibly conservative constants. Let the period basis vectors have lengths≤B_max, sum of lengths≤B_sum, and shortest vector length1; let G be its true maximal empty-strip width. For any desired unit tangent u and integer Q≥2, express u in period basis coordinates. Approximate the ratio of the smaller component to the larger by p/q using Dirichlet, with 1≤q≤Q, |p|≤q and discrepancy≤1/Q. The resulting primitive period vector v′ has length l≤B_sum Q, and perpendicular discrepancy |det(u,v′)|≤ B_max/Q. Therefore the corresponding unit normal has difference ≤sqrt2 B_max/(Ql) from the desired normal (sign chosen consistently). Choose a true nearby projected motif row in that direction: its normal distance from any center c is at most G/2, and along the row choose an actual site p with tangential distance≤l/2. Consequently
   ||p−c|| ≤ sqrt(l²/4+G²/4)
            ≤ l sqrt(1/4+G²/4),
   desired normal error ≤ G/2 + sqrt2 B_max sqrt(1/4+G²/4)/Q,
   ||p−c|| ≤ sqrt(B_sum² Q²/4 + G²/4).
As before a bound r<b on the desired normal error and D on displacement suffices whenever K>D/sqrt(b²−r²), guaranteeing strict actual ellipse power <1 for semiaxes Kb,b. No rational-angle assumption is made for the input demand.

For P_3 choose Q=120 and b=1/5. Here B_max=1, B_sum=2, G=(sqrt3−1)/2<2/5. Hence sqrt(1/4+G²/4)<3/5 and sqrt2·(3/5)<1. Furthermore G/2<11/60 (since sqrt3<26/15), so the desired normal error is less than r=11/60+1/120=23/120<1/5. Displacement is less than D=(11/10)Q=132. Since b²−r²=47/14400 and 2400²*47>132²*14400, all K≥2400 suffice. Normalized density is m K b²/A=(2sqrt3/25)K.

For P_4 choose Q=104 and b=17/80. Here B_max=3/2, B_sum=5/2, G=3/8, sqrt(1/4+G²/4)<3/5 and in fact sqrt2*(3/2)*sqrt(1/4+G²/4)<13/10 by squaring. Thus normal error <r=3/16+(13/10)/104=1/5<b. The displacement is less than D=(13/10)Q. Since b²−r²=33/6400 and 1900²*33>D²*6400, all K≥1900 suffice. Density is m K b²/A=(289/2400)K. Both are true finite families and may be uniformly scaled to any desired area.

## 5. Controls and limitations

The replay verifies all actual Q(sqrt3) projected gaps of the triangular P_3 and rational projected gaps of rectangular P_4, with finite length bounds for all omitted primitive vectors and checks their non-subgroup nature. It then implements the real Dirichlet selection, primitive basis extension, nearest motif row and along-row witness for actual ellipse centers, testing literal original powers at the finite K bounds exactly in the appropriate field. The replay verifies 736 actual primitive direction inequalities, 32 short signed directions, 3020 strict original ellipse powers at finite K (302 rational orientations), and 55 qualifying physical three-point grid controls from 10,153 torus triples for the secondary-gap lemma. The universal full-angle conclusions are certified by Section 4, not inferred from these finite tests. The full arbitrary-stock minimum remains open, and even the period-shape global m=3,4 minima are not asserted here.
