# General perfect q-ary code threshold on Cartesian regular-simplex stock

This generalizes the binary Hamming/Golay and ternary Golay exact external λ-sink translations. It is a finite analytic formula for every perfect code, reducing its all-real-query geometric feasibility to a one-variable maximum. In particular this is not simply a conjecture extrapolated from binary coding.

## Setup

Let alphabet size s≥3, with unit vertices v_0,...,v_{s−1} of a regular (s−1)-simplex centered at 0, pair dot products −1/(s−1). Form the stock of all normalized d-fold products of these vertices in R^{(s−1)d}, source 0. For λ>1 use δ=1−λ^{-2} and the same original external λ-sink property. Let S be any perfect s-ary t-error-correcting code (possibly nonlinear) of length d with 1≤t<d, interpreted as selected product vertices. For unit direction, all target scores reduce coordinatewise. At a corner direction, Hamming distance j gives dot product 1−sj/[(s−1)d]. Thus the corner necessary covering radius is floor[(s−1)d(1−λ^{-1})/(2s)]. If this equals t, perfect-code cardinality \(s^d/\sum_{j=0}^t C(d,j)(s−1)^j\) is a lower degree bound; equality forces a perfect t-code. The formula below gives its exact all-query admissibility threshold, independently of the code's linearity or other special structure.

## Exact formula

For each k=1,...,t let n_0=d−k, L=2t−k+1, B=s−1, A=s−2. Define

c=L/(B n_0),
m_max=L/(B n_0+L),
m_0=k/(B d),
m_1=2L/[2B n_0+kA+sL],
D=2B n_0+kA.

Define a scalar function Q_min(m) on 0≤m≤m_max as follows:

- For 0≤m≤m_0, Q_min=1/[sB d].
- For m_0≤m≤m_1,
  Q_min = (2/(sD)) [1−s m+(s B d/(2k))m²].
- For m_1≤m≤m_max, set Y=m/c, X=m, Z=1−X−Y, and
  Q_min = X²/k+Z²/[k(s−2)]−(X+Z)²/(ks)+Y²/[s(s−1)n_0].

The intervals meet continuously. If a bound is outside [0,m_max], ignore the empty interval (under the stated k≤t<d and perfect-code local design, m_0≤m_1≤m_max by the calculations below).

Define g_s(m)=4s m(1−s m) for 0≤m≤1/(2s), and g_s(m)=1 for m≥1/(2s). Then the exact critical δ for a perfect s-ary t-code is

**δ_* = max_{1≤k≤t} max_{0≤m≤m_max} g_s(m)/(s(s−1)d Q_min(m)).**

The code is admissible iff δ≥δ_*, equality included. Since Q_min is nondecreasing with m (the constraints strengthen), the inner max can be restricted to m≤min(m_max,1/(2s)), unless m_0 is already beyond that threshold, in which case δ_*=1 for that k and no finite λ admits the perfect code. This formula uses at most a few rational quadratic branches; maximizing each rational function reduces to endpoints and at most quadratic derivative roots. Therefore the threshold is explicitly algebraic in fixed integers s,t,d and is not an approximation bound. The binary case s=2 is handled separately by the simpler two-group weights in golay-steiner-plateau.md (the Z term is absent).

## Proof

For a maximizing source sign corner x, at each coordinate i let \(a_{i,j}≥0\) be the score loss of choosing each of the s−1 other labels relative to x_i. Every such nonnegative vector is realizable by a real direction in that simplex's coordinate span: its vertex differences from x_i are linearly independent. The per-coordinate scores sum to zero, so the maximum coordinate score is w_i/s where w_i=sum_j a_{i,j}. The regular simplex tight frame gives sum of squared scores =s/(s−1) times the query coordinate norm squared. Expressing the scores through their losses, the resulting norm squared is (s−1)/s times [sum_j a_{i,j}²−w_i²/s]. Thus after normalizing total loss W=sum_i w_i to 1, the full product-unit support obeys

h²=1/[s(s−1)d Q],
Q=sum_i[sum_j a_{i,j}²−w_i²/s].

