# Raw endpoint-difference sinusoid and exact lower-amplitude angular cuts

In the reciprocal middle principal frame, the product with complex conjugation gives

    (cos phi+i r sin phi)(cos phi-i sin phi/r)
        = 1+i s sin(2 phi),       s=(r-1/r)/2.

The actual continuous endpoint lift difference is therefore exactly

    F_r(phi)-F_{1/r}(phi)=atan(s sin(2 phi)).               (1)

The real part of the product is always positive, so there is no argument ambiguity. This is complementary to the doubled mean identity from multiplying without conjugation.

In the aligned chart let U,V be the two raw displacements and D_i=U_i-V_i=theta_+i-theta_-i-s_++s_-. These are normalized by pi, and by (1)

    t_i=tan(pi D_i)=s sin(2 phi_i).

For any two known directed middle directions of gap A, put delta=2 pi A. Their true values obey the phase-free identity

    t_i²+t_j²-2 t_i t_j cos(delta)=s² sin²(delta).           (2)

This is the elementary sine addition formula, including every orthogonal/same direction degeneracy. Also

    t_i²+t_j² >= s²(1-|cos(delta)|),
    |t_i|+|t_j| >= s |sin(delta)|.

The second follows from sin(delta)=sin(u+delta)cos(u)-cos(u+delta)sin(u); the first from sin²u+sin²(u+delta)=1-cos(delta)cos(2u+delta). In particular if A is within a quarter period band such that dist(A,(1/2)Z)>=t in (0,1/4], then

    max(|t_i|,|t_j|) >= s sin(pi t).

These are genuine lower-amplitude restrictions, in contrast to the earlier upper support envelope. They use a positive prior lower stretch bound.

## Rational six-way angular branches using the already established G=10 exclusion

For the present G in (10,21/2], the earlier independently exact global eight-site lower exclusion at 10 implies true stretch r>sqrt(10). Choose RL=15811/5000<sqrt(10), RH>=sqrt(G) rational outward, RL>1, and put S0=(RL-1/RL)/2, S1=(RH-1/RH)/2. Then s∈[S0,S1].

Each |D_i|<=Dmax=atan(S1)/pi. Since tan(pi x) is convex on [0,Dmax], tan(pi x)<=S1*x/Dmax. Let Dlo be a certified lower bound on Dmax. Thus for any pair in the band above,

    |D_i|+|D_j| >= S0 Dlo/S1 * sin(2 pi t),
    max(|D_i|,|D_j|) >= atan(S0 sin(pi t))/pi.

Both right sides have simple rigorous positive rational lower bounds L using alternating-series sin/atan and Machin's pi enclosures, rounded downward to millionths. The band is [h/2+t,(h+1)/2-t], h=0 or1. For the sum version, all actual geometries are covered by the six affine alternatives

    A <= h/2+t OR A >= (h+1)/2-t
       OR sign1*D_i+sign2*D_j >= L for one of four +/- sign choices.

For the max version replace the last four alternatives by +/-D_i>=L or +/-D_j>=L. Standard nonstrict prefix partition is exact. These rows are independent of the unknown principal cut phase and use only existing middle angles and raw shifts. Use a known-order directed gap A=theta0_j-theta0_i+k with a certified wrap k. If r lower bound is not available one must not claim a positive amplitude lower row; equation (2) remains valid for all r.

The generator's numerical selection uses the current candidate angle gap and raw differences to choose a rational t inside the band and tries both bounds; each threshold is then regenerated exactly. This is a necessary-cell cut only, not an exclusion result until every atlas tree leaf has exact checked coverage.

## Independent controls

The replay chooses actual rational r and rational principal directions; it computes t_i exactly by (r-1/r)xy/(x²+y²) from the real complex product. Rational cos/sin of doubled direction gaps verify (2) literally, the lower-amplitude inequalities (squared form where needed) and the angular branch bounds via conservative rational arctan enclosures. Degenerate direction gaps and orthogonal cases are included.
