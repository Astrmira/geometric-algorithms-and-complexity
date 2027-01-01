# Sharp high-minimum-cost asymptotics for actual cap-bounded weighted tables

Let B>=2 be an actual global cap edge-rank bound, D>=0 arbitrary, r>=0 a lower bound on all integer costs t_i. Let W_max(D,r,B) denote the supremum of sum 2^(-t_i) over actual legal GP planar tables under these restrictions. The sharp recursive separated lower construction from the general cap-rank count note gives
[
W_{max}\ge 2^{-r}\left[D S_{B-1}(r)+S_B(r)\right],
\qquad S_k(r)=\sum_{j=0}^{\min(k,r)}\binom rj.
]
For unrestricted actual stocks we prove
[
W_{max}\le D A_{B,r}+T_{B,r},
]
[
A_{B,r}=\sum_{h\ge0}\binom{h+B-2}{B-2}2^{-\max(r,h)},\qquad
T_{B,r}=2^{-r}+\sum_{h\ge0}\binom{h+B-1}{B-1}2^{-\max(r,h+1)}.
]
Consequently for fixed B and r→infinity, uniformly over every D>=0,
[
W_{max}(D,r,B)=2^{-r}\left(\frac{D r^{B-1}}{(B-1)!}+\frac{r^B}{B!}\right)(1+O_B(1/r)).
]
In fact the same formula holds with relative error O(B^2/r) whenever B=o(sqrt(r)), uniformly over that growing B regime and over D. The analogous cardinality maximum under upper-bounded costs t_i<=r (or with uniform t_i=r) has the same expression without 2^(-r). For B=1 the all-cup class is already exactly covered by the separated-column proof. These statements do not solve the low-cost general ETV/ES conjecture or the conjectured exact finite-(D,r,B) envelope.

## 1. Exact weighted upper by vector cells
Use the injected nondecreasing type-score vector y_i^1,...,y_i^B=e_i from the general cap-vector proof, with s_i=e_i-t_i. Its properties require only genuine cap bound and the full legal rank inequalities (indeed U alone suffices for this step). Each coordinate is nonnegative, each is at least s_i, and every two point vectors differ by a strictly increasing coordinate across their actual edge.

For a regular row y_i^1=y<D, fix e_i=y+h with h>=0. The intermediate B-2 coordinates form a nondecreasing list in [y,y+h], so at most binom(h+B-2,B-2) point vectors exist in this row and column. Moreover t_i=e_i-s_i>=h and t_i>=r. The total row mass is at most A_(B,r). There are D such rows.

For every nonlast tail point y_i^1>=D, write e_i=D+h. Since v_i>=1, s_i<=D-1 and thus t_i>=h+1. The first B-1 coordinates form a nondecreasing list in [D,D+h], so the number of possible vectors at fixed h is at most binom(h+B-1,B-1). Each weight is at most 2^(-max(r,h+1)). The actual last point, if a tail point, costs at least r and contributes at most 2^(-r); if regular it was already counted in the row sum. This proves the exact-series upper. It does not use the unproved low-cost row compensation.

## 2. Uniform asymptotic estimates
Split the regular series into h<=r and h>r. The first part equals
[
2^{-r}\binom{r+B-1}{B-1}
]
by hockey-stick. The geometric remainder is O_B(2^(-r)r^(B-2)). For the tail series split at h<r and h>=r. The first part equals 2^(-r) binom(r+B-1,B), the remainder plus last-point term is O_B(2^(-r)r^(B-1)). Thus for fixed B the exact upper and lower recursive construction have the same leading terms and total relative error O_B(1/r), independent of D. The lower leading denominator is positive for all D>=0,r>0, and the errors are linear in D with one lower power of r in each contribution.

For the claimed slowly growing B, assume eventually B<=r/2. The ratios of successive terms in either geometric remainder are at most (1+B/r)/2, hence bounded away from one. The regular tail relative to its main binomial is O(B/r), by the ratio binom(r+B-1,B-2)/binom(r+B-1,B-1)=(B-1)/(r+1), and likewise the tail remainder relative to its main binomial is O(B/r). The additional last point is harmless. For k=B-1 or B,
[
\binom{r+B-1}{k}=\frac{r^k}{k!}\exp(O(B^2/r)),
\qquad
S_k(r)=\frac{r^k}{k!}\exp(O(B^2/r)).
]
The first estimate is a finite product of k terms each with relative perturbation O(B/r). For the second, binom(r,k) has the analogous product estimate, while the smaller binomial terms sum to a relative O(B/r) by their consecutive ratios k/(r-k+1). When B=o(sqrt(r)) the exponential errors become 1+O(B^2/r). Uniformity in D follows by applying these relative estimates separately to the nonnegative prefix and tail contributions.

For the cardinality version, the lower construction is D S_(B-1)(r)+S_B(r). The coarse vector upper is D binom(r+B-1,B-1)+binom(r+B-1,B)+1 (the refined fixed-e upper may be smaller), with exactly the same asymptotic estimates. No property of maximizing mixed tables beyond t<=r is needed.

## 3. Exact finite evaluation and controls
The infinite sums can be evaluated as exact dyadic rational coefficients via the binomial generating function sum_h binom(h+k,k)2^(-h)=2^(k+1). In particular 2^r A and 2^r T are integers; subtracting the finite early sums gives the displayed coefficients without truncation. The attached native control checks the weighted upper on 22,365 legal random tables on 2,600 real GP stocks (actual cap bounds through eight), and computes 88 exact coefficient/lower comparison cases B=2..12 and r=5..1000. For illustration, at B=3,r=1000 the upper/lower prefix coefficient ratio is about 1.004002 and tail ratio 1.006012; at B=10,r=1000 they are about 1.08424 and 1.09408. These checks support the formula but its asymptotic proof is symbolic.
