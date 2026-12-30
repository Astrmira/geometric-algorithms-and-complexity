# A genuine residual mixed simplex even with alternating two-level tangent parameters

The deliberately nongeneric two-level alternative in proof.md avoids the generic linear hull flip and restores the original-only simplex exclusion. It does not suffice to complete the same auxiliary-edge zonotope mechanism. The following exact construction shows a real triangle-plus-auxiliary-edge simplex in that alternative, EVEN if one removes the unnecessary four-label generators excluded by the two-level contact classification. This is a stronger method-specific obstruction than merely reusing the generic seed. It is a one-line physical result, not a new DHJ high-transversal transfer or a general 5D impossibility.

## 1. A genuinely relevant same-row generator

Take k>=12 even, distinct increasing s_i, alternating u_i=U_L,U_H with Delta=U_H-U_L>0. For simplicity put U_L=0, U_H=Delta, to be sufficiently small. Choose two consecutive labels l_1,l_2 in the low-level group (consecutive within that group), and two consecutive h_1,h_2 in the high-level group, such that

    S_L=s_l1+s_l2 > S_H=s_h1+s_h2.

For example take the last two low labels and the first two high labels. Put kappa=Delta/(S_L-S_H)>0 and choose Delta so small that

    (1-Delta)/(2 kappa) > (s_max-s_min)+1.                (1)

These four labels at one common suffix t form an actual tetrahedral 3-facet of that four-dimensional row. Indeed use, on the two levels, the quadratics

    f_L(s)=kappa (s-s_l1)(s-s_l2),
    f_H(s)=kappa (s-s_h1)(s-s_h2).

Each is nonnegative on its own level, with precisely the indicated consecutive-root zeros. Their quadratic coefficients coincide, and their linear coefficient difference is -kappa(S_L-S_H)=U_L-U_H. Consequently they combine into a score A(s)+(d+s)u for some affine constants, an ordinary row supporting score with exactly those four contact labels. Their planar mean rows have rank three (two distinct s on each of two different u levels). Their nonzero planar-null direction has nonzero st component, hence they are affinely independent on the lifted row. Thus this is an actual tetrahedral ridge, not an unused hypothetical four-label pattern.

For its planar-null moment vector, use a relation with the total coefficient sum within each level zero and the s-weighted totals canceling. In scaled (s,t) coordinates its form is

    w=(0,0,W_ss,W_st,0),
    -W_st/W_ss=Delta/(S_L-S_H)=kappa.

Both displayed moment entries are nonzero. Any supporting score having this vector as an auxiliary segment summand direction obeys a2=kappa a, where a2 is the coefficient of s^2 and a the coefficient of st.

This generator may legitimately be kept when restricting four-label generators to actual possible four-original contact patterns: it consists of two distinct macros on each level at the same suffix. In particular no three-plus-one same-row generator is used.

## 2. An exact three-original contact family

For the two heights U_L,U_H, the rank-one limit upper-target functions F_beta(U) agree at

    beta_* = -(U_L+U_H)/(1-Delta) = -Delta/(1-Delta).

Since 0<Delta<1/2, this lies strictly between -2U_H and -2U_L. The low level strictly chooses the larger adjacent suffix t0+1, and the high level strictly chooses t0, for any fixed t0 with both suffixes interior; choose t0=2. At a=0, let

    Q_0(s,t)=A_0+(t-t0)^2+(beta_*-1)(t-t0),

where A_0 is their common F_beta height. Its evaluation is zero at every high-level label of suffix t0 and every low-level label of suffix t0+1; every other suffix score is strictly positive on the entire line. At the ordinary auxiliary centers in suffix zero its value is the same positive constant for all s; at endpoint center rows t=0,M+1 it is strictly positive.

Choose any two consecutive high-group macro s coordinates c<d (can use the same pair as h_1,h_2), and the minimum low-group abscissa x. Our target triangle consists of (c,U_H,t0),(d,U_H,t0),(x,U_L,t0+1). Their planar mean rows have rank three because the two high means lie on a horizontal line and the third mean has a different vertical coordinate (1+U_L versus U_H).

