# C6: a smooth quartic macro-curve realization bridge for reciprocal quadratic kinetic chords

## Statement

Choose any finite distinct positive macro parameters x_1,...,x_M. At macro leaf i choose any finite list of distinct real micro coordinates s_{i,b}, and arbitrary quadratic height functions

    H_{i,b}(t)=s_{i,b}^2 t^2 + beta_{i,b} t + gamma_{i,b}.

For i≠j let E_{ij} be the graph of strict lower-hull chords of the one-dimensional height stock (s_{i,b},H_{i,b}(x_j)): a pair b,c lies in E_{ij} iff the line through its two height points is strictly below every other height point in that leaf. Let V_{ij} be the strict lower-hull vertices at that time (those that uniquely minimize H_{i,b}(x_j)-m s_{i,b} for some slope m).

Then there exists a true finite point stock in R^3 (and its inverse-stereographic inscribed four-dimensional hull) with one physical site for every pair (i,b), such that:

1. For every i≠j and any e in E_{ij}, f in E_{ji}, the two contacts of e from leaf i and the two contacts of f from leaf j form a genuine four-contact strictly empty sphere, hence an actual tetrahedral facet of the inscribed hull.
2. For every selected vertex b in V_{ij} and c in V_{ji}, the two corresponding physical sites have a strictly empty sphere with exactly those two contacts, hence a true edge of the inscribed hull.
3. Rational data admit a rational realization by one sufficiently small rational scale. Strict perturbations can ensure general position without losing these prescribed actual faces.

There is **no requirement that the two local pairs are the same**, no requirement that the local height banks at different leaves agree, and no depth exponential in a pair inventory. This gives a new positive realization route reducing a portion of the C6 construction problem to reciprocal one-dimensional quadratic-height schedules on a smooth, fixed macro quartic curve.

For a chosen local subset U_i in each leaf, the independence condition in the designated reciprocal tetrahedron hypergraph is exactly

    for every i≠j, either U_i contains no edge of E_{ij}
                  or U_j contains no edge of E_{ji}.

Any actual inscribed-hull independent set must satisfy these constraints as well. Showing polynomially small maximum independent sets of such a reciprocal kinetic-chord stock would imply the desired four-dimensional polynomial C6 improvement. This packet supplies the geometric bridge, not that separate combinatorial construction or a claimed new asymptotic rate.

## 1. Explicit macro geometry

Set

    Y(x)=(2x^3/3,x^4/6),    V(x)=Y'(x)=(2x^2,2x^3/3).

For any distinct positive a,t put D=a^2+4at+t^2>0 and w=(p,q)=(3(a+t)/D,6/D). Write [w,Y]=pY_1-qY_2. Choose ell,c so the macro quadratic support is tangent at a and zero there. Direct coefficient expansion gives the identity, for every real z,

    z^2-[w,Y(z)]-ell*z-c = (z-a)^2(z-t)^2/D.

Thus the support has exact double zeros at the two selected macro positions and strict positive gaps at every third macro leaf. The familiar two-value/two-tangent linear system in w,ell,c is invertible: equivalently solve the two curvature equations from the macro pair, whose two rows have determinant proportional to (a-t)(a^2+4at+t^2) with nonzero positive denominator. Alternatively the four conditions impose that the degree-at-most-four macro residual is proportional to (z-a)^2(z-t)^2, and its z^2 coefficient equals 1, uniquely fixing the proportionality constant 1/D. The cubic, quartic and affine coefficients then determine p,q,ell,c uniquely. This gives invertibility without a perturbative denominator estimate.

## 2. Arbitrary prescribed quadratic kinetic heights by leaf-specific micro coordinates

At leaf i with a=x_i, for a label having coordinate s and height H(t)=s^2 t^2+beta t+gamma, choose its two micro coordinates

    B_1=(4a s^2-beta)/3,
    B_2=(gamma-a^2 s^2+3a B_1)/6.

At the above common normal associated to macro pair a,t, the local residual height f(s)=s^2-[w,B] obeys the exact identity

    D f(s)
    = (a^2+4at+t^2)s^2 - 3(a+t) B_1 + 6 B_2
    = H(t).

This works for **every** other macro parameter t without any change to the physical leaf stock B. Since D>0, strict lower-hull chords and vertices of the prescribed kinetic bank at t are precisely strict local supports at that macro normal.

Take one global small positive lambda and physical sites

    X_{i,b}=x_i+lambda s_{i,b},
    Z_{i,b}=Y(x_i)+lambda s_{i,b} V(x_i)+lambda^2 B_{i,b},
    P_{i,b}=(X_{i,b},lambda^2 Z_{i,b}) in R^3.

All sites are distinct for sufficiently small lambda, since macro x_i are distinct and local coordinates within a leaf are distinct.

## 3. Actual four-contact sphere for arbitrary reciprocal local chords

