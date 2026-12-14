# How many concentric data shells buy a logarithm?

Let F(N,k,m) be the supremum over N **distinct sample sites in three dimensions on at most m concentric spheres** of the smallest strong net for all open balls containing at least k sites. Here 1≤k≤N, m≥1 are integers, R=N/k. Then

    F(N,k,m) = Θ(min{N, R min{m,1+log R}}).                        (1)

In fact the lower construction puts the occupied sphere radii in (1−η,1] for any prescribed 0<η<1, and can use rational points, rational shell radii, and rational witness centers and squared radii with O(log²(2R)+log(2N)+log(2/η)) bits per number. It needs only m=O(log R) shells for a single logarithm, and the dependence is linear in m until saturation. **k is fixed before constructing the sample**: this does not solve common-sample C1. This parameter counts occupied **data** shells, not witness radii as in note 71. The radii approach 1 at geometrically differing offsets; arithmetic spacing is not asserted.

## Upper bound

All balls restricted to one sphere are caps, so a sample of n sites there has a strong h-net of size O(n/h) at any h>0, by the linear ε-net theorem for 3D halfspaces (on the sphere the squared norm term is affine; see [Pach–Tardos, Theorem A](https://arxiv.org/pdf/1012.1240)). For h<1 simply take all. Use h=k/m on every occupied sphere: at least one contributes this many hits to any heavy query. The ordinary bounded-VC upper bound O(R log(2R)) and the whole sample give the other two entries of (1).

## A separated table in parallel planes

Assume R≥2. Set

    d=min{m−1, floor(log₂(R/2))},   M=2^d,   q=floor(R/(2M)).

Then R/4≤qM≤R/2. For each of q copies use note 48's full grid on s,t=0,…,M−1, followed by the even-index retention in note 45. The following specifies all constants including the case d=0.

Write [s]_b for reading the d binary digits in base b. For blocks [u,u+2^i) × [w,w+2^{d−i}) at level i=0,…,d, u,w aligned to their respective widths, use

    D=4^d,    B=4096D²,    E=B^d,    λ=1/E,   A_s=[s]_B,   T_t=D+[t]_4,
    V=4^{d−i},   θ=B^i/(16D),
    a=floor(256D sqrt(T_w²−V²/4))/(256D),
    x=A_u+θa+4jE,    y=λθ²T_w,    z=λθ²,                       j=0,…,q−1.

The point (x,y,z) is a **sample site**. Grid cell (s,t) of copy j uses the test ball

    c=(A_s+4jE, T_t/λ, −T_t²/(2λ)),     ρ²=c₂²+c₃².

In its own copy the signed power (ρ²−||p−c||²)/θ² equals

    T_w²−a² −(T_t−T_w)² + 2aξ−ξ² −λ²θ²(T_w²+1),
    ξ=(A_s−A_u)/θ.

By [note 48 §§2–3](../../../notes/48_short_integer_ball_grid.md) its sign is positive exactly in the block, with absolute value >1/16. In detail, V²/4≤T_w²−a²<17V²/64; inside the horizontal block 0≤ξ<1/(128D), inside the vertical block |T_t−T_w|<V/3 and outside ≥2V/3. The last term costs <1/64. A horizontal miss gives |ξ|>15D, so T_w²−(a−ξ)²<−1/16. The same exclusion applies to different copies by the 4E translation (both untranslated A values are in [0,E)). At d=0 both within-copy coordinate offsets are zero and the same margin holds. All unnormalized powers therefore have magnitude >1/(4096D²).

The decisive point is that **z depends only on the level**. The separated copies use exactly the same d+1 parallel planes.

## Concentric spheres, without changing a single incidence

Use an integer W=64(q+1)ED². The site norms and center norms are <W, and 0<z<W. Put δ=1/(2^18 W D²), and let H be the smallest power of two ≥max{8W²/δ,4W/η}. Take o=(0,0,H). For a site in the plane at z, set r=H−z, v=(x,y), b=||v||²/(4r²). Replace it by

    o + (v/(1+b), −r(1−b)/(1+b)).

The distance to o is exactly r. The displacement from the original plane site is at most Wb+2rb ≤W²/r≤δ/4 since r≥H/2. For multiple clones at the same original label, replace x first by x+lδ/(8N) for l=0,…,multiplicity−1. The bound ||v||<W still holds by the slack in W, and total displacement is <δ. The power change is thus ≤4Wδ+δ²<1/(4096D²), preserving every comparison. Different labels have different test patterns (use the full grid); clones of the same label are distinct by injectivity of inverse stereographic projection. Translate by −o and divide by H, applying this same similarity to the test balls. The resulting radii 1−z/H are in (1−η,1]. The rational formulas and log E=O((d+1)²) give the bit bound claimed. Only a bounded number of arithmetic operations per coordinate is needed after digit expansions and exponentiation; the rounded radical uses an integer square root.

## Strong-net cost for exactly N labels

Retain the blocks with both block indices even (the sole empty-prefix index is 0). Each copy has M(d+3)/4 such labels for d≥1 and one for d=0. Write L for their total before pruning or cloning. For every selection of original labels, [note 45 §2](../../../notes/45_joint_sample_threshold_bounds.md) supplies M/2 grid cells per copy, all avoiding the selection, covering all unselected labels. Briefly, in each paired 2×2 parity group mark the diagonal if its even-even representative is unselected, the other diagonal if selected, with the analogous one-marker rule at the two boundary levels. These marks link across adjacent levels into M/2 paths, each through one common grid cell. The grid cell hits only unselected retained blocks, and every such block occurs. At d=0 use the one grid cell for an unselected label, or none for a selected label. Thus ≤qM cells suffice in all cases.

If L>N retain any N labels; otherwise distribute N clones among all L as evenly as possible. The maximum multiplicity is at most V₀=ceil(N/L). For a purported net of size <N/(2V₀), project its selected sites to original labels. More than N/2 sites have unselected labels. The covering cells just obtained all miss the net and one contains >N/(2qM)≥k sites. So the required size is ≥N/(2V₀)≥min(N,L)/4, proving the lower bound since L=Ω(R min(m,1+log R)). If 1≤R<2 the lower bound follows from the need for one site and a single sphere (e.g. N rational circle sites).

Run python3 -B check.py for exact rational power signs, radius checks, small exhaustive primal hitting numbers and cloned labels.
