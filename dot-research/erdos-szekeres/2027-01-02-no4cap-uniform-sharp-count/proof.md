# Exact bounded-cost cardinality of actual no-four-cap weighted tables

**Theorem.** For arbitrary nonnegative integers D and r, the maximum number of points of an actual planar general-position legal D-table with no four-point cap and with all costs t_i<=r is
[
M(D,r)=(r+1)D+\binom{r+1}{2}+1.
]
The same maximum is attained with every cost exactly r. The upper bound remains true under the weaker pair premise retaining U rather than U+C-1. Thus for arbitrary mixed costs the count of points with t_i<=r is at most M(D,r) by restriction. For D=0 the count reproduces the classical no-four-cap extremal expression; this is not a new proof claim concerning the original literature. For general D the exact weighted-table cardinality interpolation is the result here. It is not the full heterogeneous weighted inequality or ES.

## 1. Upper bound
Use the e_i,b_i,s_i scores and type 1/2 edges from the row-potential proof. Their construction and edge implications only use nonnegative costs and actual no-four-cap geometry, not the earlier t>=2 restriction. Write y_i=max(b_i,s_i), so y_i>=0 and y_i<=e_i. As s_i=e_i-t_i and t_i<=r, necessarily e_i<=y_i+r.

Whenever i<j have equal y_i=y_j=y, their forward edge cannot be type 1: that would force b_j>=max(b_i,s_i)+1=y+1, contradicting b_j<=y. Thus the edge is type 2, and e_j>=e_i+1. At most one point occupies each integer cell (y,e).

Regular rows 0<=y<D therefore contain at most r+1 points (e=y,...,y+r), giving at most (r+1)D. Every tail point (y>=D) has y=b, since nonlast s<=D-1, and the actual last point has b=e>=s. For a nonlast point s<=D-1 and t<=r imply e<=D+r-1. Hence each tail row h=D,...,D+r-1 contains at most D+r-h nonlast points (e=h,...,D+r-1), and higher rows contain none. The final point is in a unique highest b group, so contributes at most one additional tail point. If it is regular, the regular count already includes it. Summing yields
[
n\le (r+1)D+\sum_{h=D}^{D+r-1}(D+r-h)+1=M(D,r).
]
When r=0 the sum is empty. This uses the same edge and score definitions as the earlier proof, in particular 0<=b_i<=e_i<=E_i and s_i<=D-v_i; no geometric sufficiency of abstract cells is assumed.

## 2. Explicit sharp geometric construction

Let m=D+r. Make ordered groups j=0,...,m with lengths
* L_j=r+1 for j<D;
* L_j=m-j for D<=j<m;
* L_m=1.

Each group is a strict cup. All within-group slopes exceed all between-group slopes. Moreover every between-group slope with target group j exceeds every between-group slope with an earlier target group. Exact integer coordinates realizing these properties are given below.

For a point (j,a), 0<=a<L_j, assign E_(j,a)=j+a and F_(j,a)=m-j-a. Thus t=E+F-D=r for every point.

A cup traversing multiple groups can use internal edges only in its final group: after a within-group slope it cannot leave by a smaller cross slope. At most one point per previous group occurs. Consequently u_(j,a)<=j+a and for i<j the endpoint cup rank U_((i,a),(j,b))<=j-i+b. A cap can use internal edges only in its first group, because any later internal edge would increase slope above a cross slope. It can use at most one internal edge there, since the group is a cup. Nor can a cap use two cross edges, because cross slopes strictly increase with target group. Thus every cap has at most two edges and C_((i,a),(j,b))<=1+1[a<L_i-1]. The outgoing cap rank v<=2; if a=L_j-1 it is at most one, and the final point has zero. For every nonfinal group, its nonlast members have j+a<=m-2 and its last member has j+a<=m-1, giving F>=2 or F>=1, respectively. The last point has F=0. This proves all individual rank bounds, including groups of length one.

For within-group endpoints a<b, H-1=b-a, so E_(j,b)-E_(j,a)=b-a certainly dominates H-1-r. For endpoints in different groups i<j, the legal difference condition E_(j,b)-E_(i,a)>=H-1-r follows from
[
H-1\le j-i+b+1[a<L_i-1],\quad
E_{j,b}-E_{i,a}=j-i+b-a,
]
since a+1[a<L_i-1]<=r for every group of length at most r+1. In the final singleton case the same condition holds trivially. Hence all full legal pair inequalities hold. The stock has exactly M(D,r) points, all t=r.

## 3. Explicit coordinates and general position

Put X_j=4^j, M=4X_m+10 and Q=100(r+1)^2(M+1). Use integer coordinates
[
P_{j,a}=(Q^2X_j+Qa,\ Q^2X_j^2+MQa+a^2).
]
The x-order is group order and then parameter order, since X_{j+1}-X_j>=3 and Q>r. Internal slopes are M+(a+b)/Q, strictly increasing along any triple in a group and larger than all cross slopes.

The base cross slope of groups i<j is X_i+X_j. The perturbed cross slope differs from it by
[
\frac{Q(b-a)(M-X_i-X_j)+(b^2-a^2)}{Q^2(X_j-X_i)+Q(b-a)}.
]
With |b-a|<=r, |b^2-a^2|<=r^2 and X_j-X_i>=3, the magnitude is below 1/100 by the choice of Q. All cross slopes are less than M. A cross slope to target j is strictly greater than every cross slope whose target is less than j because X_j=4X_{j-1} gives a gap exceeding two in the base values; perturbation does not close it.

Every triple within one group is a strict cup. A triple in three distinct groups is also a strict cup by target order. In a triple with exactly two points in one group, one of its two slopes is internal and the other cross, hence distinct. These cases prove global general position. The singleton m=0 case is vacuous.

## 4. Consequences

For uniform r, the maximal weighted mass on this geometric class is exactly M(D,r)2^(-r). In particular r=2 gives N_max=3D+4 and maximal weighted mass 3D/4+1, substantially stronger than the general weighted bound D+1. For any mixed table all of whose costs satisfy 2<=t<=T, the earlier row potential reaches at most 1-2^(-T) on each regular row, yielding W<= (1-2^(-T))D+1.

The replay independently checks 104 parameter pairs D=0,...,12, r=0,...,7; exact integer coordinates; every GP triple and legal pair; actual ranks; minimal D for uniform costs; and complete saturation of all predicted row cells. It is a control, not a premise of the symbolic proof.