# A5 sharp logarithmic sphere transfer can be smooth and quantitatively bi-Lipschitz for the truncated angular metric

## Theorem

Fix d>=2, 0<alpha<pi/3, a=cos(alpha), delta=sqrt(2-2a), r=delta/3. The continuous logarithmic exact threshold transfer of the preceding A5-sphere-threshold-logarithmic-continuous-transfer can be strengthened to a smooth embedding Phi:S^{d-1}->S^{D-1} with

    D=O_d(1+log(1/alpha)),
    sign(Phi(x)·Phi(y)-1/2)=sign(x·y-a) for all x,y,
    c_d min(1,||x-y||/r) <= ||Phi(x)-Phi(y)||
                           <= C_d min(1,||x-y||/r).

In particular the differential has all tangent singular values between c_d/r and C_d/r. The image is a smooth embedded sphere; no piecewise or nonsmooth construction is necessary even though the rotationally invariant kernel subclass needs polynomial dimension d>=3. The metric is the chord metric truncated at scale r, not the globally untruncated metric amplified by 1/r (which a unit sphere of bounded diameter could not realize). The dimension lower bound from the previous packing argument still applies and matches the upper. Constants depend only on d.

## 1. Two modifications to the preceding construction

Use exactly the previous maximal r/2-separated unit centers, adjacency radius delta+2r, bounded degree Delta>=1 and active count M=Delta+1. Instead of squared-chord hats use a smooth nonnegative bump

    f(s)=exp(-1/(1-s)) for s<1, and 0 for s>=1,
    w_i(x)= f(||x-c_i||^2/r^2)/sum_j f(||x-c_j||^2/r^2).

On the nonnegative domain s>=0 relevant here this is C-infinity including the flat zero boundary. The denominator is at least f(1/4)=exp(-4/3) by net coverage, so the weights are smooth everywhere. The active patch set (positive weight), overlap and adjacency properties are precisely those of the previous proof.

Keep eta=1/(8Delta), beta=eta/4, b0=1/2-eta, shared incident edge block V(x)=(sqrt(eta-beta a),sqrt(beta)x), v0=||V||^2. Keep the positive scalar c(x) defined by exact unit norm completion in that proof. Modify only the private block P_i at a patch:

    U_i(x)=(1,(x-c_i)/r)/sqrt(1+||x-c_i||^2/r^2),
    private feature = c(x) U_i(x).

The block still has dimension d+1 and exact norm c(x). U_i is smooth globally, and for two points both active in patch i, its dot is strictly positive because both tail parameters (x-c_i)/r,(y-c_i)/r have norm strictly below one, making the numerator 1+tail_x·tail_y positive.

Apply the identical conflict-color low-coherence sign-code compression, with block tensor dimension d+1, and compose the weighted sum with global sqrt(b0). Since every block norm is unchanged, all norm and nonadjacent patch-pair Cauchy bounds remain unchanged, including the error proportional to the total nonadjacent pair weight. For distinct adjacent patch labels, still exactly one shared block and no common private block, so the local cross dot remains v(x,y)=eta+beta(x·y-a). For one identical active patch label, the local dot is now deg(i)v(x,y)+c(x)c(y)U_i(x)·U_i(y)>=v(x,y) whenever x,y be near enough to share this patch. Such a pair necessarily satisfies strict true comparison. All active pairs at a threshold tie are distinct adjacent labels; all missed comparisons have disjoint support labels. Thus every exact comparison sign and every equality from the previous proof is preserved WITHOUT change in argument or dimension order. All features are smooth, including c since its radicand is uniformly positive.

## 2. Uniform lower truncated-distance bound

For ||x-y||<=delta all distinct blocks in the complete used support union are conflicting, so squared distances between the compressed maps are exactly those in the uncompressed block representation. In particular the squared distance is at least the sum of the squared differences in all private blocks.

Write a_i=w_i(x)c(x), b_i=w_i(y)c(y), s=sum_i a_i b_i. These are nonnegative, with

    sum_i a_i^2 = 1-b0-L(x) >= 11/32 = k0,
    sum_i b_i^2 >= k0.

Indeed L<=Delta*v0<=5/32 and 1-b0>=1/2. For two unit private directions the exact identity is

    ||a_i U_i(x)-b_i U_i(y)||^2
       = (a_i-b_i)^2+a_i b_i ||U_i(x)-U_i(y)||^2.

If s<=k0/2, the squared difference of coefficient vectors is at least 2k0-2s>=k0, proving constant separation.