If the minimum normalized selected mismatch loss is z, then h_S/h=1−s z. The exact radial criterion is δ≥h²g_s(z), including inactivity when δ≥h² and the endpoint z=1/(2s). The function g_s is nondecreasing, constant beyond this endpoint. If x itself is selected, z=0 and the direction is already covered.

For a non-code x of leader distance k, let I be its k differing coordinates. The labeled local design lemma in ternary-golay-simplex-plateau.md applies verbatim to any s-ary alphabet: every ℓ=t−k+1 outside labeled-coordinate subset is contained in exactly one selected outside labeled L-block. Therefore, if X is the total weight of the k distinguished leader alternatives, Z the total weights of the other (s−2) alternatives per inside coordinate and Y the total weights of all outside alternatives, the least cost z is bounded by

z≤m=min(X, L Y/[(s−1)(d−k)]) = min(X,cY).

Convexity of each per-coordinate positive-definite quadratic and averaging inside coordinate/label symmetries and outside coordinate/label symmetries give exactly

Q≥ X²/k+Z²/[k(s−2)]−(X+Z)²/(ks)+Y²/[s(s−1)n_0].

For balanced weights in these three groups equality holds. The actual mismatch bound also becomes equality there: the leader costs X, each outside design block costs cY, while any other codeword has at least L outside changes by the minimum-distance argument, so cannot cost less than cY (all inside weights nonnegative). Thus the exact maximal δ in a leader-distance-k sign cone is the max of g_s(min(X,cY))/(sB d Q(X,Z,Y)) over X,Y,Z≥0 with sum one.

For fixed m∈[0,m_max], minimize Q over X≥m, Y≥m/c, Z=1−X−Y≥0. Taking maxima over m is exact: any actual groups define such an m, and a minimizing group with min(X,cY)≥m gives actual g_s at least g_s(m). The global all-weights uniform configuration has X=m_0, Z=A m_0 and Y=n_0/d; it is feasible for m≤m_0 and minimizes Q=1/(sB d), as also follows from maximum support≤1. For m≥m_0 the minimizing groups are

X=m,
Y=max(Y_0,m/c),   Y_0=(2−s m) B n_0/D,
Z=1−m−Y.

Indeed at fixed X=m differentiation in Y gives this unconstrained Y_0. The corresponding Z_0=A[k+(B n_0−k)m]/D≤A m for m≥m_0, because k≤Bd m; if the outside lower bound is active Z is even smaller. The derivative with respect to X at fixed Y is 2[k^{-1}][X−Z/A]≥0 at the proposed solution. The derivative in Y is zero in its unconstrained branch and nonnegative at the larger active lower bound. Q is a convex quadratic on the group simplex, so these signs and feasibility prove global minimum. Y_0≤1−m; if m is very large with Y_0 negative, the active positive Y bound still gives the stated solution. The first crossing Y_0=m/c is exactly m_1, with m_0≤m_1≤m_max (L≥k and s≥3). Substitution gives the displayed Q_min branches.

All leader distances k=1,...,t occur by changing k coordinates of any fixed codeword; perfectness makes that codeword their unique radius-t leader. Thus maximization over k is exact. Finally the original radial support condition has closed threshold at δ_* because bad q use a strict inequality, so equality is admissible.

## Implications

This gives a general exact bridge from q-ary perfect codes and their local labeled Steiner systems to the actual external λ-sink degree on regular simplex products. Whenever the radius-t corner volume bound is active and δ_*(s,d,t) lies within that Hamming-radius interval, it is a sharp finite plateau: the volume lower is reached iff δ≥δ_* (existence of a perfect code of those parameters assumed/established). Even when δ_* is outside that interval, it determines the precise feasibility threshold of every such perfect code, not merely a sufficient covering direction. No classification of perfect codes, high-dimensional unrestricted spherical-code extremality, or weighted production ANN behavior is claimed.

The separate ternary Golay proof specializes this formula at s=3,d=11,t=2, finds δ_*=6√23/[11(46−9√23)], and certifies actual code existence and local labeled designs exactly. The general Hamming and Golay binary results follow from their s=2 two-group version.
