# Periodic unimodality and two-chord sum-wave bounds for common-axis angular deformation

This adds a stronger exact common-axis branch to `c4-common-axis-unimodal.md`. It is motivated by another explicit unresolved 2.225 relaxation leaf, and is a branch correctness theorem, not a global 2.225 claim.

In the existing geometric-mean chart let x_i∈[0,1] be chord directions and D_i=y_i−z_i+t−s their endpoint displacement difference divided by pi, restored before the two alignment shifts. The common principal-axis identity gives

    D(x)=±atan(k sin(2pi(x−phi/pi)))/pi,
    k=(sqrt(g)−1/sqrt(g))/2,

with one global sign and the same k,phi for all chords. It is periodic of period 1. The earlier strict-sign halfcycle concavity proof therefore applies across the artificial chart cut x=0/1 as well.

## 1. Cyclic lifts and disjoint decision-chain refinement

For a selected triple of chord indices a,b,c, choose lifts X_a=x_a, X_b=x_b+d_b, X_c=x_c+d_c with d_b,d_c each 0 or 1. The three displacements D_a,D_b,D_c are unchanged by these lifts. The exact same covering disjunction holds:

    X_b−X_a<=0;
    X_c−X_b<=0;
    1/2+X_a−X_c<=0;
    sigma D_a<=0;
    sigma D_c<=0;
    sigma(D_a−D_b)<=0;
    sigma(D_c−D_b)<=0.

When none of the first five conditions holds, the same strictly positive halfcycle of the continuous periodic function contains all three lifted positions, and its concavity yields one of the last two. In addition, instead of allowing the seven children to overlap freely, choose the first satisfied row r_j<=0 in this fixed order. The corresponding closed child adds that row and the negatives of all preceding rows (so the preceding inequalities are weakly reversed). These seven refined children still cover all real configurations: use the first satisfied row for any point, at which all earlier rows were strictly positive. Such a closure refinement is valid even when rows vanish on branch boundaries.

## 2. A direct two-chord sum bound

For two chords let Delta=x_j−x_i∈[-1,1], theta_j−theta_i=2pi Delta. Set

    C=cos(pi Delta), T=sin(pi Delta),
    z=sin((theta_i+theta_j)/2).

The sine identities give sin(theta_i)+sin(theta_j)=2 z C and sin(theta_i)sin(theta_j)=z²−T².

For an upper bound G<3 we have k<1, so both arctangent terms are of absolute value <=atan(k)<pi/4, and their sum lies within the monotone tangent interval (−pi/2,pi/2). The arctangent addition formula implies

    |tan(pi(D_i+D_j))|
       = 2 k |z C| / (1+k² T²−k² z²)
       <= 2 k |C| / (1−k² C²)
       = tan(2 atan(k |C|)).

The middle inequality follows by maximizing the numerator over |z|≤1 and minimizing the positive denominator over the same interval. If the global displacement formula has minus sign, the absolute tangent is unchanged. Thus

    |D_i+D_j| <= (2/pi) atan(k |cos(pi Delta)|)
               <= k |1−2|Delta||.

For the last inequality, put t=|Delta|∈[0,1]; use atan(x)<=x and |cos(pi t)|=|sin(pi(t−1/2))|<=pi |t−1/2|. It is a universal necessary condition on two displacements, with no phase recovery, no sign or angular-order assumptions, and no distinction between wrap and nonwrap.

The standard rational upper `r0` in the existing checker satisfies r0²>G, so we may use the exact rational coefficient K=(r0−1/r0)/2>=k. Split the possible Delta into four closed intervals:

| interval | linear factor f=|1−2|Delta|| |
|---|---|
| [-1,-1/2] | -1−2 Delta |
| [-1/2,0] | 1+2 Delta |
| [0,1/2] | 1−2 Delta |
| [1/2,1] | -1+2 Delta |

In each child add the two interval bounds and the two linear inequalities ±(D_i+D_j)<=K f. This is a four-way exhaustive exact branch, simpler and more forceful on many angles than independent displacement Lipschitz bounds.

## 3. New standard-library checker and scope

`c4-seven-phase-wave-check.py` is the earlier pinned phase checker with two additional branch types, in manifest format `c4-phase-wave-atlas-v1`:

* ["unimodal",[a,b,c,d_b,d_c],sigma,0] reconstructs the seven decision-chain cyclic-lift children (suffixes u0,...,u6).
* ["sumwave",[i,j],0,0] reconstructs the four exact pair-sum children (suffixes s0,...,s3).

It preserves the earlier ratio and phase branches, all seven source file hashes, the complete orientation/transition enumeration, and every positive integer Farkas leaf check.

For context, the phase-only failed 2.225 leaf at switch 29-0-0 is reproduced in `c4-phase-2225-open-leaf-29a.json`. The initial nonwrap unimodality branch on a=[6],b=[20],c=[14] with positive sign independently closed all seven of its children by exact positive integer weights, with 4/17/15/37/40/26/46 terms. But a different 29-0-1 leaf then reached the preset depth bound; its saved relaxation candidate has a new large sum-wave violation. At that exact old leaf, the pair [3,20] was numerically selected with violation about 0.137655, and an exact Farkas re-solve of the four sum-wave children succeeded, with 38/36/7/16 terms. Neither is a physical realization. The result demonstrates that these constraints truly strengthen the earlier angle relaxation rather than merely varying the phase split.

A complete higher global bound still requires every leaf in all direct charts to be certified and residual mirror classes covered. The branch theorem and targeted certificates alone do not establish a higher bound.