Choose any e={b,c} in E_{ij} and f={d,e'} in E_{ji}. In physical coordinates solve exactly the four linear contact equations for w_lambda,ell_lambda,c_lambda using ordinary sphere power

    R_{i,b}=X_{i,b}^2+lambda^4 ||Z_{i,b}||^2-[w_lambda,Z_{i,b}]-ell_lambda X_{i,b}-c_lambda.

Subtract the two contact equations within each leaf and divide by lambda times the nonzero difference of its two micro coordinates; retain one value equation per leaf. At lambda=0 the resulting four equations are exactly the two macro value and two macro tangent conditions of Section 1. The matrix is invertible in the limit and hence invertible for sufficiently small positive lambda, and its solution converges to the common macro support w,ell,c.

All labels in third leaves have strictly positive limiting macro power. For comparison within a contact leaf, subtract the affine interpolation in its micro coordinate s of the two exact contact equations. The constant and linear terms in s cancel identically for the actual coefficients at that lambda. Dividing by lambda^2 leaves the residual of

    s^2-[w_lambda,B_s]+lambda^2 ||Z_s||^2

from the chord through the two contact sites. In the limit this residual is precisely the strict lower-chord residual of f(s)=H(s;t)/D for the corresponding opposite macro parameter. Every outsider in that leaf therefore has positive power. The other contact leaf is identical in reasoning but can have entirely different local pair and coefficients.

The sphere equation is ordinary physical sphere power; four contact points are affinely independent because the contact coefficient matrix is invertible after reversible elementary operations at positive lambda. The radius is positive since it contains distinct contact points. This establishes strict physical emptiness, not a projected/limiting hypergraph.

## 4. Actual one-contact strict edge lift

If label b is a strict lower-hull vertex in leaf i at the opposite macro parameter t=x_j, choose a slope m_i such that its local f_b-m_i s_b is uniquely minimized at b. Choose m_j for label c in the second leaf similarly. To the two exact contact equations append the two independent prescribed micro-linear terms

    2x_i-[w_lambda,V(x_i)]-ell_lambda=-lambda m_i,
    2x_j-[w_lambda,V(x_j)]-ell_lambda=-lambda m_j.

At lambda=0 these again give the same invertible double-tangent system. Their solution converges to w. Dividing a within-leaf difference of powers by lambda^2 now gives in the limit exactly f_r-f_b-m_i(s_r-s_b), strictly positive at any outsider. Third-leaf positivity is unchanged. Thus this is a real strict two-contact empty sphere, establishing an actual edge.

For a finite bank the finitely many prescribed strict signs hold simultaneously for one lambda>0 sufficiently small. Rational input makes every defining polynomial and the coefficients of the linear systems rational; a sufficiently small positive rational lambda thus works. If desired use tiny rational perturbations in physical R^3 avoiding every forbidden four-point coplanarity and five-point cosphericity, preserving designated facets by determinant margins and edges by adjusting the witness sphere center along its contact bisector. This gives a true simplicial inscribed four-polytope. The inverse-stereographic conversion of a strict sphere power to an affine sphere support is exact and positive-scaled at each site; an optional north pole has positive value and cannot obstruct the prescribed strict faces.

## 5. Scope and relation to the cut-outerplanarity obstruction

At a fixed leaf, the macro trajectory H_{i,b}(t) is quadratic in the opposite macro coordinate whose leading coefficient is s_{i,b}^2. Thus the separate kinetic cut theorem applies: the local chords whose exposure-time spans cross any cut form an outerplanar graph in the order of micro coordinates. In particular one cannot simply realize every pair on both sides of an arbitrary time cut. This constraint is geometric, not a restriction of the realization proof.

The original strictly supported paired-leaf T-schedule can be used here by the reciprocal normalization H_b(t)=b^2 t^2-(16k^2/Q_b)t+1/Q_b^2. Choosing opposite macro times as reciprocal pair-witness parameters yields every local pair exposure somewhere, and reciprocal combinations permit many different pair types across a macro pair. However using a global priority-phase schedule is not itself a polynomial independence construction: the associated simple ordered type assignments admit large subsets by avoiding earlier or later priority phases. Arbitrary leaf-specific height coefficients are allowed by the new bridge and are the remaining design freedom.

## 6. Independent native actual controls

The checker makes true rational physical sites using the explicit macro curve and arbitrary leaf-specific quadratic height banks, computes every local strictly exposed chord and strict lower-hull vertex by exact rational comparisons, then checks each resulting prescribed reciprocal tetrahedron's actual four-contact sphere by exact linear solve and every outsider sphere power. It independently checks each chosen two-contact edge using the two prescribed micro-slope equations, checks all exact macro double-root identities and all local normalization identities, and verifies that every inverse-stereographic sphere point has exact unit norm.

The two reciprocal-color banks (k=3,4, M=3,6) and three genuinely independent leaf-specific random rational coefficient banks (k=4,5,6, M=5,7,7) give 130 actual sites in total. All 813 prescribed true empty tetrahedra pass, including 664 with distinct local pairs and 198 with a nonconsecutive pair. There are 1345 additional true two-contact edge supports, 28959 actual sphere-contact/power comparisons and 46729 actual edge-power comparisons, 443 exact macro support identities and 680 local identities. No sign failures, and every actual sphere point is normalized exactly. The precise data-generation inputs and rational scale exponents are in check.py; results.jsonl records the native run.

The proof is analytic and does not rely on the finite control banks.

Run `python3 check.py`.
