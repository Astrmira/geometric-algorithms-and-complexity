# Exact parameter-cell joint angular support rows for reciprocal C4 metrics

Existing physical eight-site lower bound excludes true contrast <=10. Thus any actual candidate at contrast <=G (with 10<G<=21/2) has true middle-to-end principal stretch r satisfying sqrt(10)<r<=sqrt(G). Choose rational RL<RH with RL²<10 and RH²>G (for G=21/2 use RL=15811/5000, RH=8101/2500). The method only uses this already established global lower bound; without it one may instead use RL=1 and handle conformal r=1 separately. No new global bound is asserted here.

In an oriented principal coordinate frame, write F_r(phi) for the continuously lifted angle of (cos phi,r sin phi), so F_r(phi+pi)=F_r(phi)+pi, and F_{1/r} for the reciprocal map. All angles in the actual chart are measured from the same middle-frame cut then normalized by pi. If the cut has principal angle phi modulo pi, a direction of aligned angle a in [0,1] has endpoint aligned angles exactly

    T_r(phi,a)=(F_r(phi+pi a)-F_r(phi))/pi,
    T_{1/r}(phi,a)=(F_{1/r}(phi+pi a)-F_{1/r}(phi))/pi.

The raw cut displacements are (F_r(phi)-phi)/pi and its reciprocal counterpart, exactly the old affine shift quantities 1-s_+,1-s_- in the angular chart. A common quarter-turn can always choose the principal chart where plus multiplies slope by r>=1.

## Cells and exact Lipschitz padding

Partition [RL,RH] into K equal closed rational intervals. Partition the oriented principal half-circle from negative to positive vertical into 4M closed sectors with rational slope vectors (0,-1),(j,-M), (M,-j),(1,0),(M,j),(j,M),(0,1), in their strictly increasing angular order as in phase_vectors. These sectors cover every principal cut modulo pi, including the common vertical endpoint. Each cell chooses the rational reference cut vector u=A+B from its adjacent listed endpoints, and the rational reference stretch r0 equal to the midpoint of its r interval [R0,R1]. The angle displacement between the actual cut and u, divided by pi, is at most dp=max(angle(A,u),angle(u,B))/pi, outward bounded by exact atan intervals. The stretch displacement is at most dr=(R1-R0)/2.

Differentiating the actual lift gives

    F_r'(phi)=r/(cos² phi+r² sin² phi) in [1/r,r],
    |partial_r F_r(phi)|<=1/(2r).

The latter follows from |tan phi|/(1+r²tan² phi)<=1/(2r), including vertical limits. For the reciprocal map, |partial_r F_{1/r}(phi)|=|tan phi|/(r²+tan² phi)<=1/(2r) as well. Hence normalized raw cut displacement changes by at most

    er=(R1-1) dp + dr/(2 R0 pi).

Each aligned transfer T changes uniformly for every a by at most

    et=(R1-1/R1) dp + dr/(R0 pi).

Use the rigorous positive rational lower bound P0<pi in the denominators. These bounds need no eigenframe angle variable in the final LP. They follow by integrating derivative bounds along the cell and hold even when the lifted angle crosses a conventional arctangent branch.

## Exact joint support over the one-dimensional physical direction curve

For rational/integer normal (alpha,beta,gamma), consider at the fixed cell reference

    W(a)=alpha*a+beta*T_r(phi,a)+gamma*T_{1/r}(phi,a), a∈[0,1].

Writing u=tan²(phi+pi*a), its derivative multiplied by the strictly positive (1+r²u)(r²+u) equals the degree-two polynomial

    A u²+B u+C,
    A=alpha*r²+beta*r+gamma*r³,
    B=alpha*(1+r⁴)+(beta+gamma)*r*(1+r²),
    C=alpha*r²+beta*r³+gamma*r.

This follows from the reciprocal derivatives r(1+u)/(1+r²u) and r(1+u)/(r²+u). Thus the global extrema are among the two traversal endpoints, vertical/horizontal directions (include them harmlessly), and at most four other stationary principal directions from the at most two nonnegative roots u. If the polynomial is identically zero the function is constant; the endpoint values suffice. Linear/zero discriminant cases are included.

For each quadratic root use rational outward sqrt discriminant intervals and sign-aware quadratic formula, discarding an interval only if wholly negative and clamping its negative lower endpoint to zero. Then take outward sqrt intervals for the possible nonnegative u. The corresponding slope +sqrt(u) or -sqrt(u) differs from its rational midpoint by at most half the interval width. Its angle error normalized by pi is at most that slope error divided by P0, since arctan is 1-Lipschitz. Calculate the three reference directed angle gaps from u (and its images under actual rational diagonal maps) to the rational direction representative by determinant/dot signs and exact rational atan enclosures. The representative is chosen to give counterclockwise projective angle in [0,pi); the same sign representative works under each positive diagonal map. If a true stationary direction's approximation crosses the cut modulo pi, the actual direction lies within the angular error of one traversal endpoint instead; both endpoint values are explicitly present. For any fixed reference the global absolute derivative of W is bounded by

    L=max(|alpha+min(beta/r,beta*r)+min(gamma/r,gamma*r)|,
          |alpha+max(beta/r,beta*r)+max(gamma/r,gamma*r)|).

Pad all extrema by L times the maximum stationary normalized angle error. This produces rigorous rational lower and upper bounds for W at the fixed reference without any dense sampling. Then pad by (|beta|+|gamma|)*et to cover the whole parameter cell. Round outward to rational millionths if desired. Similarly compute the reference raw-cut displacement by signed atan of determinant/dot between u and its diagonal image, and pad by er.

Every actual C4 chart geometry at contrast in the specified range belongs to at least one parameter cell. Within that cell the resulting affine bounds on the two raw cut shifts and on each of the 28 actual direction triples are simultaneously valid, with no per-direction independent choice of the parameter cell. Thus branching exhaustively over all 4M*K cells gives covering exact branches. For each child all the support rows are universal necessary conditions; subsequent ordinary angular Farkas leaves remain valid. The convex hull of a single shared physical transfer curve is still a relaxation; satisfying its support rows does NOT assert existence of a physical stock.

## Independent controls and numerical pilot separation

phase_cells.py uses exact Fraction arithmetic, alternating-series atan enclosures and Machin's pi bounds, rational square-root brackets, and the finite endpoint/stationary calculation. replay.py checks many actual rational stretches and cut/direction representatives inside selected cells, evaluating the literal three metric angle gaps independently and requiring rigorous enclosure by every joint support. The earlier numerical pilot uses coarse phase cells and padded floating sampled support bounds: class2 32 sampled cells (of 128), 12 infeasible LP, 20 positive margin. This was exploratory and not proof data; only the exact generator and controls here are rigorous. Global exclusion at a new G still requires all actual chart/cell branches and every exact Farkas leaf.
