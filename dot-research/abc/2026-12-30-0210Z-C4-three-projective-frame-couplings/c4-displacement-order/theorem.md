# Four- and three-direction displacement disjunctions between C4 angular frames

## Universal projective order lemma

Consider an orientation-preserving invertible real linear map between two oriented angular frames, with their common projection cut rotated to the same negative-vertical direction. Align rightward half-planes. Let f:[0,1]->[0,1] be its projective direction map, lifted as a continuous strictly increasing function with f(0)=0, f(1)=1, using angles normalized by pi. Define h(theta)=f(theta)-theta. The function h is continuous on the projective circle because h(0)=h(1)=0. It is either constant, or every level set has at most two distinct projective directions.

Indeed if h(theta)=t, the source unit direction u(theta) is an eigenline of R_{-pi t} L, where L is the relative linear map and R is a rotation. A non-scalar real 2x2 linear map has at most two real eigenlines. If R_{-pi t}L is scalar, L is a rotation times a scale. Its projective lift after aligning the cut is f(theta)=theta, so h=0 identically. This proves the statement even for shear/repeated eigenvalues. Equivalently, for a nonconformal map its derivative is det L / ||L u(theta)||², and h has one maximum and one minimum on the projective circle.

For any four directions a,b,c,d in cyclic order (with the displayed linear order a<b<c<d a sufficient condition for that cyclic order), it is therefore impossible that both h_a,h_c strictly exceed both h_b,h_d, or that both lie strictly below both h_b,h_d. Otherwise a level strictly between the two pairs would have at least four distinct projective preimages, by continuity along the four cyclic arcs. This gives the exact four-child linear disjunction

    h_a <= h_b  OR  h_a <= h_d  OR  h_c <= h_b  OR  h_c <= h_d

and its sign-reversed counterpart. For a cut-fixed lift also the sequence of nonzero signs of h along interior directions can change sign at most once. In particular no strictly ordered triple has h_a>0,h_b<0,h_c>0 or the reverse. Two internal level-zero crossings plus the cut eigenline would give at least three distinct eigenlines (or constant zero, which cannot give strict signs). This yields a three-child linear disjunction

    h_a <= 0  OR  h_b >= 0  OR  h_c <= 0

and its sign-reversed counterpart.

These rows have no nonlinear arithmetic: in the three-frame C4 atlas h_i=theta_{v,i}-theta_{u,i} for any two phase offsets u,v. Only ordered triples/quadruples whose direction order follows from the common triangle-order transitive closure need be considered; all others may be ignored or ordered by valid additional branches. The usual prefix partition (each child includes negations of preceding rows) is exact, because the disjunction covers every actual geometry. The rows do not require a metric contrast bound. The cut-fixed setup is exactly the common projection convention in the angular certificates; aligning both frame axes by positive orientation preserves right-halfplane projection order.

## Independent controls

Two actual noncollinear planar integer site stocks:

    P=[(6,90),(117,155),(207,148),(305,198),(414,81)]
    Q=[(3,95),(109,178),(210,170),(310,209),(414,102)]

have all ten triangle orientation signs identical and the complete projective slope order of all ten chord directions identical:

    [9,8,6,4,3,5,1,2,7,0].

Nevertheless their cut-fixed angle displacement signs at directions 9,8,3, in this order, are +,-,+, since the exact differences of their respective rightward slopes are 505/11336, -2/207, 2185/55896. There is no common cut-fixed projective linear transformation for these labeled direction sets. As both stocks are real planar coordinates, all within-frame triangle sine-law cycles hold. This supplies an independent negative control beyond common order and same-frame sine cycles; it does not claim the pair satisfies every other C4 angle inequality at any specified contrast.

For 320 actual triangular linear maps of rational rightward direction stocks, including 80 scalar conformal maps, shear cases and fixed slopes, the supplied replay uses exact determinant/dot tests. The sign of h_i is the sign of det(u_i,L u_i). The rotation vectors z_i=(dot(u_i,L u_i),det(u_i,L u_i)) have arguments pi h_i; because a common ordered lift implies |h_i-h_j|<1, sign det(z_j,z_i) gives the exact sign of h_i-h_j without trigonometry. It checks 272,289 ordered triples, 1,038,768 cyclic quadruples, 1,613 zero displacement and 13,017 equal-displacement pair controls, all exact and passing.

## Numerical pilot, not a new contrast theorem

At G=11 the class-3 base LP's 12 sampled positive-margin points all give a four-way displacement alternation branch, and 6 also give a three-way cut-fixed sign branch. Among 54 positive-margin points from 160 deeply tightened prior G=10 leaf regions tested at G=11, all 54 give a four-way branch (minimum pair-comparison violations up to 0.0964; median 0.0673), and 42 give a three-way branch. These are cheaper than the cross-frame eight-child four-direction matching disjunction. No global bound above 10 and no search-time improvement are asserted from those numerical pilot counts. Any upgraded proof must check full atlas coverage and exact Farkas leaves.

