# A5 | Dimension of a designated first-step table with exact prescribed Euclidean candidate prices

**Scope and prior result.** Current main `paper/geometric-transversals/chapters/19-incidence.tex` (“Dimension of a first-step table”, R19I) gives the unrestricted incidence-only minimum \(d_0=\max(1,\operatorname{signrank}(B)-1)\) from the augmented sign matrix. `19-native-prices.tex` R19Q includes a two-harmonic equal-unit-price pair-family construction. A5 explicitly distinguishes realizing a table from preserving actual edge prices. This proof addresses the **designated single-source table with separately specified candidate/target labels and prescribed candidate radii**, not all-source constraints or an optimization reduction; targets themselves do not supply extra competing candidate rows in this task. No complexity-class implication.

## 1. At most one extra real dimension, sharp for equal prices

Let A be any realizable finite strict first-step table, fixed source 0, distinct candidate sites q_i and distinct target sites t_j disjoint from candidates/source. Entry positive iff ||q_i-t_j||<||t_j||. Let d_0 be incidence-only minimum defined in main. For prescribed arbitrary positive squared prices c_i (equivalently prescribed lengths sqrt(c_i)), let d_price be the least dimension realizing A with exactly ||q_i||²=c_i. Then
\[
\boxed{d_0\le d_{price}\le d_0+1.}
\]
This additive loss is genuinely necessary even for **four candidates of the same unit price**, not just unequal radial norms or too few distinct sites on a sphere.

**Upper bound.** Invert candidates as in main: v_i=2q_i/||q_i||², acceptance iff v_i·t_j>1. A finite realization may first contract targets slightly to make all negative comparisons strictly negative and keep positives (then tiny perturb to preserve distinct labels, if needed). Set desired inverted radii r_i=2/sqrt(c_i). Pick common lambda>0 so lambda||v_i||<r_i. Lift to
\[
\widetilde v_i=(\lambda v_i,\sqrt{r_i^2-\lambda^2\|v_i\|^2}),\qquad
\widetilde t_j=(t_j/\lambda,0).
\]
Their dot product is unchanged, desired radii exact, invert back q'_i=2 tilde v_i/r_i². Distinctness preserved since first d_0 coordinates of tilde v_i are injective and last coordinate positive, targets are disjoint last-coordinate-zero sites. The lower bound is definitional.

**Sharp example.** In dimension two use inverted vectors
\[
v_0=(30,-18),\ v_1=(37,16),\ v_2=(38,8),\ v_3=(42,13)
\]
and target vectors (18/699,2/699), (22/969,12/969), (72/2544,-32/2544). The strict positive sets are respectively {2,3}, {1,3}, {0,3}; all negative signs strict. Invert to original rational q_i; exact replay checks labels distinct. Dimension one cannot realize three different positive subsets each of cardinality two: positive thresholds on a line always produce a prefix or suffix, hence at most two possibilities of any fixed cardinality. So d_0=2.

At equal unit prices in the plane, every candidate is on the same circle centred at 0. Each strict positive halfplane cuts that circle in a single connected arc (or empty), so any positive two-point subset must consist of two neighbors in the cyclic candidate order. The three specified pairs all contain label3; one label has only two distinct cyclic neighbors, contradiction. Higher dimension is necessary. It is sufficient in 3D with exact rational unit prices by choosing
\[
q_0=(1,0,0),\ q_1=(-3/5,4/5,0),\ q_2=(-3/5,-4/5,0),\ q_3=(0,0,1),
\]
and for each desired pair {i,3} target t=(q_{i,1},q_{i,2},1). Its dots with i,3 are 1>1/2, with the other equatorial candidates <1/2. Thus d_price=3=d_0+1; the obstruction is not due to arithmetic.

## 2. Exact rational prices, rational dimension and conditional bit complexity

