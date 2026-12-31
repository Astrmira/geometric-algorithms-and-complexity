# Full reciprocal angular-metric consistency without angles or radicals

The quartic axis rank invariant can be completed by a rational scale invariant and a directed orientation test. This result concerns only direction triples measured in one physical frame, not the independent issue of realizing a point stock or ellipse crossings.

For a single nonaxis chord, use positive absolute motions a,b in radians, with a+b<π/2. Put P=tan a,Q=tan b. The exact inverse theorem shows this pair determines one unique r>1 and local angle β∈(0,π/2). Its scale is characterized by the **rational identity**
 
    r+1/r = (P²+Q²+2P²Q²)/(P Q(1−P Q)).

Indeed putting A=r+t², B=1+r t², H=(r−1)²t² for t=tanβ>0, the actual formulas P=(r−1)t/A,Q=(r−1)t/B reduce the right side to (A²+B²+2H)/(AB−H). Direct expansion gives the numerator (r²+1)(1+t²)², denominator r(1+t²)². Conversely every valid P,Q is realized by its unique inverse, so the identity determines r uniquely since r+1/r is strictly increasing on r>1. No square roots need be evaluated.

For any finite nonzero vector triples d,l,h in the same unrotated frame, orient l,h so d·l,d·h>0. If either dot product is zero, no reciprocal finite metric can give that triple (the motion would be exactly π/2). Define signed rational p=(d×l)/(d·l), q=(d×h)/(d·h). These encode the unique motions in (−π/2,π/2). If exactly one equals zero, reject; if both are zero, mark the zero-motion chord for the separate axis check. Otherwise require p q<0 and P Q<1 where P=|p|,Q=|q|. These are exactly the single-chord inverse triangle conditions.

Let C=(C1,C2) be the degree-four row from the previous rank invariant (computed with the positively oriented l,h):

  C1=2(x² l_y h_y−y² l_x h_x),
  C2=2xy(l_xh_x+l_yh_y)−(x²+y²)(l_xh_y+l_yh_x).

Define the directed row E=sign(q) C. For a true reciprocal transform with r>1 in its own aligned frame, E=(0,negative). To see this, put A_s=sin(u+v), B_s=2sin u sin v<0, β the **signed** local midpoint direction. The reciprocal equation gives A_s sin 2β+B_s cos 2β=0. The rotated row's second component is a positive multiple of −A_s cos 2β+B_s sin 2β=B_s/sin 2β. Here sign(sin 2β)=sign(v)=sign(q). Thus E points strictly downward. Under rotation back into a common frame, the directed row is a positive multiple of (sin 2α,−cos 2α). (Notice why merely undirected rank1 is not sufficient: it forgets which of the two orthogonal axes carries the low metric.) Independent sign rescaling of d,l,h does not affect this directed row except by positive factors after the positive-dot orientation.

We obtain the following **complete algebraic criterion** for existence of a common reciprocal angular metric with r>1.

1. Every nonaxis chord satisfies the local triangle conditions above, every other chord has both zero motions.
2. All nonzero directed rows E are positive scalar multiples of a single one, checked by zero determinant and positive dot products.
3. All nonzero chords have the same rational scale invariant (P²+Q²+2P²Q²)/(P Q(1−PQ)).
4. Every zero-motion d=(x,y) satisfies E_ref·(x²−y²,2xy)=0.

If at least one nonzero row exists, its direction specifies α modulo π uniquely, and the common rational scale invariant specifies r>1 uniquely. Individual inverse feasibility then gives that same α and r for every chord; the fourth condition is exactly that a zero-motion chord lie on one of its two axes. This proves sufficiency, as well as necessity. If all motions are zero, existence is equivalent to the midpoint directions lying on one orthogonal pair (choose one d, check each other d is parallel or perpendicular); any r>1 then works.

For rational direction data, the ENTIRE consistency check consists of rational products, signs, determinants and ratios. More generally it is a finite polynomial sign system after clearing positive denominators. No atan/sin, eigenvector calculation, radicals or optimization enters the decision. It does not solve the eight-point contrast by itself: the input direction triples must still come from one actual physical stock and the claimed ellipse owners must independently hold. But it gives a precise algebraic replacement for the previously separate angular transformation relaxations, and distinguishes the scale, axis orientation, axis-zero and direction-local failure modes.

The independent rational replay checks actual shared metrics under arbitrary sign choices; explicitly exhibits rank1 but unequal scales, undirected rank1 but reversed axis, equal scale but wrong axis, and a bad zero-motion direction. A separate arbitrary-vector control checks the scale invariant for local positive rational motion tangents and the declared exact failure categories.