Otherwise shared active labels carry product weight s>k0/2. For each such patch, both first coordinates of U_i are >1/sqrt(2). Recovering the original tail by dividing by the first coordinate gives

    ||(x-c_i)/r-(y-c_i)/r||
       <= (sqrt(2)+2) ||U_i(x)-U_i(y)||
       < 4 ||U_i(x)-U_i(y)||.

This follows from the difference-of-ratios triangle inequality, the unit upper bounds on the tails, and both first-coordinate reciprocals <=sqrt(2). The second term of the identity, summed, is therefore at least s||x-y||^2/(16r^2)>k0||x-y||^2/(32r^2). Combining both cases yields the explicit universal lower squared-distance bound

    ||Phi(x)-Phi(y)||^2 >= (11/1024) min(1,||x-y||^2/r^2)

for every pair with separation <=delta. If separation>=delta then exact threshold preservation gives Phi(x)·Phi(y)<=1/2 and distance>=1, proving the same bound for all pairs. In particular injectivity follows, independently of the block-recovery proof in the earlier construction.

## 3. Upper bound by smooth derivative, uniformly in alpha

For s>=0 the derivative of f(s) is uniformly bounded, as it is flat near 1 and finite away from 1. At an active x, the derivative of ||x-c_i||^2/r^2 along a unit tangent vector has absolute value <=2/r; inactive hats and their derivatives vanish, including at their boundary. The positive denominator is at least exp(-4/3), and at most M hats are active. The quotient rule thus bounds both individual weight derivatives and their sum of absolute values by C_d/r.

The local energy L(x)=v0 sum_{ij}(w_i+w_j)^2 has derivative bounded by C_d/r because only edges incident with an active label can contribute, their number is <=M Delta, and v0,weights are bounded. The denominator sum_i w_i^2 of c^2 is >=1/M and has derivative O_d(1/r). The radicand is bounded above and below by positive constants depending only on d. Hence |Dc|=O_d(1/r).

The normalized vector U_i(x) is obtained by normalizing (1,(x-c_i)/r), whose norm is >=1. Its derivative has operator norm <=1/r. The shared V derivative is bounded by sqrt(beta), and local vectors have uniformly bounded norm and derivative O_d(1/r) because each patch uses at most Delta+1 orthogonal blocks. The product-rule triangle bound on the weighted sum now gives ||D Phi||<=C_d/r everywhere. Integration along a shortest spherical arc (whose length is at most pi/2 times chord distance) proves an upper Lipschitz bound by C'_d||x-y||/r. Unit norm gives the separate upper bound 2, and taking the smaller proves the displayed truncated metric upper bound. The lower bound of section 2 applied to small tangent motion gives ||D Phi(x) v||>=sqrt(11/1024)||v||/r. Thus Phi is an immersion and a smooth injective map of the compact sphere into Euclidean space; its inverse to its image is continuous by compactness, so it is a smooth embedding.

## 4. Independent exact metric and table controls

The companion replay extends the exact rational block checker, with actual private feature U_i(x) and squared polynomial hat weight (the square of positive r^2-distance^2). This gives rational weight coefficients; the proof of smoothness instead uses the explicit C-infinity bump above, where the pointwise metric and comparison arguments are unchanged and the uniform derivative is separately established in section 3. The finite control checks genuine rational/radical private embeddings, not the simpler constant private block of the prior replay.

For edge-private and private-private dot products, it computes all rational inner products and outward square-root intervals at denominator 2^100. It verifies norm exactly, every patch conflict, actual code coherence, all exact ties, strict sides, the proportional far leakage interval, and independently the lower metric inequality 11/1024 times the clipped squared chord ratio using the upper interval on the actual dot. It also reports the observed min and max ratio of actual squared image distance to clipped squared chord distance, with outward rounded bounds; these are empirical finite controls, not the general upper proof.

Six banks (d=3,4 and a=15/17,63/65,255/257), 444 real rational directional sites, 408 centers, 2,422 blocks, 565,551 code pair tests, 196,621 conflict exact-zero checks, 984 direct Walsh tests, 444 exact norms. All 16,254 genuine geometric unordered comparisons pass: 1,502 strict near, 14,732 strict far, and 20 exact ties. All 16,254 lower metric certificates pass; observed conservative minimum clip ratio >=0.370591185 and maximum <=2.156295176 across the banks. These numerical ratios are on squared distances. There are 666 shared-patch near pairs, 836 disjoint-patch near pairs, 868 mixed-adjacency far pairs, 5,322 positive and 7,598 negative far leak cases. The explicit logarithmic dimension argument remains the prior sign-code proof; this finite checker uses exact small-coherence Walsh frames, not a claim of numerical compression at these sizes.

Run node A5-smooth-stable-sphere-threshold-transfer-replay.js and compare the JSON to the data file.