Let c_i positive rational. Define rho_i as the least positive number of rational squares summing to c_i, and rho=max rho_i. This same rho_i represents r_i²=4/c_i because a rational vector of norm² c_i scales by 2/c_i to give norm² r_i², and vice versa. By the four-square theorem rho_i<=4 (for a/b, represent integer ab as four squares and divide components by b). Then rational price-preserving minimum obeys
\[
\max(d_0,\rho)\le d_{price,\mathbb Q}\le\max(d_0+1,\rho)\le\max(d_0+1,4).
\]
Consequently if the arithmetic minimum exceeds incidence dimension, it determines rational dimension exactly; otherwise there is at most a one-dimensional geometric excess. For unit prices in particular the rational bound is d_0+1, including the sharp planar obstruction above.

Proof upper: start with the strict real lifted realization, padded to D=max(d_0+1,rho). Each prescribed inverted sphere has a rational point p by definition of rho. Rational points are dense on that sphere: for rational nonzero direction u, the second line/sphere intersection from p is
\[
p-\frac{2(p\cdot u)}{\|u\|^2}u,
\]
rational; approximating the vector from p toward a desired sphere point gives dense rational images. Approximate each lifted candidate by a sufficiently close rational point on **its own exact radius sphere**, and approximate targets rationally; strict finite signs and distinctness survive. Invert rationally. The lower bound follows from incidence and norm arithmetic.

The arithmetic term cannot be dropped even for a one-candidate table in dimension one: prescribed squared price 7 has no rational 3-dimensional realization. If a²+b²+c²=7D² for integral a,b,c,D, dividing out repeated factors two until D odd is forced by mod4. Then RHS is 7 mod8, not a sum of three square residues {0,1,4}. But (2,1,1,1) gives rational norm²7 in four dimensions. Thus dimension four is genuinely necessary for some rationally prescribed prices.

**Conditional input bit bound.** If a strictly signed rational incidence-only witness (v_i,t_j) is supplied with each coordinate numerator/denominator of bit length <=L, price numerator/denominator bits <=P, then the rational lifted realization can be taken with per-coordinate O(d_0 L+P+log(d_0+2)) bits (constant factors absolute, or allow log(number of labels) for simultaneous perturbation). Indeed smallest nonzero dot-product gap >=2^{-O(d_0 L)}, norms <=sqrt(d_0) 2^L, choose lambda a power of two of exponent O(L+P+log d_0) to fit all radii with slack. The extra coordinate initially >=sqrt(3)/2 r_i; preserve it and candidate separation by perturbation precision 2^{-O(d_0 L+P+log d_0)}. Select rational base p on prescribed sphere (using four-square denominators of O(P) bits if D>=4, or any supplied D-square witness), choose its sign such that p·desired point<=0. The direction from p to desired point then has norm >=sqrt(2) r_i; normalize, approximate its coordinates by dyadics with norm error eta. On directions of norm>=1/2 the above rational map has O(r_i) Lipschitz bound; dyadic precision of O(d_0 L+P+log d_0) bits suffices. Formula arithmetic stays within stated bit bound for four-square base point; if D<4 and a rational low-dimensional base witness is supplied with larger bits, add that witness bit length. This is a conditional realization bound, not an algorithm to find minimum signrank or a minimum-dimensional representation. In particular no polynomial bit bound asserted for an arbitrary real sign matrix absent witness.

## 3. Equal unit prices preserve the sparse-table exact dimensions

Main R19I states incidence-only minimum 2k for all subsets of <=k among m>=2k+1 candidates, and 2k+1 when their complements are also required. Both dimensions remain **exact even with unit price at every designated candidate and rational coordinates**, with per-coordinate polynomial-logarithmic bits. This generalizes the two-harmonic equal-price pair construction of R19Q to every sparse subset and its complement.

Take rational unit complex directions u_i=U(i/(m+1)) where U(x)=((1-x²)/(1+x²),2x/(1+x²)). Distinct pair directions satisfy
\[
1-u_i\cdot u_j=\frac{2(i-j)^2/(m+1)^2}{(1+(i/(m+1))^2)(1+(j/(m+1))^2)}\ge \eta_0=1/[2(m+1)^2].
\]
Choose positive rational a_l with sum a_l²=1 (e.g. stereographic rational point from all coordinates 1/(2k), with k=1 direct). Define original candidate
\[
q_i=(a_1 u_i,a_2 u_i^2,\ldots,a_k u_i^k)\in\mathbb R^{2k},
\]
where each complex block is a real pair. Every candidate exactly unit norm.

