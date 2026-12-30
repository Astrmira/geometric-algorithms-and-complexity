# Exact three-period-coset strip density and full-rotation thin-ellipse limit

In units minor semiaxis b=1, among all stocks which are unions of at most three distinct cosets of a full-rank planar period lattice, the minimum density meeting every closed infinite strip of halfwidth one is exactly

    σ_3 = 3/(12+8√3) = (2√3−3)/4 ≈ 0.116025403784.

The equality stock has a genuinely equilateral triangular **period lattice** (not necessarily a Bravais point stock): sides ℓ=2+2√3, covolume D*=12+8√3, with three actual phases in lattice coordinates

    0,       p=(a,a),       q=(r,2a),
    r=1/√3, a=1−r.                                  (1)

The equality geometry is unique up to isometries and common translations (equivalently the cyclic phase-gap matrices classified in §5). The previous fixed-N theorem gives the exact real full-rotation thin limit and positive quadratic correction, more explicitly here

    σ_3/[1−1/(1296κ²)] ≤ ρ_3(κ,1)
       ≤ σ_3 [1+((12+8√3)²+2)/κ²].                 (2)

Thus lim_(κ→∞) ρ_3(κ,1)=σ_3 and relative premium is Θ(κ⁻²). In arbitrary units multiply all densities by b⁻². Open and closed infima agree by contraction. The result is global for all period lattices and all three-coset phases, not just equilateral lattices or a numerical shape search. It does not address unrestricted numbers of cosets.

## 1. Actual geometric row constraints and a convenient high-density reduction

Let P be a three-distinct-coset stock and D its period covolume. Use an actual Euclidean Gauss basis e,f, 0≤e·f≤|e|²/2, |e|≤|f|. Thus e,f form a nonobtuse triangle with sorted side lengths

    X=|e|≤Y=|f|≤Z=|f−e|,    L=|f+e|≥Z.

Every primitive period v has projected row period D/|v|; its three actual phases t_i=det(v,p_i)/D mod1 give maximum circular phase gap g_v≥1/3. Closed strip cover requires Dg_v≤2|v| (and this suffices for all directions by the actual bounded-witness lemma of the fixed-N strip-limit theorem). Taking v=e yields X≥D/6. Since Gauss angle≥60°, D≥√3 X²/2 and Y≤2D/(√3 X)≤4√3.

We will show D≤D*=12+8√3; stocks with D≤25 already satisfy it. Hence assume D>25. Then

    X/D ≤ sqrt(2/(√3 D)) < 11/50,
    Y/D ≤ 4√3/D < 7/25.

The first strict bound follows from √3>17/10, giving 2/(25√3)<4/85<(11/50)²; the second uses √3<7/4. Define the geometric row-gap caps

    A=2X/D,    B=2Y/D,    C=2Z/D.

They satisfy A≤B≤C and crucially A+B<1. In particular A<1/2. These caps apply to the true circular phase triples for directions e,−f,e−f respectively (signs do not change circular maximum gap).

## 2. Three phase triples: exact same-order and reverse-order comparison

Write each coset in lattice coordinates (α,β). Choose scalar circular projections a_i=β_i (direction e) and b_i=α_i (direction −f). Their sum is direction e−f, their difference direction e+f. Translate one stock phase to zero. Because maximum gap of a_i is ≤A<1/2, all three a_i are distinct. List the three labels in its forward circular order. Denote its successive forward gaps by a_j≥0, j=1,2,3, summing to one, each ≤A. Every such gap is also ≥1−2A. For the b projection either take the same order if its forward gaps b_j sum one, or the reverse order (so in the a order its backward gaps b_j sum one). In either case 0≤b_j≤B and b_j≥1−2B. Ties in b are allowed: if two labels coincide the zero gap admits both compatible orders, and all three coincident is excluded by B<1. Thus one of the two cases always applies.

**Same circular order.** Since A+B<1, the three successive forward increments a_j+b_j for the sum phase are strictly between zero and one (a_j>0), and sum two. Consequently the phase −(a+b), for direction f−e, has the same listed circular order with forward gaps

    c_j=1−a_j−b_j>0,    ∑ c_j=1,

