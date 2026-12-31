# Algebraic four-motif improvement and strict local period-shape optimum

For exactly four periodic motif residues, let c(P)=4G(P)²/(4A)=G(P)²/A be the true maximal-empty-strip normalized density coefficient. The earlier rational rectangular-period witness provided c(P)=3/32=0.09375; we now exhibit a substantially smaller actual physical coefficient with a nonrectangular period, and certify a strict local optimum in period shape (with an open family of fourth-site choices). This is **not** a global minimum claim for four motifs.

Let d be the unique root in the rational interval
            (361796931770289/10^15, 361796931770291/10^15)
of
            136253 d⁴−3532 d³−19950 d²−500 d+625=0.          (1)
Define
 B=(1+3d)/2, C=(1+5d)/2, u=(1+B²−C²)/2,
 h=sqrt(B²−u²), t=1/(2+4d), E=sqrt(d(8+17d)).
Take actual period v=(1,0), w=(u,h), and motif lattice coordinates
         O=(0,0), A=(B t,t), J=(t(1+E)/2,1−t), Z=(77/100,17/40).
The actual shape is reduced, with u≈0.0573074944, h≈1.0411193704. The four residues are distinct. The true max strip is G=h t, and
                      c(P)=h t²≈0.0876134247594.
In particular c₄≤c(P)<876135/10^7<3/32. Moreover for every K≥400 this same physical motif, suitably scaled, meets all real open ellipses of given area and aspect K with normalized density rate
                   δ/K = c(P)+900/(h K²) < 3/32.
The local optimality result below concerns a neighborhood of this actual stock and its residue-order cell; the global fixed-four-motif optimum remains open.

## 1. Exact defining geometry

For any reduced period v=(1,0), w=(u,h), write
 B=|w|, C=|w−v|, D=|v+2w|, E=|−v+2w|, F=|2v+w|.
Then
 B²=u²+h², C²=B²+1−2u,
 D²=3+6B²−2C², E²=−1+2B²+2C², F²=6+3B²−2C².
For our algebraic parameters B,C with d=C−B, these specialize to
            D=2+d, E=sqrt(d(8+17d)), 2F=sqrt(25−2d−23d²).
Indeed B=(1+3d)/2 is the positive solution of D+B−C=2; substituting yields the displayed squared identities. Equation (1) is obtained by eliminating the two radicals from
                      E+2F=19d.                         (2)
Conversely, in the indicated rational root interval both radicands are positive and 367d²−6d−25 is positive. Equation (1) is exactly
 (367d²−6d−25)²=4 d(8+17d)(25−2d−23d²);
so taking positive square roots and rearranging gives (2), with no extraneous branch from squaring. Exact polynomial endpoint signs and its positive derivative on this interval certify existence and uniqueness. Therefore
  1+B+C=1/t,
  D+C+3B=2/t,
  8+D+E+2F=5/t.                                         (3)

## 2. Seven actual active gaps, all others strict

For primitive integer direction (i,j), the physical period vector iv+jw has length L(i,j); its fractional normal residues are iy−jx modulo one and its maximal strip gap is h times their largest cyclic gap divided by L(i,j). At our proposed motif the following literal cyclic gaps occur, in the direction and oriented endpoint labels shown:
  (1,0), O→A and J→O: both t;
  (0,1), A→O: B t;
  (−1,1), O→A: 1−B t−t = C t;
  (1,2), O→A: 1+t−2 B t = D t;
  (−1,2), J→O: 2 x_J−t = E t;
  (2,1), A→J: 2−4t−x_J+x_A = F t.
The equalities use (2)–(3) and the defined actual motif coordinates. These are indeed consecutive projected residues in the specified orientation, as certified by strict rational intervals in the replay. The same replay checks every other fractional gap in all possible primitive directions of length≤4 and proves their physical widths strictly below h t. Such a finite check suffices: t>1/4 and any longer period direction has full row spacing h/L<h/4<h t. For our reduced shape h>1.04 and u<0.06, all primitive directions of length at most four have |j|≤3, |i|≤4. Dense normal projections carry no positive strip. Thus G=h t is exact and all seven active gap identities are analytic, not interval equality guesses. The fourth point's coordinates may even vary in the square of radius 10^−5 around Z while every strict control and active gap identity remains valid; that point appears in none of the seven active gaps.

