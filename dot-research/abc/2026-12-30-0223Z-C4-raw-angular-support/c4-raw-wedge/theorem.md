# Reciprocal raw-angle displacement wedge (two exact children)

The source C4 angular proof uses unaligned geometric-mean coordinates with reciprocal diagonal slope scaling b and 1/b, b>=1. Write the principal-frame rightward direction slope m, and the signed raw angle displacements (divided by pi) D_+,D_- under those maps. The exact tangent differences are

    tan(pi D_+) = (b-1)m/(1+b m²)
    tan(-pi D_-) = (b-1)m/(b+m²).

The raw displacements lie in (-1/2,1/2) and are opposite in sign, except that both vanish at either fixed principal direction or b=1. The ratio of the two nonzero tangent magnitudes is (b+m²)/(1+b m²), lying in [1/b,b]. For positive x,y, if x>=y then 1<=atan(x)/atan(y)<=x/y, because atan is increasing and atan(x)/x is decreasing. Thus

    1/b <= |D_+|/|D_-| <= b

for nonzero opposite displacements. In the original geometric checker R is a rational upper bound on the true b. Consequently for every individual direction, actual geometry lies in one of the following two closed cones:

    (D_+ + R D_- <= 0 AND -D_- - R D_+ <= 0)
       OR
    (D_+ + R D_- >= 0 AND -D_- - R D_+ >= 0).

Each child contains two homogeneous linear rows; both zeros included. The sign opposition is implicit: when R>1, x<=Ry and y<=Rx implies x,y>=0, by contradiction if either were negative. The raw D values are already affine in the existing angular variables and the two alignment shifts, D_+=theta_+-theta_0+1-s_+, D_-=theta_--theta_0+1-s_-. Thus the branch introduces no variables and no numerical trig. The constant R is independently checked by the original source bound.

Independent exact replay verifies rational arctangent intervals of the two wedge inequalities on 120 reciprocal rational diagonal metrics, with deliberately huge/small slopes, exact principal and identity controls, including tangent ratios arbitrarily near the sharp endpoint limits. A nonreciprocal pair of genuine diagonal maps (factors 2 and 3) sends m=1/2 in the same positive raw displacement direction; this distinguishes the extra reciprocal information from generic pairwise projective geometry.

Exploratory G=11 pilot: the new wedge excludes all 12 sampled base positive-margin class-3 LP solutions and 53 of 54 positive-margin solutions from 160 tightened old G=10 leaf regions. Median strongest minimum violation of the two cones among the latter is about 0.0857. These are numerical branch-selection data only; no new global contrast bound.

