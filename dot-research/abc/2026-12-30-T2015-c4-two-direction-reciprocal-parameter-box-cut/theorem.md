# Exact two-direction reciprocal SPD parameter consistency box

This cut uses the same aligned slope convention as the source atlas: the distinguished vertical edge is omitted and any other chord has finite slope m=-cot(pi theta_0), endpoint slopes p=-cot(pi theta_+), q=-cot(pi theta_-). For one fixed determinant-one reciprocal pair of forms

    Q=[[a,b],[b,c]], Q^-1=[[c,-b],[-b,a]], ac-b^2=1,

the aligned coordinate maps impose simultaneously

    p_i=c m_i+b, q_i=a m_i-b

for every direction label i. Let the actual principal eigenvalue r>=1 be within certified bounds RL<=r<=RH. Then a,c lie in [1/RH,RH], |b|<=(RH-1/RH)/2, and a+c lies in [RL+1/RL,RH+1/RH].

For two finite direction labels choose rational slope intervals for all six m,p,q values. Regenerate the exact interval difference M=m_1-m_0. If M's interval contains zero this particular test is not used. Otherwise the needed common parameter intervals must satisfy

    c in (P_1-P_0)/M, a in (Q_1-Q_0)/M,
    b in (P_i-c M_i) intersect (a M_i-Q_i) for i=0,1,

intersected with the physical eigenvalue intervals above. Intersect a with the trace interval minus c and c with trace minus a. Whenever a particular middle-slope interval excludes zero, intersect c with (P_i-b)/M_i and a with (Q_i+b)/M_i. Finally from ac=1+b^2 with a,c positive, intersect a with (1+b^2)/c and c with (1+b^2)/a. Every interval operation is carried out exactly over rational closed intervals, outward by algebraic range rules; each retains the true actual parameters if the six bounds and physical identities can all hold. Repeat a bounded number of iterations (the checker defines four). An empty intersection, or a determinant interval excluding one, certifies impossible physical geometry. A nonempty interval is merely inconclusive, not a realization proof.

For every certified impossible pair of six slope intervals [l,u], use the exact rational angle enclosure Theta(t)=1/2+atan(t)/pi from the common slope-cone module. The two complement alternatives for each coordinate are theta <= outward upper bound Theta(l) or theta >= outward lower bound Theta(u). If all alternatives fail, every actual slope is strictly inside its certified interval, which was proved physically impossible. Thus at most 12 affine prefix rows cover all actual configurations. Equality, wide intervals and degeneracies are conservatively treated. If the lower and upper rounded angle thresholds cross, the chooser does not use that box. The source actual chart must independently certify both chosen labels are not the distinguished vertical direction.

This is direct two-direction determination of the actual SPD coefficients, not just separate projective-map compatibility or the previously proved individual slope-sum trace band p+q=(a+c)m. For a= c=7/4, b=1/4, the two actual triangular maps p=(7/4)m+1/4, q=(7/4)m-1/4 have exact global trace 7/2 and preserve direction orders, but ac-b^2=3, not one. For the actual candidate stock with two distinct slopes they can be rejected by an exact determinant box while the one-direction trace band accepts them. This control does not claim every other existing angle-chart condition is also passed.

The oracle's floating arithmetic merely selects candidate direction pairs and nearby slope intervals; every accepted parameter exclusion and resulting angle thresholds are exact rational. It neither invents a global phase nor assumes that a numerical optimizer determines physical infeasibility. This branch remains local until a full chart proof tree independently checks. The replay independently checks literal interval exclusions and sign-cover tests on actual rational rotated reciprocal forms, including r at the ends of the declared closed interval.