The exact interval check obtains c(P) in a strict narrow rational interval and verifies all shape requirements. As an independently rational control, period shape rounded to u=573075/10^7, h=10411194/10^7 and motif
 (0,0), (4732349/10^7,7099085/10^7), (7716838/10^7,4208660/10^7), (3024771/10^7,2900915/10^7)
has the exact true coefficient 224274022744639085133/2559812509225220000000 <876135/10^7 as well, by literal projected gaps.

## 3. Local geometric obstruction: three independent shape inequalities

Consider any actual nearby motif and period with those same indicated strict residue orders and wraps. They hold on an open neighborhood of our candidate. Let τ=G/h; use notation a=x_A, e=y_A, b=x_J−x_A, k=1−y_J. From the seven particular actual gap positions used above we obtain the inequalities
  e,k≤τ, a≤Bτ,
  1−a−e≤Cτ,
  1+e−2a≤Dτ,
  2(a+b)−k≤Eτ,
  2−2(k+e)−b≤Fτ.
These are real consecutive gaps, not just differences of arbitrary projected labels. Adding and using the first three bounds yields
              τ≥max{1/(1+B+C), 2/(D+C+3B),
                               5/(8+D+E+2F)}.           (4)
Indeed the first combines 1−a−e with a,e; the second sums 1−a−e and 1+e−2a to obtain 2−3a; the third sums the D, E gaps and twice the F gap to obtain 5−5k−3e. At our algebraic candidate all three shape expressions are equal by (3).

Consequently any nearby actual stock has c(P)=h τ² at least the maximum of the three smooth shape functions
 f₁=h/(1+B+C)²,
 f₂=4h/(D+C+3B)²,
 f₃=25h/(8+D+E+2F)².
At the algebraic point these all equal h t². Their actual gradients with respect to the reduced shape coordinates (u,h) are certified in the replay by rational radical intervals; the approximate values for orientation are
         ∇f₁ ≈ ( .03132446, −.00428241),
         ∇f₂ ≈ (−.01112086, −.05563468),
         ∇f₃ ≈ (−.01978144,  .03833474).
All three oriented determinant pairs det(∇f₁,∇f₂), det(∇f₂,∇f₃), det(∇f₃,∇f₁) are strictly negative by the exact bounds. The elementary three-vector identity with opposite-pair determinants as coefficients therefore gives a positive linear combination of the three gradients equal to zero; no two are collinear, so zero is strictly inside their convex hull. The maximum of their three directional derivatives is strictly positive in every nonzero direction, hence bounded below by a positive constant times its norm. A uniform quadratic Taylor remainder gives strict linear local growth of the maximum of these shape bounds for every nearby distinct shape. Therefore the proposed actual period shape is a strict local minimizer of the physical strip coefficient within the neighborhood of the stated residue-order pattern.

At this period shape, matching τ=t in (4) forces equality of each inequality used in the combinations: from the first and third a=B t,e=k=t; then 2(a+b)−k=E t pins x_J=t(1+E)/2. Thus three motif positions O,A,J are pinned in this local order chart; the fourth position has an open admissible neighborhood shown above. This local optima family need not be the global optimum over all possible orders/sites/periods.

## 4. Finite physical ellipses

The sign-directed Dirichlet row theorem proves for any stock with max boundary strip G, period max basis length B_max and sum B_sum, that Q such that B_max/Q<G/2 suffices for an actual row site of desired normal distance≤G/2 and Euclidean displacement≤sqrt((B_sum Q)²+G²/4). For this stock B_max<1.05, B_sum<2.05, G>0.3 and G<0.31 by the certified rational intervals. Choose Q=7; then B_max/Q<0.15<G/2. The displacement bound is <15. Thus taking actual b²=G²/4+225/K² gives strict open ellipse coverage at every real center/orientation, and multiplying by 4/h gives the asserted density rate c(P)+900/(h K²). For K≥400 use h>1.04, c(P)<0.0876135, yielding strictly less than 3/32. This is an effective finite result even though the local shape theorem is about the strip coefficient.

The replay carries out the algebraic proof using exact rational interval arithmetic: root signs/derivative, radical lengths and active identities, all literal projected gap order and strict inequalities (including an entire varying fourth-position square), and all cross-gradient signs. It also verifies the independent rational stock's exact coefficient and the finite-aspect constants. It does not assert that the other residue-order cells are impossible or that a global minimum has been certified.