and each c_j≤C. This follows directly from the actual phase differences; no independent assignment of three gap rows is assumed. Now for the difference projection a−b (direction e+f) the successive signed real increments are a_j−b_j, summing zero. Lift the three projected values to reals by starting at any representative of the first label, adding the first two increments, and closing by the third. The span of these three real values equals max_j |a_j−b_j|, since each pair's signed difference is one of the increments or its negative. All phases therefore lie on an arc of length at most this span (if the span exceeds one the resulting gap lower bound is trivial). The inequalities

    a_j−b_j = 2a_j+c_j−1 ≤ 2A+C−1,
    b_j−a_j ≤ B−(1−2A) ≤ 2A+C−1

show that g_(e+f)≥2−2A−C. The actual necessary row constraint for e+f is g_(e+f)≤2L/D; this primitive vector yields

    D ≤ 2X+Z+L.                                      (3)

**Reverse circular order.** In the listed a order the b backward gaps are b_j. Now the sum projection a+b (direction e−f) has successive signed real increments a_j−b_j, summing zero. Their absolute values are at most max(A+2B−1,B+2A−1)=A+2B−1. By the same three-lift span identity its actual largest phase gap satisfies g_(e−f)≥2−A−2B. Thus the primitive actual row bound yields

    D ≤ X+2Y+Z.                                      (4)

The argument includes tied projected phases of the sum/difference: their real lifts may coincide modulo one; a real span bound still gives the required missing-circle-arc lower bound. These are universal necessary geometric inequalities under D>25, not phase-order numerical experiments.

## 3. Optimize actual Gauss triangles: the common-order branch

After a rotation and dividing lengths by X, write e/X=(1,0), f/X=(c,h), with 0≤c≤1/2 and h≥sqrt(1−c²)≥√3/2, D=X²h. The shortest-row condition yields Xh≤6. Inequality (3) gives

    Xh ≤ 2 + sqrt((1−c)²+h²) + sqrt((1+c)²+h²).

For fixed h>0 the right side is an even strictly convex function of c and thus maximized on [0,1/2] at c=1/2. Set

    P(h)=sqrt(h²+1/4),     Q(h)=sqrt(h²+9/4),
    F(h)=2+P(h)+Q(h).

Then

    D ≤ min{6,F(h)}²/h.                              (5)

This expression is strictly decreasing for h≥√3/2. Indeed F increases and its unique crossover F=6 is h_c=3√5/4, where P=7/4,Q=9/4. For h≤h_c the sign of derivative of F²/h is the sign of

    2h F'(h)−F(h)
      = (h²−1/4)/P(h) + (h²−9/4)/Q(h) − 2.

Each summand of form (h²-u)/sqrt(h²+u) is increasing for h>0, u>0 by derivative h(h²+3u)/(h²+u)^(3/2)>0. At h_c the displayed sum equals 2(45/16)(4/7+4/9)−6=−2/7<0. Thus derivative is strictly negative up to the crossover; after it min{6,F}²/h=36/h strictly decreases. At h=√3/2, F=3+√3 and (5) gives precisely

    D≤(3+√3)²/(√3/2)=12+8√3.

Equality forces c=1/2, h=√3/2 and X=2+2√3. This is an actual equilateral period basis, not a presumed symmetric minimizer.

## 4. Reverse-order branch gives no larger density area

Inequality (4) instead gives Xh≤G(c,h), where

    G(c,h)=1+2sqrt(c²+h²)+sqrt((1−c)²+h²).

This is convex in c, so G(c,h)≤max(G(0,h),G(1/2,h)), with

    G(0,h)=1+2h+sqrt(h²+1),
    G(1/2,h)=1+3P(h).

For h≤7/5, both are strictly smaller than F(h) of §3. For the first difference

    F(h)−G(0,h)=1+P(h)+Q(h)−2h−sqrt(h²+1)

has strictly negative derivative (the first two derivative terms are each <1 while the subtracted terms include 2). At h=7/5 its sign is that of √221+√421−2√74−18, which is positive by the rational bounds √221>1486/100, √421>2051/100, √74<861/100 (square each bound), giving lower 15/100. For the second difference F−G(1/2,h)=1+Q−2P the derivative h/Q−2h/P is negative; at h=7/5 one has Q>2,P<3/2, so it is positive. This proves the stated strict comparisons on the entire interval. Therefore D≤min{6,G}²/h≤min{6,F}²/h≤D*. Equality cannot occur in this branch: at the only possible equality h=√3/2 of (5), F<6 and G<F. For h>7/5, use Xh≤6 to obtain D≤36/h<180/7<D* (last strict since √3>12/7). This proves the full geometric lower density of 3/D*. Stocks of one or two distinct cosets have larger density by the previously proved sharp σ_1=√3/8 and σ_2=1/6 (the coarser one-coset row bound alone suffices for the first). No other periods or phase regions are omitted.

