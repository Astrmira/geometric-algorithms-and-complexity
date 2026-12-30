# Dense virtual policy rechart: exact moments even after any small coordinate conditioning

**Date:** 2026-12-29. Addendum to the actual regular LDGM code, positive exact-one XOR compiler, and type-preserving high-girth moment boundary. This is solely a limitation of coordinate pin queries in ONE supplied dense virtual policy chart. No arbitrary affine conditioning, actual source-coordinate conditioning, raw chart or algorithm lower bound.

## 1. Rechart and support-spreading existence

Retain the companion actual YES and fixed-gap NO pair with generator B:GF2^n→GF2^{m}, m=2n, dual minimum distance >alpha n, and far coset offset a. The actual physical word for a policy input x is the previous canonical odd backfill. Replace its parameter by an invertible linear rechart x=T u, T∈GL(n,2). This does not modify either physical inventory or any set of canonical physical words. Uniform u gives uniform x. The transformed output readout is B T u (YES) or B T u+a (NO).

For every nonempty output subset S, let h_S=B^T 1_S. If |S|<=alpha n then h_S is nonzero by dual distance. A uniformly random invertible T maps each fixed nonzero h_S through T^T to a uniform nonzero vector in GF2^n; this follows from transitivity of GL and equal stabilizer sizes, without claiming independence across S. Thus probability wt(T^T h_S)<=b n is at most the small Hamming ball volume divided by 2^n−1. For any fixed a_0,b>0 with a_0<alpha and

  2 h_2(a_0/2)+h_2(b)<1,

a union bound over 1<=|S|<=a_0 n gives failure probability bounded by a polynomial times 2^{n(2h_2(a_0/2)+h_2(b)−1)}, tending exponentially to zero. Such constants exist by choosing both small. Therefore one invertible rechart simultaneously satisfies

  wt(T^T B^T 1_S)>b n for every nonempty |S|<=a_0 n.

No algorithmic acquisition of this rechart from arbitrary raw instances is asserted. It can be supplied, sampled uniformly with high probability on the constructed family, or chosen for an explicit mathematical control. The chart coordinates are virtual u bits, NOT actual input material coordinates x.

## 2. Conditioned profile law and scope

Fix any subset P of at most b n virtual coordinate axes u, and any concrete assignment of those bits. The remaining free coordinates form an independent uniform binary product. For any output subset S of at most a_0 n coordinates, its transformed linear readout restricted to the free coordinates has full row rank. If not, a nonzero combination of those output rows would vanish on all free axes, implying its linear normal is supported entirely on P, contradicting the support-spreading property. Thus the output projection is uniform on GF2^S under this fixed-coordinate law, irrespective of the pinned values. Adding the far coset offset preserves uniformity. The YES and NO canonical policy charts therefore have exactly the same unconditioned and conditioned joint output profile counts and all polynomial risk moments of degree <=a_0 n after ANY such coordinate pins.

The statement includes adaptive coordinate-pin queries whose choices depend only on previous such moment responses: all admissible queried replies are identical for the pair. This assertion concerns a restricted oracle observing those moments, not the input matrices themselves. The actual matrices and code descriptions differ, and a solver may inspect them. Arbitrary affine pins are not bounded by this argument: pinning the dense affine output normal itself reveals the relevant offset bit. Likewise pinning the actual three source input bits of one check can reveal it. There is no claim about high-degree moments, raw chart sampling, legal trimming, or more than the bounded number of virtual coordinate pins.

Under the same prior type-preserving polynomial logarithmic-girth lifts, every canonical backfill repeats its original row counts; conditioned output moments transfer exactly under the virtual chart u and repeated penalty owners. The fixed-gap NO for all physical legal words remains from the separate accepted lift. Thus both the permissible moment degree and permissible virtual coordinate pin count are positive polynomial powers of final high-girth size. The underlying decoded system is affine over GF2 and easy by Gaussian elimination.

## 3. Independent finite controls on the previous actual inventories

For the previous n=6,8,10 and m=12,16,20 actual YES/NO code carriers, generated invertible binary matrices by selecting independent rows with a fixed pseudorandom seed and verified their rank. Accepted the first satisfying the finite target thresholds: output combination sizes one for n=6 and two for n=8,10; at most one pinned virtual coordinate in each case. All selected transformed output combinations had minimum support size two. Search used respectively 2, 209, and 2 proposed invertible matrices.

The exact transforms, represented as row bit masks in increasing row order, were

  n6: [47,1,32,38,50,36]
  n8: [12,62,16,182,193,235,74,229]
  n10: [580,77,101,973,147,110,1016,365,765,148].

For every allowed pinned coordinate set and both assignments (or empty pin), and every allowed nonempty output subset, independently enumerated all remaining virtual policies. Across 51 total pinned profile conditions, 6,878 rank/profile comparisons, 25,816 attainable projected profile counts and 2,684,160 concrete policy evaluations, all YES/NO counts agreed exactly with the uniform law on the selected output bits. This is a finite reparameterization replay of the prior literal physical policy backfill; it does not claim finite linear pin fractions or moment fractions from these small controls. The linear-fraction asymptotic property follows from the random GL union-bound proof.

**Conclusion:** the companion YES/fixed-gap NO physical carrier can defeat even a small-virtual-coordinate-conditioned low-moment oracle on a specified chart. The coordinate restriction is essential; no general solver obstruction follows.
