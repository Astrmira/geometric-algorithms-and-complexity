# Supplement: explicit planar sharpness and collinear missing-triple stocks

This is an addendum to abc-c5-sharp-triple-unlockers-proof.md, whose dimension-uniform theorem and proof already cover d=2 and arbitrary distinct stocks, including collinear T. It adds independently checked 2D integer GP examples for every p, and a sharp p=0 construction that itself keeps T collinear in any d≥2.

## 1. Planar exact controls

The four actual integer stocks in input.json have the target triple T={0,1,2} missing and respectively p=0,1,2,3 constituent true pairs. Their exact outsider single-deletion unlocker maxima are 1,2,2,1, as the theorem predicts for d=2. For p=3 the lone blocker is label 3. For p=0 it is also label 3; labels 4,5,6 are outer edge blockers. For p=1 and p=2 both labels 3,4 unlock. Every stock has nonzero area on every three labels and no four cocircular.

The planar audit independently catalogs all exact pair, triple and quadruple disk traces by every three-site circle contact and a signed lifted-difference determinant. It repeats on every single-deletion substock, and independently uses four-site affine-circuit coefficients (alternating oriented planar triple areas) with sided second-moment sign. It checks every full trace mask, each deletion trace mask, each unlocker by exact four-trace equivalence, and the p-dependent bound for every missing triple. Exact totals: 243 oriented circle-contact triples including deletions, 644 signed lifted power evaluations, 46 four-circuits, 152 complete pair/triple/quad trace comparisons, and 184 single-deletion triple comparisons. All passed.

## 2. Collinear sharp p=0 construction in d≥2

Let T={a,b,c}={−Le_d,0,+Le_d}; L>0. In the orthogonal (d−2)-space W, use a centered regular simplex of d−1 sites of norm ε, then translate it by h e_{d−1}, h>0, to give U. If d=2 simply use U={h e_1} (ε=0). Add two further outside labels
\[
 w_\pm=-h e_{d-1}\pm(L/2)e_d.
\]
Choose h²+ε²/2<L²/8. Then every adjacent pair ab,bc is missing: the uniform mean of U equals h e_{d−1}; half this mean and half w_+ give the physical mean (L/4)e_d, also the convex mean of b,c with respective weights 3/4,1/4. The outside second moment is h²+ε²/2+L²/8<L²/4, less than the inside second moment L²/4. This is the strict obstruction certificate from the main unlocker proof. Likewise w_− handles ab. The extreme pair ac is also missing (the middle site b is included in every ball containing a,c), and more strongly it has the same disjoint certificate as bc using weights 3/8 on a and 5/8 on c instead. The latter second moment is L², much larger than the outside mean, so the obstruction does not rely on exact collinearity. These certificates also prove T missing.

To unlock T by deleting any translated simplex vertex u_i, choose the center in e_d^perp, first far along +e_{d−1} so that both w_± have power strictly greater than both poles. Fix this component. If d≥3 then move its W component sufficiently far along the centered simplex vertex s_i generating u_i. All other U vertices have strictly negative dot product with s_i, so their squared-distance gap relative to the poles becomes strictly positive, while u_i's gap becomes negative. This W-shift does not affect the gaps at w_± or the collinear T. If d=2 there are no other U vertices and the positive e_{d−1} shift already suffices. Use a radius squared just above the common pole squared distance, with the middle site automatically inside. Thus the exact full trace T∪{u_i} exists, and deletion of u_i unlocks T. There are d−1 such sites, attaining the bound even for collinear p=0 triples.

The minimal certificates for each obstructed pair have exactly d+2 support sites spanning dimension d, strictly positive coefficients and strictly positive norm gap. The witnessing balls have strict margin. Hence small generic perturbations of the construction also retain the same missing pairs and unlockers.

The p=1 and p=2 sharp constructions in the main proof can equally be collinear (the third T site just beyond one pole or at the origin, respectively). p=3 cannot occur for a collinear three-set, since its two extreme sites never form an exact pair in the presence of the middle site.

## 3. Exact collinear controls

The script collinear-audit.js uses L=1000,h=100,ε=100 (ε=0 in d=2). It tests the exact integer mass, physical mean, and norm-gap identities for all three pair obstructions, then the exact signed powers of each witness sphere. In d=2 the one witness center is (4000,0), squared radius 17000001. In d=3 the two centers are (±10000,4000,0), squared radius 117000001. All powers at selected sites are strictly negative, all excluded powers strictly positive. The extreme pair certificates use weights 3/8 and 5/8 as above, so all three are independent of exact collinearity. The outputs list every weight, norm-gap integer and sphere power: in both dimensions all p=0 missing pairs and all d−1 actual unlockers are fully verified without making a general-position assumption. No claim is made that any of these small controls resolves H(16,3).

Replay: node planar-audit.js input.json, and node collinear-audit.js.
