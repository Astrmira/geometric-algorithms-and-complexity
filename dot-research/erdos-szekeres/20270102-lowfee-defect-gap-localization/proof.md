# Fee-zero/one deficiency localizes every higher-fee point

Use actual GP, legal labels, S_i=D−F_i, and low subset L of t∈{0,1}, with all ranks evaluated in the full point set. Assume L nonempty. As in the saturation rigidity note, the N=1 stretch formula (2) and M(2)=2 give the coefficient inequality
z_a=n_1(a)+n_0(a)+n_0(a−1)≤w_a,
with w_0=w_(D+1)=1 and interior w_a=2. Let B={a:z_a<w_a} be defective bins, and δ=D+1−W_L. Then ∑(w_a−z_a)=2δ, |B|≤2δ.

## Theorem

Every actual x-gap containing one or more points outside L is incident to a defective bin in the following precise sense:

* Exterior first/last gap: respectively 0∈B or D+1∈B.
* Interior gap with consecutive low labels e=E_i and f=E_j: f≥e+1. If f=e+1 then e∈B or f∈B. If f≥e+2, every strictly intermediate bin belongs to B.
* At most 2|B| distinct gaps contain points outside L (including both exterior gaps).

Proof. For i<j low, E_j≥E_i+1−t_i by H_ij≥2, hence low E nondecreases and each level has at most one fee-zero point, occurring last. There are at most two low points at any level by the coefficient inequality. If h lies strictly between consecutive low i,j, then H_ij≥3 via triangle i,h,j; hence f−(e−t_i)≥2, implying f≥e+1. If f≥e+2, there is no low E in the intermediate range, and z_(e+1)=n_0(e)≤1 whereas w_(e+1)=2; each further strictly intermediate coefficient is zero. All these bins are indeed interior because f≤D+1.

If f=e+1, necessarily t_i=1 and n_0(e)=0, as i is last at its level. Suppose both e,f are nondefective. When e≥1 saturation at e supplies preceding k with S_k=e−1: it is either the other fee-one point at e, or the fee-zero point at e−1. When f≤D saturation at f supplies successor j1 with E_j1=e+1. If both exist, actual ES(4)=5 applied to k,i,h,j,j1 gives convex4 having endpoints in {k,i} and {j,j1}; their margin is exactly 2, impossible. If e=0 and f≤D, E_j=E_j1=1 forces the four i,h,j,j1 to be a cap, still impossible by margin 2. If e≥1 and f=D+1, F_k=F_i=1 forces the four k,i,h,j to be a cup, likewise impossible. If both boundaries hold (D=0), triangle i,h,j cannot turn either way because F_i=E_j=1. If h is exterior then saturation at 0 gives a first point with E=0, or saturation at D+1 gives a last point with F=0, contradicted by the true rank from/to h.

For the gap count, fix a defective integer m. The only adjacent-level interior gaps it can certify have labels (m−1,m) or (m,m+1), at most one of each since E nondecreases. If a strictly spanning gap e<m<f exists it is unique and no point has E=m, so neither adjacent-level gap exists. The exterior first gap can occur only for m=0 and then there is at most one adjacent-level gap (0,1); the exterior final gap can occur only for m=D+1 and likewise at most one (D,D+1). Thus each bin certifies at most two gaps; assigning one available defective bin to each occupied gap proves the count. ∎

## Corollaries

If W_L=D+1−1/2, there is exactly one defective bin m with deficit 1. All high-fee points are in at most two actual gaps. If a strictly spanning gap occurs, its low levels must be m−1,m+1 since all intermediate bins are defective, and it is the sole occupied gap (outside points cannot be exterior in this case). Otherwise all occupied gaps have endpoints at levels m−1,m or m,m+1, with possible exterior when m is 0 or D+1. No other gap can contain a high point. General deficit δ permits at most 4δ occupied gaps, independently of D, size, or high fees.

These are necessary conditions, not sufficient mass bounds of the individual pockets. In particular, no claim of a universal weighted theorem for arbitrary mass of high points when δ=1/2.

## Native exact replay

96 integer GP stocks; 341,904 proper nonempty low subset/fee assignments. Minimal D and low E labels computed using the full actual ranks (not ranks recomputed in the substock). Verified 708,480 occupied actual gaps, 877 single-defect tables, including 1 with two occupied gaps; seed 123→3443043024. Every condition and gap count matched. Analysis proves the result independently.