For S subset with |S|<=k, let
\[
P_S(\theta)=\epsilon-\prod_{i\in S}(1-\cos(\theta-\theta_i)),\qquad
\epsilon=\eta_0^k/2.
\]
At u_j this is strictly positive exactly on S and strictly negative otherwise (positive epsilon, nonmember product >=eta_0^k). It is trig polynomial degree at most k with rational Fourier coefficients because u_i rational. Its constant c_0 is negative: the nonnegative product is \(2^{-|S|}|\prod_{i\in S}(e^{i\theta}-u_i)|^2\), whose average is >=2^{-|S|} by orthogonality and monic leading coefficient (empty case product one). Hence average >epsilon.

Expand P_S=c_0+sum_l (c_l cos(l theta)+d_l sin(l theta)). Set target blocks (c_l,d_l)/(-2a_l c_0). Then exact improvement test from source0 is
\[
2q_j\cdot t_S-1=P_S(\theta_j)/(-c_0).
\]
For both S and complement, append a positive rational constant coordinate a_0 and rescale rational weights so total norm remains one; use original q_i=(a_l u_i^l, a_0) in 2k+1 dimensions. For sign + or -, put harmonic target blocks ±(c_l,d_l)/(2a_l) and last coordinate (1±c_0)/(2a_0), so test equals ±P_S. Distinct target labels corresponding to different sign sets are automatically distinct; empty-set target may initially be source0, and any accidental candidate collision can be removed by a tiny rational target perturbation that keeps the finite strict signs, with **no candidate price change**.

The incidence-only Radon lower bounds from main hold unchanged when unit prices are additionally required: in d<2k, choose d+2 inverted candidates and a Radon partition whose smaller side has <=k labels, impossible to separate as prescribed sparse set. In d=2k for both sparse and complements, choose 2k+1 inverted candidates and origin; Radon partition yields either origin-free side of size <=k as positives or complement of the <=k candidates on side containing origin. Both contradict strict separation, origin always negative. Therefore the constructions achieve exact minimum dimensions.

Bit length: input u_i denominator/numerators O(m²), harmonics up to k have O(k log(m+1)) bits; finite Fourier expansion product denominator and coefficients have same bound and epsilon has O(k log(m+1)) bits. Rational weights a_l have logarithmic bits in k. Reciprocal nonzero c0 and all resulting rational blocks still O(k log(m+1)) bits. Strict signs have margin epsilon divided by a scaling of at most exponential in k times polynomial denominator; perturb targets on a grid with precision 2^{-O(k log(m+1))} to avoid finite label collisions (number of targets <=2 sum binom m j, logarithm O(k log(m+1))). Thus cost preservation holds with the same bit order as incidence-only construction, for specified candidate costs. No requirement on costs of extra target sites as candidate neighbors is made.

## Independent exact controls

A5-prescribed-source-price-dimension-replay.js/-data.json. BigInt rational implementation verifies explicit planar signs and inverted candidate distinctness, rejects all 3 cyclic orders (fix first/reversal) for the sharp four-candidate obstruction, and verifies rational 3D unit-price realization. A separate four-price rational sphere retraction test (prices 1,2,7,3/5) starts from 2D planar witness, uses four-square rational base points and dyadic approximate direction, then exact rational sphere retraction; all prescribed squared lengths and all strict table entries checked exactly (float only for choosing preliminary direction, never accepting signs or costs). Five full sparse+complement banks (m,k)=(3,1),(5,2),(7,3),(9,4),(11,5), 4,092 constructed targets and 42,324 exact strict comparisons; candidate norms exactly one, negative constant checks, and empty-target collision perturbations. These are independent finite controls; proofs cover all positive prices and specified parameters.