Construct Q_a=Q_0+aR with t^2 coefficient 1, st coefficient a, s^2 coefficient kappa a, and the remaining constant and linear coefficients uniquely chosen by the three target tangent-evaluation zeros. This is an invertible three-by-three system; Q_a annihilates w identically.

For every small positive a, the evaluations on the high level at suffix t0 form precisely

    kappa a (s-c)(s-d).

Indeed this quadratic has the prescribed two roots and leading coefficient, so is nonnegative on every high label with exactly the two selected zeros. At the low level at suffix t0+1 the evaluation is a quadratic with the same positive leading coefficient. Its linear coefficient relative to the high-group quadratic differs by a(1-Delta). Hence its vertex abscissa is

    (c+d)/2 - (1-Delta)/(2 kappa),

which is strictly less than the least macro abscissa by (1). Because it is zero at x (the least low abscissa), it is strictly positive at all other low labels. At a=0 every nonpreferred suffix was strictly separated by the interior beta_* condition; they remain strictly positive for sufficiently small a>0, by finite continuity. Thus Q_a has exactly the target three original zeros and every other original score strictly positive for ALL small positive a. The zero value a=0 itself was intentionally degenerate, with many contacts; it is not being used as a genuine simplex support.

## 3. Retain only relevant four-label generator types

For the one-line alternating two-level stock, every actual proper support with exactly four original contacts (and no full exposed row), after the adjacent-suffix theorem, can use only the following pattern families.

* Four distinct macros, exactly two low labels and two high labels, with each level's two labels at the same suffix. If there is a threshold group the earlier two-level proof permits at most one distinct macro in it, so four distinct macros cannot otherwise occur. With no threshold three labels of one group at one suffix force its whole level.
* Three distinct macros, one repeated macro and two other macros at the same suffix. A repeated macro is a threshold macro. By the two-level proof it is the unique contacted macro of that low-target level, and the other two macros lie in the other level.
* Two distinct macros each repeated would require both to belong to a threshold group or two simultaneous threshold groups. The latter is impossible when delta is sufficiently small; the former contradicts the low-target at-most-one distinct macro argument. Thus this pattern cannot occur on the rich two-level macro line.

Include all four-label planar-null generators for the first two patterns with offsets in {0,1}. These are enough for the four-original blocking argument on this one-line stock, by the common-suffix translation invariance from T2335 and the two-level adjacency proof. In particular our actual same-row 2+2 tetrahedral ridge generator w belongs to this restricted list. Every chosen pattern has rank three in planar means unless a coincident degeneracy occurs; any nonzero planar-null relation is sufficient for a four-original affine-independent pattern, as in T2335.

Add all pairwise center difference generators and the five coordinate axes as usual. Form G=C+tau Z with this REDUCED generator set. The original-only 5-vertex simplex exclusion and the previous barycentric blocking arguments still hold for this stock. The following residual simplex does not rely on an unnecessary generator.

## 4. Exact physical auxiliary tie

Use the usual endpoint auxiliary centers for t=0,M+1 and pair ordinary/covariance centers on the line. For a pair with difference e, take an ordinary center at s_lambda in a small interval about the midpoint, and the covariance centers

    (s_lambda,0,s_lambda^2+C e^2, ±K e^2/delta,0),

with positive rational C,K (C>1/4). Every designated row square is strictly positive on these centers. The midpoint-type argument still applies with lambda near 1/2 and C larger than lambda(1-lambda), as in T2430. Hence the preceding pair guard support restriction holds.

