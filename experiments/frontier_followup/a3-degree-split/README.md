# A3: observable degree split improves hyperbolic navigation

For the minimum number of undirected edges permitting strictly closer steps between all ordered sites of a rational Poincaré disk instance, a deterministic polynomial algorithm has ratio strictly below

    12/(7 + 3a/(9+2a)) = 1.670203275… ,    a=1−1/e.

This improves [the configuration sink bound](../a3-hyperbolic-configuration-sinks/README.md) of 48/(28+a). The change is to combine a two-witness cut with a deterministic split by **observable local optimum**, charging low-low pairs separately. There is no bounded-degree hypothesis and no PTAS claim.

## Algorithm and comparator

Use the cited construction's M mandatory edges and weighted local oracle. For n≥3 fix an optimal residual set of R edges, with residual degrees d_i, local residual minima r_i, and slack S=Σ(d_i−r_i). OPT=M+R. Relative to 2 OPT−M, write D for the saving of the best constructed candidate: simple union already gives D≥S. The pruned Voronoi candidate costs at most 3n−6; M≥n/2. Handle n≤2 directly.

The cited construction gives a deterministic candidate for **any** chosen center set C. If c distinct sinks outside C have at least one optimum residual edge to C individually usable in a size-r_i local minimum at that sink, then

    D ≥ S + α c − S_C,    α=1−(1−1/n)^n > a,

where S_C is slack on C. Indeed use the center configuration LP maximizing α times fractional distinct sink coverage minus center excess, then independent rounding and conditional expectations. The integral comparator takes all optimum incident edges at centers. One claimed edge at each successful sink saves a local choice. All other choices complete locally. The weighted halfplane separation, polynomial column recovery and derandomization are exactly those of the cited proof. Neither the optimal graph nor c is needed as input.

Call positive tight sites with r_i=d_i=1 low tight (number L), and those with r_i=d_i≥2 high tight (number H). When M<n−1 each component of the mandatory graph needs an endpoint of an optimum residual edge by connectivity. There are at least n−M components and at most S positive slack sites, so L+H+S≥n−M.

## Three branches

1. Enumerate the same binary affine labels on distinct site indices as in the cited algorithm. Crucially these are **three-wise** independent: distinct augmented vectors (1,index) over F₂ are pairwise independent, and the sum of any three has first coordinate one. A low tight site is claimed by the comparator with probability 1/4. A high tight site has two distinct optimum neighbors; being a sink with at least one of these neighbors a center has probability 3/8. All such edges are individually eligible at the tight sink. Averaging gives

       D ≥ S/2 + α L/4 + 3α H/8.

2. Compute maximum matching on r_i=1 sites, permitting only residual pairs usable at both ends in a size-one local completion. Force matched pairs and complete all other sites locally. If k optimum edges join low tight sites, they themselves form a matching, so D≥S+k.

3. Choose C={i:r_i≥2} deterministically. Of the L low tight sites, 2k meet each other; those not pointing to C or another low tight site must point to slack sites outside C. Such a slack site has d_i≤2(d_i−r_i), because r_i≤1. Thus at most 2(S−S_C) low tight sites are lost for this reason. The remaining sinks give

       D ≥ S + α(L−2k−2(S−S_C)) − S_C
         ≥ (1−2α)S + α(L−2k).

Combine branches 2 and 3 with weights 2α:1 to get D≥(S+αL)/(1+2α). Combine this with branch 1, giving branch 1 weight 8/(9+2α). The L and H coefficients are both γ=3α/(9+2α); the slack coefficient exceeds γ since 1/(1+2α)≥1/3>γ and 1/2>γ. Hence M+D≥M+γ(n−M)≥(1+γ)n/2. If M≥n−1 the last inequality follows directly from M≥2n/3 and γ<1/3.

The cheaper of the constructed graph and the planar fallback costs at most min(2 OPT−(1+γ)n/2, 3n−6). Their increasing and decreasing ratio bounds intersect below 12/(7+γ), establishing the stated guarantee. The constants describe worst-case upper bounds only.

## Replay

    python3 check.py | diff - CHECK.txt
    sha256sum -c SHA256SUMS

The small controls enumerate inclusion-minimal local covers and minimize union exactly for 40 seeded rational disk inputs (coordinates printed in hundredths). The five printed examples simultaneously have high tight and low-pair contributions. Columns: n,M,R,L,H,k,S, comparator low claims in branch 3, mean tight claims in branch 1. This tests the charging identities, not the LP implementation.
