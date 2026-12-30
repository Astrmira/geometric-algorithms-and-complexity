# Two-direction reciprocal middle-frame sums and raw displacement sign order

These are two independent exact necessary conditions for the common three-frame angular model in C4. They are not a new global eight-site contrast bound.

## 1. Two-direction reciprocal sums

Use the cut-fixed midpoint and endpoint direction coordinates from the earlier reciprocal-midpoint lemma. For any non-cut direction indexed by i, with middle slope m_i=-cot(pi theta_0i), the corresponding endpoint slopes are p_i=c m_i+b, q_i=a m_i-b, for a,c>0 and ac-b^2=1. Thus for any i,j (distinct or not),

    (p_i+p_j)+(q_i+q_j)=(a+c)(m_i+m_j),
    (p_i+q_j)+(p_j+q_i)=(a+c)(m_i+m_j).

For all finite real u,v, sign(atan(u)+atan(v))=sign(u+v), including equality. Since angles are theta=1/2+atan(slope)/pi, either of the following two pairs of affine quantities cannot have both signs strictly opposite to that of T=theta_0i+theta_0j-1:

    A=theta_+i+theta_+j-1, B=theta_-i+theta_-j-1;
    A=theta_+i+theta_-j-1, B=theta_+j+theta_-i-1.

In particular, for either pair and s in {-1,+1}, the three homogeneous affine rows

    s*T<=0 OR -s*A<=0 OR -s*B<=0

cover every actual configuration. This is a genuine disjunction, not the two endpoint quantities both having the same sign as T. At i=j the mixed version reduces to the earlier two-way midpoint sign lemma. For distinct nonvertical directions the proof does not require knowing their order.

There is a further crossed consistency: for any known increasing middle pair (i,j),

    (p_j+q_i)-(p_i+q_j)=(c-a)(m_j-m_i).

So if the crossed quantities theta_+j+theta_-i-1 and theta_+i+theta_-j-1 have strictly opposite signs, their sign ordering determines sign(c-a). Any two known increasing pairs cannot give opposite strict sign orientations. This yields a four-way affine prefix disjunction (negate one of the four strict sign tests). This statement is valid even when the pairs overlap. A cut direction with infinite slope is simply omitted from all these new tests.

## 2. Raw reciprocal weighted displacement order

Work in the common middle principal coordinate frame with orientation-preserving lifts; after possibly a common quarter-turn, the plus and minus raw projective maps are slope multiplications by r and 1/r, r>=1. Write the true continuous pi-periodic displacement functions U(theta),V(theta), in units of pi, for these two maps before separately rotating their cuts. In terms of the existing aligned angular coordinates these are exactly the raw displacement rows U_i=theta_+i-theta_0i+1-s_+, V_i=theta_-i-theta_0i+1-s_- (same shifts as the existing raw support proof).

If r=1, both vanish. For r>1 and positive principal slope t, U>0>V and

    pi*U=t integral_1^r (1+s^2 t^2)^(-1) ds,
    -pi*V=t integral_(1/r)^1 (1+s^2 t^2)^(-1) ds.

Their positive ratio K(t)=U/(-V) strictly decreases on (0,infinity), from r to 1/r. To see strictness at t1<t2, for s>1>v, the ratio (1+v^2 t^2)/(1+s^2 t^2) strictly decreases with t. Cross multiplying and integrating over (s,v) in (1,r)x(1/r,1) proves K(t1)>K(t2) directly, without differentiability assumptions or numerical estimates. The limits follow from the integrals or elementary arctan asymptotics.

For every ell,n>0 the sign of W=ell U+n V is the sign of ell K(t)-n in the positive-slope quadrant; as the oriented angle increases, its strict sign cannot go from negative to positive before passing an eigenline. In the negative-slope quadrant use oddness in slope: U,V have reversed signs and the absolute slope decreases as angle increases; the same negative-to-positive prohibition follows. The two eigenlines are exactly the two zero directions of U, separated by 1/2 of the projective period. Thus if two directions i,j have the same *strict* sign of U and their forward oriented midpoint gap d lies strictly below 1/2, that arc cannot cross both eigenlines, and cannot cross exactly one since the signs match. It lies entirely in one quadrant. Therefore W_i<0 and W_j>0 is impossible.

Equivalently, for any known directed arc d=theta_0j-theta_0i+k in [0,1], k in {0,1}, any s in {-1,1}, and any positive rational ell,n, the following five-way affine prefix disjunction is valid:

    1/2-d<=0 OR s*U_i<=0 OR s*U_j<=0 OR -W_i<=0 OR W_j<=0.

Equality and conformal cases are covered by nonstrict alternatives. We need no eigenframe angle, because raw U,V and the oriented midpoint arc are already present in the chart. The proof is global for every contrast, with no arctan approximation in the production branch.

## 3. Exact independent controls

The replay uses rational actual reciprocal determinant-one quadratic matrices and rational finite middle directions to test every same-frame and crossed two-direction sign condition and crossed consistency directly on the relevant slope sums. It also uses rational principal stretch and slopes; arctangent enclosures use Machin and alternating-series bounds, with comparisons made only on rigorously separated intervals. It tests the ratio-order inequality by interval cross products as a separate numerical-independent check, and the five-way raw order using every same-sign pair at each positive rational weight. The two-direction-sum independence example has actual orientation-preserving projective maps p=2m-1/5, q=(4/5)m-1/5, at m=-1,11/10. Both directions individually obey the previous midpoint sign and both-shift rules; their middle pair sum is positive, but both endpoint same-frame pair sums are strictly negative. The two maps are not reciprocal. This control shows the pair sum condition adds information beyond the two earlier one-direction sign tests, not that this nonphysical triple passes every existing C4 row.
