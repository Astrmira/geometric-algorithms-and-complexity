# Finite-degree virtual-slot bound: improved original unrestricted coefficient

As a direct strengthening of reciprocal-unrestricted-sharp-high-degree-flow-upper.md, the upper for the fully unrestricted original invariant improves at **every fixed n≥2, q≥1** to

    limsup_(δ↓0) [D(q+1/n+δ)−E(q+1/n+δ)]/δ^(3/2)
        ≤ 2(1−1/n).

In particular n=2 upper 1 (previous 2/sqrt2), versus actual lower 8/9. For n→∞ the exact coefficient limit remains 2. This does not close the finite-n gap.

The only new ingredient is that each virtual missing slot contains at most n−1 original primaries. The previous flow-cancellation proof already paid two copies of its weighted primary diagonal but needed only one to remove the negative variance subtraction; the remaining positive copy constrains finite degree.

## Proof

Use all type, cleaning, cutoff, clipping, retained-source flow, β utilization, score and virtual-row conventions of the earlier unrestricted flow theorem. In particular S²=1−1/n, A=S/sqrt(1−κ)+η, w_i=d_i/(Aε) on all retained types, n/M*→1−κ, and

    θ=(nε²)^−1 Σ_regular_short w_i β_c,
    ψ=(nε²)^−1 Σ_regular_short w_i² β_c,
    μ=ε^-2 Σ_medium_retained p_i w_i d_i.

The score β lies in [0,1] on each original physical primary cell. For a regular short row with ℓ≥1 missing slots, its actual good primary count is n−ℓ, which is ≤ℓ(n−1). In the earlier virtual splitting assign actual cells (including β=0 cells if desired) among ℓ slots, with at most n−1 cells in each slot. Tail splitting independent. In each slot weighted primary sum h=Σ w_c β_c and weighted diagonal k=Σ w_c² β_c therefore satisfy the exact Cauchy inequality

    h²≤(Σ β_c) k≤(n−1) k.

Pad empty slots as before. Under the virtual-slot probability measure,

    E[h]=n θ/M*,  E[k]=n ψ/M*.

Then Jensen gives

    ψ ≥ (n/M*) θ²/(n−1).                                (1)

The earlier true full-row flow plus real short-row interaction bound already yielded, before discarding its nonnegative diagonal remainder,

    S²/A²+o(1) ≥ (n/M*)[θ+(μ−ρ_cut−o(1))_+]²
                              + (2 c_τ−1) ψ − o(1),

where c_τ=(1−τ/a0)². Keep this remaining positive coefficient instead of dropping it. The earlier source-selection identity also gives G/A≤μ+2θ plus the same vanishing cutoff errors.

Take a subsequential limit at each fixed cutoff as before; all θ,ψ,μ bounded (virtual slots and weights≤1). First ε→0, then τ↓0 at fixed L, then L→∞ at fixed κ,η,ζ, then ζ↓0, then κ↓0, finally η↓0. Equation (1) is stable through this same closed compact limit. Since c_τ→1 and n/M*→1 after κ↓0, with A→S and ρ_cut→0 the resulting necessary moment and gain bounds are

    (θ+μ)^2 + θ²/(n−1) ≤1,
    G/S≤μ+2θ.

Set z=θ+μ≥θ≥0. For any n≥2,

    4(n−1)[z²+θ²/(n−1)] − n (z+θ)^2
         = (z−θ)[(3n−4)z+(n−4)θ] ≥0.

Indeed for n≥4 both coefficients nonnegative; n=3 the bracket is 5z−θ≥0; n=2 it is 2(z−θ)≥0. Hence

    G/S≤z+θ≤2 sqrt((n−1)/n)=2S.

Multiplying by S proves the claimed finite-degree 2S² upper for the unrestricted invariant. The established Oδ² Euclidean baseline difference vanishes in this normalized limit, as before.

## Scope

This is a true strengthening of the unrestricted bound, not an additional assumption on the geometry: the n−1 per-slot restriction is already implied by the original cleaned regular row's exact primary count n−ℓ and its ℓ missing slots. In particular fractional utilization β does not violate this restriction; the bound uses number of original cells per virtual slot, and β≤1. No new approximation of physical covariance is used.

The moment optimization achieves its formal equality only when μ=0, θ=√((n−1)/n), ψ=θ²/(n−1), and the short utilizations and full cost saturate. This is a necessary equality condition of this reduced moment relaxation, not an assertion that actual fixed-n banks can attain it. Further fairness-cut constraints may rule out such zero-μ equality at fixed n.
