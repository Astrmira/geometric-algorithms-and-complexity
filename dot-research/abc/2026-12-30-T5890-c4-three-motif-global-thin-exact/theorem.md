# Exact global three-motif thin limit for rotating ellipses

For a periodic planar stock P with exactly three distinct motif residues modulo a period lattice of area A, let G(P) be its true maximal empty-strip width. With c(P)=3 G(P)²/(4A), define c₃=min_P c(P). The earlier thin-axis theorem establishes that δ₃(K)/K→c₃ for the normalized density δ₃(K) of actual periodic all-translate/all-rotation ellipse covers of fixed area and aspect K. Its triangular-period subclass was previously solved; arbitrary reduced-period shapes were not.

**Theorem.** The global constant is
                      c₃ = sqrt3/2 − 3/4.
Every minimizing period lattice is triangular up to similarity, and its three primary gap vectors necessarily form a Latin arrangement: each row and each column of the 3×3 gap matrix consists of (t,t,1−2t), where t=1−1/sqrt3. Conversely these gap arrangements give minimizing physical motifs. Thus no other period shape can improve the previous genuine triangular construction. The asymptotic coefficient is for exactly three motif residues; this neither solves arbitrary motif number nor asserts δ₃(K)=K c₃ at finite K.

## 1. Reduction and uniform estimates

Write c*=sqrt3/2−3/4, H=12c*=6sqrt3−9, h₀=sqrt3/2. Normalize a shortest period vector to v=(1,0), and use a Gauss-reduced basis w=(u,h) with 0≤u≤1/2, h≥h₀, u²+h²≥1 after similarities and reflection. Put
 B=|w|=sqrt(u²+h²), C=|w−v|=sqrt((1−u)²+h²), D=|w+v|=sqrt((1+u)²+h²).
Then B≥1 and C≥B. Define t=G/h. In the shortest direction, the three fractional normal residues have some cyclic gap≥1/3, so t≥1/3 and c(P)=3h t²/4≥h/12.

It suffices to consider c(P)≤c*. This forces h≤H and
                t≤t₀(h):=sqrt(4c*/(3h)).
We have H²<2 since H²=189−108sqrt3 and 187²<3·108². Moreover
  B² t₀²=(H/9)(h+u²/h) ≤(H/9)(H+1/(4H))=(H²+1/4)/9<1/4.
The inequality uses that h+1/(4h) increases for h≥h₀>1/2. Thus B t₀<1/2, and also t₀<1/2. This crucially guarantees strict cyclic ordering of the x and y residue lists even when the third list x+y does not satisfy such a small gap condition.

For later scalar comparisons, a function of log h of the form
          sqrt(h²+a²)/sqrt h = sqrt(exp(s)+a² exp(−s)), s=log h,