## 5. Construct and classify true equality

Take actual e=(ℓ,0), f=(ℓ/2,√3 ℓ/2), ℓ=2+2√3, and the phases (1). The three first-shell primitive directions e,f,e−f have circular gap triples consisting of {a,a,1−2a}, thus maximum a. The second shell e+f,2e−f,e−2f has projected phase sets consisting of two coincident values and another at circular difference 2−√3 (or its negative), so maximum gap √3−1. Their actual row periods are respectively 3+√3 and 1+√3; multiplication by those gaps gives exactly 2 in each case. Every other primitive period v=m e+l f has squared length ℓ²(m²+ml+l²)≥7ℓ². To see the omitted values explicitly: norm values 1 and 3 give precisely the six signed directions of each shell; value 4 consists only of nonprimitive doubled first-shell vectors; integers 2,5,6 are impossible (for 2 and 5 use mod3, for 6 use the identity 4(m²+ml+l²)=(2m+l)²+3l² and reduce mod3 then divide by 3, or enumerate |l|≤2, |m|≤2). Thus every remaining primitive row period ≤(3+√3)/√7<2 (square and use 12+6√3<28). Its gaps are automatically ≤2. The all-primitive row criterion and bounded-witness lemma thus verify actual all-real infinite strip cover. Its actual density is 3/D*.

For rigidity suppose D=D*. We already proved the equality period shape. The first phase projections in the same-order branch have all row caps equal to a=4/(√3ℓ)=1−1/√3, so their gap rows a_j,b_j,c_j each sum one, with each entry between m=1−2a and a; each column sums one. The second-shell projection directions are the differences between the three projections (a,b,−a−b), all with cap √3a=2−3a. For each pair the actual successive signed increments are differences between the corresponding two gap rows (same-order). The exact span argument gives a lower bound of 1 minus the maximum absolute difference, which in turn is ≥1−(a−m)=2−3a. Since the second cap equals this, for each of the three row pairs some difference reaches absolute value a−m, requiring one entry to equal m and the other a. Thus at least two of the three rows contain a minimum m. Any row containing m has both remaining entries exactly a (sum one). Those two rows' minima lie in different columns, because two m in one column would yield column sum ≤2m+a<1 (a>1/3). The third row is forced to have m in the remaining column and a in the two others. Consequently every equality gap matrix has exactly one m each row and column, all other entries a. Conversely these patterns give the first and second shell actual gap conditions as in (1); the higher-shell argument is independent of phases. Changing the starting label cyclically (translation by a stock point) and reversing the cyclic order by central inversion permute the three gap columns by all of S_3. This takes any such gap matrix to the pattern of (1), reconstructing the scalar phases and hence the actual cosets. This proves the stated isometric equality characterization at the infinite-strip optimum. It does not assert any exact optimizer for finite κ.

The fixed-N strip-limit theorem supplies (2): its reverse coefficient uses n≤3 and hence 144N²=1296; its bounded-witness upper uses actual covolume D* to give uniform real strip-witness norm squared ≤D*²+2. After contraction by [1+(D*²+2)/κ²]^(-1/2) the same genuine period/coset stock covers all closed finite ellipses, with density displayed in (2). Slight extra contraction provides open cover. All these are ordinary Euclidean geometry and literal point stocks.

## 6. Exact independent controls

The replay uses exact rational arithmetic and exact ordered arithmetic in Q(√3). It checks the actual first and second shell row residues of the equality lattice, every primitive direction in a larger integer stock, the exact Eisenstein norm conditions and automatic farther rows, actual phase triples including coinciding projections across many rational stocks and both cyclic-order branches, actual rational Gauss geometry bounds with certified square-root enclosures, and genuine bounded real row witnesses and finite ellipse powers for the equality lattice. No numerical search is used as a proof certificate; the analytic inequalities above close the full shape domain.
