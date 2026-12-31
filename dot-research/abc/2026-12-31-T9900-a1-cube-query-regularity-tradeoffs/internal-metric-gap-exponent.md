# Internal cube targets: the metric gap contraction still has an exact exponential edge cost

This supplements the internal-target rank-halving O(d log d) graph. On the SAME binary cube and the SAME internal targets, changing the notion of per-hop progress from number-of-closer-sites rank to squared-distance gap produces an exponential separation.

## Theorem

Let P={−1,+1}^d and queries restricted to actual stored vertices. Fix τ∈(0,1), b=1−τ. Require every source p not equal to target q to have a neighbor y with squared-distance gap to nearest (here the exact target is itself, so nearest distance zero) strictly smaller than b times the source squared distance. The weak version uses ≤. Let L_d^{site}(b) be the minimum number of outgoing flip masks in an internal-query library. Then weak and strict variants have the same rate

**lim_{d→∞} log₂ L_d^{site}(b)/d = max_{0≤a≤1/(1+b)} [H(a)−H(ba)].**

Here H is the binary entropy, continuous at endpoints. This positive rate applies to every source by mask symmetry. For \(b=1/2\), i.e. removing half the current squared-distance gap, the maximizing a=1−1/√2 and the rate is log₂((1+√2)/2)=0.271553303... . The full arbitrary-real-query half-gap rate in the prior theorem is log₂(5/4)=0.32192809..., whereas the internal rank-halving degree can be only O(d log d). Total directed edges multiply each source rate by n=2^d. This is an exact semantic contrast, not a lower bound for general internal nearest-neighbor algorithms or mere logarithmic hops.

## Model as relative Hamming-ball covering on all target weight layers

Identify each internal target q by the nonempty flip mask M relating it to its source p. Let |M|=k. Squared Euclidean source distance is 4k; a candidate mask F leaves squared target distance 4|M△F|. Thus it is acceptable iff |M△F|<b k (or ≤ in the weak form). A single library must cover every nonempty M by such a relative-radius Hamming ball around some selected F. Binary coordinate symmetry means an identical library can be used at every source.

## Lower bound

For a given k, each candidate F covers at most V_d(bk)=sum_{j≤floor(bk)} C(d,j) masks of weight k, since its entire Hamming ball contains no more masks than this. Therefore the number of candidates is at least C(d,k)/V_d(bk). For k/d→a with 0<a≤1/(1+b), its radius fraction ba≤min(a,1−a)≤1/2. The standard binomial entropy estimate gives exponent H(a)−H(ba) (this upper estimate on covered masks applies also to strict radius). Taking every fixed a gives the stated maximal lower exponent, endpoint cases by continuity.

## Upper bound by an explicit joint type (binary rate-distortion geometry)

Fix a limiting weight fraction 0<a<1/(1+b). Choose any b'∈(0,b) and distortion D'=b'a, so 0<D'<min(a,1−a). Let

r=(a−D')/(1−2D') ∈ (0,1).

The binary joint type where the candidate coordinate has Bernoulli marginal r and an independent flip of probability D' produces the target coordinate has target marginal D'+r(1−2D')=a. It has false-positive fraction rD' and false-negative fraction (1−r)D'. Consequently for finite d and k/d→a choose candidate cardinality j/d→r and nonnegative integral false-positive/negative counts f_+,f_- with f_+/d→rD', f_-/d→(1−r)D' and j−f_++f_-=k. For example round j near r d and f_+ near rD' d and then define f_- by the equality; the limiting proportions are strictly interior, so all feasibility bounds hold for large d. The total distortion tends to D'd, strictly smaller than b k because b'<b.

For every fixed candidate of size j, the exact number of targets in this joint type is C(j,f_+) C(d−j,f_-), with exponent rH(D')+(1−r)H(D')=H(D'). By symmetry of coordinate permutations, a uniformly random size-j candidate covers a fixed weight-k target with probability at least this count divided by C(d,k). Draw O(d) times its reciprocal random size-j masks and union bound over all targets of that layer; some library of that size covers the layer strictly within radius. Its exponent is at most H(a)−H(D'). Let b' rise to b, giving upper exponent H(a)−H(ba) for this limiting a. This is the usual binary backward-channel entropy construction, here given explicitly by a finite joint type rather than an assumed stochastic query model.

At limiting a=1/(1+b), the same strict b'<b gives D'<1−a so the joint-type construction applies along every approaching sequence; then let b'↑b to obtain exponent zero since H(ba)=H(a). For a strictly above 1/(1+b), the full all-bit mask F=[d] covers every target of that layer strictly for all large d because d−k<b k. At limiting a=0 or1, simply buying every target of that layer costs subexponentially many masks. Thus every sequence of layer weights has limsup per-layer exponent bounded by the stated maximum. Taking the maximal layer at each d and a convergent subsequence of k/d proves the uniform bound; union the at most d layers, only a polynomial overhead. The strict upper matches the weak lower, proving the same exponent for both conventions. No claim of an efficiently constructible library is needed for this cardinality theorem.

## Unique optimum and the half-gap example

For 0<b<1, the objective H(a)−H(ba) is strictly concave on the interval's interior:
its second derivative equals (b−1)/[ln(2)·a(1−a)(1−ba)]<0. The derivative tends to +∞ as a↓0, and is negative at a=1/2 because H'(1/2)=0 and H'(b/2)>0. Thus the unique optimum lies in (0,1/2) and solves H'(a)=bH'(ba).

For b=1/2 this equation is ((1−a)/a)^2=(2−a)/a, hence a=1−1/√2. Put s=1/√2, so (1−s)(1+s)=s²; direct entropy simplification gives H(1−s)−H((1−s)/2)=log₂((1+s)/(2s))=log₂((1+√2)/2). This is strictly between zero and the arbitrary-query rate log₂(5/4).

Thus one should not conflate internal target rank-progress and internal target metric-progress experiments. The same graph topology and same exact nearest target class can have completely different required edge cardinality depending solely on what every step is required to accomplish.