is convex for every fixed a≥0: with S=exp(s)+a² exp(−s), direct differentiation gives second derivative (2S²−S'²)/(4S^(3/2))>0. The function h^(−1/2) is also strictly convex in log h. Consequently sums of these terms, multiplied by sqrt(4c*/3), have their maximum over [h₀,H] at the endpoints. No numerical minimization over possible lattice shapes is needed.

## 2. The two cyclic order possibilities

Use integer lattice coordinates of the three motif residues, so the projection along primitive period (i,j) has fractional residues iy−jx modulo one. Its physical strip width is h times its largest cyclic gap divided by |iv+jw|. In particular the x,y,x+y,x−y lists have largest gaps at most B t,t,C t,D t respectively.

The x and y lists both have three distinct residues because their gap bounds are strictly below 1/2. Label them around the positive x cycle and denote its positive consecutive gaps by X₁,X₂,X₃; their sum is one. Let Y₁,Y₂,Y₃ be the positive y gaps along the same three-label traversal, if that traversal is positive for y, or along its reverse, if negative. They also sum to one. In either case X_i≤B t and Y_i≤t.

A simple elementary fact used in both cases is that three directed increments d₁,d₂,d₃ with sum zero give three real lifts of the corresponding torus residues whose diameter is max_i |d_i|: each pairwise difference is one increment or the negative of the remaining increment. If that diameter is below one, the largest cyclic gap of the actual residues is at least 1−max_i|d_i|. In the present application |X_i−Y_i|<1/2. Coincident residues in a difference list cause no problem.

### Opposite x and y orientation is impossible at the candidate density

If the y cycle is opposite, the raw x+y increments are X_i−Y_i, summing to zero. As the separate gap sums are one,
    X_i−Y_i ≤ (B+2)t−1,
    Y_i−X_i ≤ (1+2B)t−1.
Since B≥1, the absolute value is at most (1+2B)t−1. The elementary lift fact therefore yields a largest x+y gap at least 2−t(1+2B), forcing
                         t(C+1+2B)≥2.             (2)

But C≤sqrt(1+h²), B≤sqrt(1/4+h²). By Section 1, t₀(h) times the sum of these upper expressions and 1 (with multiplicity two for B) is convex in log h. At h₀ we have t₀=1−1/sqrt3<3/7, sqrt(1+h₀²)=sqrt7/2<4/3, and sqrt(1/4+h₀²)=1, giving a strict bound (3/7)(4/3+1+2)=13/7<2. At H we have t₀=1/3, sqrt(1+H²)<sqrt3<7/4, sqrt(1/4+H²)<3/2, giving (7/4+1+3)/3=23/12<2. Thus (2) cannot hold anywhere in this range.

### Same x and y orientation forces the triangular shape

Now the directed raw x+y increments are X_i+Y_i∈(0,1) (each summand strictly less than 1/2); they sum to two. This means x+y has three distinct residues and the opposite cyclic ordering. Its reversed positive gaps are
                          Z_i=1−X_i−Y_i,
so Z_i≤C t. We have not assumed Z_i<1/2.

Using Y_i≥1−2t and X_i=1−Y_i−Z_i≥1−(1+C)t,
    X_i−Y_i ≤(B+2)t−1≤(C+2)t−1,
    Y_i−X_i ≤(C+2)t−1.
The x−y residue increments sum to zero, so their largest cyclic gap is at least 2−(C+2)t. Its associated direction is w+v and has length D, hence
                              t(D+C+2)≥2.          (3)

For fixed h, the sum D+C is increasing in u≥0: the derivative is (1+u)/sqrt((1+u)²+h²)−(1−u)/sqrt((1−u)²+h²), positive for u>0 because x/sqrt(x²+h²) is strictly increasing. It is thus maximized at u=1/2. Consequently
   t(D+C+2) ≤ t₀(h)[sqrt(h²+9/4)+sqrt(h²+1/4)+2].
By Section 1 the right side is convex in log h. At the lower endpoint h=h₀, it equals (1−1/sqrt3)(sqrt3+1+2)=2 exactly. At the upper endpoint H, since H²<2, the two radicals are strictly below 9/4 and 3/2 respectively, so the right side is strictly less than (9/4+3/2+2)/3=23/12<2.

Thus for h>h₀ the upper bound is strictly below two. Condition (3) forces h=h₀, u=1/2 (strict monotonicity or reduced length B≥1), and t=t₀(h₀). This proves the global lower and the triangular period rigidity.

## 3. Actual equality motif and all minimizing gap matrices

At the triangular period, B=C=1, while the three next primitive directions v+w, v−2w, 2v−w have length sqrt3. We showed X_i+Y_i+Z_i=1 and every entry lies in [1−2t,t], with each row sum one. For each of the three pairs of rows X,Y; X,Z; Y,Z, the difference list describes the corresponding secondary residues x−y, 2x+y, x+2y. For example the raw x+z increment along the primary x order is X_i+(−Z_i) modulo one; analogous for y+z. The elementary lift fact bounds the secondary gap below by 1−max_i|row differences|. Since each secondary gap is at most sqrt3 t and 1−sqrt3 t=3t−1 at the value t=1−1/sqrt3, every pair of rows must achieve their maximal difference 3t−1. Thus in some column for each row pair, one of the entries is t and the other exactly 1−2t; the third is t by the column sum.

There must be at least two different rows that contain the value 1−2t, because the three unordered row pairs cannot all have an incident low entry in just one row. These low entries occur in distinct columns. Any row containing that low entry has its other two entries equal t, since the row sum is one and each entry≤t. Any column containing that low also has its remaining entries equal t. The two obtained low rows and columns force the third low in the remaining row and column, and all other entries high. This establishes the necessary Latin arrangement, including all equality ties.

To exhibit and verify actual equality, take the triangular period v=(1,0), w=(1/2,sqrt3/2), r=1/sqrt3 and motif lattice coordinates
                      (0,0), (1−r,2r−1), (r,r).
Its primary gaps are precisely the Latin arrangement. The six next-shell signed directions attain secondary gap sqrt3−1. More generally for any Latin arrangement, integrate the X and Y gaps starting at (0,0) along their same cyclic order. This produces three distinct real torus sites, and Z_i=1−X_i−Y_i is automatically the reversed x+y order. For each pair of rows the differences are a permutation of (3t−1,0,−(3t−1)). Their difference residues have just two different values separated by 3t−1<1/2; the largest cyclic gap is exactly 2−3t=sqrt3 t. Hence all six unoriented primary and secondary short directions have physical gap h₀ t=(sqrt3−1)/2.

The remaining primitive directions cannot have a larger gap: the Eisenstein norm i²+ij+j² has no primitive values 2,4,5, by congruences modulo 3 and 2, and the next possible length squared is at least seven. At that length even the full row spacing h₀/sqrt7 is below h₀ t, since 1/t²=(3+sqrt3)²/4<7. Dense projection directions have zero empty strip width. These are actual literal motifs and their maximal strip widths are exact, not a finite-direction surrogate. Therefore c₃=3h₀ t²/4=c*, with the claimed equality description.

At finite aspect the ordinary strip obstruction is strict for every actual periodic cover (and the fixed-m compactness argument gives the infimum asymptotic). The existing effective Dirichlet argument supplies actual finite-angle ellipse covers tending to this coefficient. This result is not a claim about arbitrary-stock or growing-m optimum.

## 4. Independent exact geometry controls

The companion replay uses rational shape banks to verify the two scalar comparison inequalities with certified radical intervals, separately checks the exact quadratic-field endpoint and all six Latin gap matrices by building the actual three-site torus stocks and testing every possible short primitive direction, and constructs true rational three-site motifs in both cyclic order cases for nontriangular reduced periods. It directly verifies their projected gaps, the elementary diameter relation, and the physical strip score inequality against c*. The analytic proof, rather than the finite banks, certifies all possible period shapes.