Set a=delta sigma. At sigma=0 all auxiliary center scores Q_0 are positive. The covariance scores at each pair tend to the same positive base value ±K e^2 sigma. Choose distinct positive K e^2, so the first decreasing covariance score vanishes at a unique center for sigma>0. For sufficiently small delta, the exact first minimum-center root a_C is strictly positive and small, is simple, and all other centers have a strict gap there. Unlike the generic proof, at a=0 the other original contacts were degenerate, but for all small positive a they have already separated strictly by the exact quadratic argument of section 2, so they are strict in a neighborhood of a_C.

As in the prior blocker analysis, the only nonzero planar-null generators identically annihilated by Q_a are parallel w: one must have tt=0 and kappa ss+st=0. The coordinate directions are nonidentically evaluated: tt=1, ss has derivative kappa>0, st has derivative 1, t-linear has Q_0 coefficient b-2t0!=0, and the s-linear derivative is -kappa(c+d)-(t0+U_H)!=0 (positive s was chosen).

For completeness, the auxiliary center difference identities can all be avoided despite the deliberate nongeneric levels. Q_0 at all ordinary centers is the same constant, but R evaluated there is a nonconstant quadratic in their s_lambda (leading coefficient kappa), so choose the independent rational lambda parameters near 1/2 to distinguish their R values from each other and from the endpoint values sharing that Q_0 level. At a fixed endpoint suffix t_e=0 or M+1, two macros in the same level have identical Q_0 values, but their R difference equals (s_i-s_j) times

    kappa(s_i+s_j-c-d)+(t_e-t0+U-U_H).

By (1), strengthening Delta small if needed, the first term has magnitude less than one, while the latter time difference has magnitude at least two minus Delta, so it is nonzero. Distinct levels at the same endpoint have distinct Q_0 values, since the two agreed only at their separate target suffixes and the endpoint is outside those two rows. More explicitly their Q_0 difference is proportional to 2(t_e-t0)Delta plus the beta_* relation, and is nonzero for t_e-t0<=0 or >=1. The terminal endpoint scores exceed all suffix-zero endpoint values for sufficiently large M. Finally cross-guard R values contain ±K e^2/delta, with distinct positive K e^2, and thus distinguish all these centers from each other and the ordinary/endpoint ones for sufficiently small delta.

It follows that every generator not parallel to w has at most one isolated a root. As before, the exact score minimum on G is the center minimum minus tau times the sum of absolute linear generator evaluations. At a=a_C this is strictly negative for tau>0; just earlier where the center minimum is positive it remains positive for tau sufficiently small. The root a(tau) lies in a fixed small positive-a neighborhood where the original target triangle is exact and all other original scores strict. Choose rational tau avoiding the finite isolated-a exceptional roots; at those isolated values the zero-support equation determines at most one tau each. Choose it also small enough to retain all designated supports. Then the exposed auxiliary face is a genuine segment parallel only to w. The simple center-crossing slope ensures the global facet has affine dimension four: the original triangle mean rank is three, w is pure moment and nonzero, and if the connection to an auxiliary endpoint were in their three-dimensional difference span its Q_a evaluation would vanish identically (contradicting the locally affine simple support zero). Thus the three originals and two actual edge endpoints form a genuine 4-simplex of the five-polytope.

This construction proves that the nongeneric two-level modification does not by itself remove the very mixed triangle-edge phenomenon: it occurs in a positive-a splitting of an initially simultaneous hull flip, with a generator corresponding to a TRUE row tetrahedral ridge. No appeal to a generic three-distinct-macro limiting hull flip or to the original four arbitrary pattern inventory is needed.

## 5. Exact controls

Run check-residual.py. It constructs two different rational alternating one-line stocks of size 12 and 14, with deliberately tiny Delta, finds a genuine two-plus-two same-row tetrahedral support and its normalized generator w, builds the restricted generator inventory described in section 3 plus all center differences and axes, and locates an exact rational auxiliary tie. It verifies every original and auxiliary support sign, exact mean rank and final simplex rank, all designated row support signs, the old five-contact-exclusion guard bounds, and the strict mixed-suffix target choice. These are actual one-line residual facets of this reduced completion, not an abstract limit or a generic seed.
