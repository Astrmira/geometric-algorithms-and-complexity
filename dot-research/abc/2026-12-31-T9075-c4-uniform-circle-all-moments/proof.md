# Actual C4 circular ellipse palettes: every fixed positive moment has the same power

## Theorem and prior scope

For n iid points sampled uniformly on the unit circle, let E_n be their minimum strict SPD pair palette (the ordinary C4 circular model). For every fixed real q>0,

    E[E_n^q]=Θ_q(n^(6q/5)),

and, independently, E_n≥c n^(6/5) with probability tending to one. Thus the entire positive moment spectrum is the single linear law Λ(q)=6q/5: no extra power appears in higher moments from rare configurations. This strengthens the earlier random-circle 6/5 result; the exponent 6/5 itself is not claimed as a new discovery in this package. The proof below is independent once the established physical circular pair-window characterization is taken as given. In particular it does not rely on the abstract finite-witness moment theorem, nor claim a law for every nonuniform/fractal measure.

We work in turns mod1; for a circularly ordered finite stock with no repeated sites, a site's open Voronoi interval V_i has length v_i=(gap_left+gap_right)/2. For a distinct **nonadjacent** selected pair, the actual doubled-axis feasible window is the open sum arc V_i+V_j mod1, containing the anchor x_i+x_j mod1 and of length v_i+v_j<1. Adjacent pairs impose no directional restriction (can be realized for every allowed axis). This is the usual exact physical C4 circular criterion from the earlier palette theorem; one common fixed nonround aspect ratio suffices. All packings and covers below use these actual arcs and mapped axis shapes, not fictitious windows. Adding stock points preserves or introduces nonadjacent requests and shrinks the old actual windows, so E is inclusion-monotone. For small stocks with no nonadjacent requests use E=1 without affecting asymptotics.

## 1. A purely deterministic dyadic upper comparison

For dyadic h=2^(-j), j≥0, use the regular circular half-open angular grid of 1/h cells. Let Q_h count cells containing anchors x_i+x_j of nonadjacent pairs with actual window length v_i+v_j<2h. Also let A_h be the number of stock points whose Voronoi length v_i<2h. Then

    Q_h ≤ min(h^(-1), A_h²).

For any actual nonadjacent pair pick the dyadic floor h of its window length, so h≤v_i+v_j<2h. Its anchor belongs to some grid cell of width h; the entire open arc lies within distance 2h of this anchor along the circle. In a fixed enlargement of the occupied cell choose a local mesh of spacing h/2 (or h/4 to avoid boundary ambiguity). A constant number of mesh points suffices, independent of h, and every open arc of length≥h anchored in that cell contains one strictly. To justify this with wrap, lift the cell and anchor to the line, lift the arc containing that anchor; its endpoints are within 2h of the cell and its length≥h. A mesh of spacing strictly smaller than h has an interior point in it. Reduce the chosen mesh points mod1. Thus each occupied cell at the assigned scale can handle all its actual arcs even if they are very asymmetric around the anchor. Sum over scales and allow one point for small stocks:

    E(P) ≤ 1+C Σ_(dyadic h) min(h^(-1), A_h²).

For any finite distinct stock there are only finitely many occupied actual scales because every positive Voronoi gap is bounded away from zero on that stock. In the infinite upper sum A_h is also zero below the minimum positive Voronoi length divided by 2.

## 2. Poisson local triple moments at small scales

Poissonize first at intensity 2n on the circle. We will estimate A_h for h<h_*=n^(−6/5). For sufficiently large n these scales have fine enough cells that a fixed local block never covers the whole circle, and n h≪1.

If a point lies in cell i and v_i<2h, then both its actual left and right nearest-neighbor gaps are <4h. Consequently its own point and two distinct neighbors all lie in a fixed block B_i of at most 11 neighboring h-cells (e.g. five on each side plus itself, cyclically). Write N_B for the total Poisson count in B and

    Y_i=N_(B_i) 1{N_(B_i)≥3}.

Every such small Voronoi site in cell i is counted by the right-hand side N_(B_i) whenever its eligibility holds. Hence A_h≤Σ_i Y_i. The count N_(B_i) has Poisson mean λ=22 n h (for 11-cell blocks); λ≤1 for all these scales once n is large. For every positive integer m,

    E Y_i^m = e^(−λ) Σ_(l≥3) l^m λ^l/l! ≤ C_m λ³,

because λ≤1 and the remaining series Σ l^m/l! converges. This bound explicitly counts rare configurations with arbitrarily many points in one block.

The cyclic block-overlap graph has a bounded maximum degree (at most a fixed number of neighboring cell indices); color its vertices with a fixed number of colors. Within any such color class the B_i are disjoint angular subsets, and their Poisson counts Y_i independent. For a class containing at most M=h^(-1) block indices, expansion of an m-th moment of its sum groups ordered m index-tuples according to ℓ distinct indices. Each product expectation is at most C_m λ^(3ℓ), by independence and the individual moment bound, and the number of grouped terms is at most C_m M^ℓ. Therefore

    E[(Σ_(i in class)Y_i)^m] ≤ C_m Σ_(ℓ=1)^m (M λ³)^ℓ
                              ≤ C'_m [(Mλ³)^m+Mλ³].

If Mλ³≤1 each term is bounded by Mλ³; if ≥1 by (Mλ³)^m, proving the last inequality. By Minkowski for the fixed number of color classes, noting Mλ³≈n³h², we obtain uniformly in dyadic h<h_*

    ||A_h||_m ≤ C_m [n³h²+(n³h²)^(1/m)].

This is a joint moment bound, not an independence assumption about actual Voronoi cells.

## 3. Upper bound for every fixed positive type of moment

First take real q≥1, and choose integer m≥2q. For h<h_*,

    ||min(h^(-1), A_h²)||_q ≤ ||A_h||_(2q)²
       ≤ ||A_h||_m²
       ≤ C_q [(n³h²)²+(n³h²)^(2/m)].

For h≥h_* use the deterministic bound h^(-1). Thus by Minkowski in the dyadic upper comparison,

    ||E(P_(Pois 2n))||_q ≤ 1+C Σ_(h≥h_*) h^(-1)
                           +C_q Σ_(h<h_*) [(n³h²)²+(n³h²)^(2/m)].

All sums are geometric: the first is O(h_*^-1)=O(n^6/5); the first fine-scale term is controlled by n^6 h_*^4=n^6/5; the second by n^(6/m) h_*^(4/m)=n^(6/(5m))≤n^6/5. The possibly non-dyadic h_* changes constants only. Infinite fine-scale sums are justified by finite truncation and monotone convergence. Hence E[E(P_(Pois 2n))^q]≤C_q n^(6q/5).

Transfer to a fixed n stock via an iid angular sequence and an independent Poisson N of mean 2n. The first N observations have the Poisson spatial law. On N≥n, inclusion monotonicity gives E(P_n)≤E(P_N); on N<n, the deterministic envelope E(P_n)≤1+binom(n,2) applies. The Poisson lower tail is e^(−c n), so its contribution to the q-th moment is O(n^(2q)e^(−c n)), negligible. This proves the fixed-sample upper for q≥1. For 0<q<1 use Jensen on the already proved q=1 upper, E[E_n^q]≤(E E_n)^q. No upper concentration of the fine-scale stock itself is required.

## 4. Independent Poisson small-cell sum packing: high-probability lower

Use instead Poisson intensity n/2 and partition the circle into M=ceil(n^(6/5)) equal angular cells of width h=1/M. A cell is active if its count is at least three. The active indicators are independent Bernoulli with

    p=Pr(Poisson((n/2)/M)≥3) ≍ ((n/2)/M)^3 ≍ M^(-1/2).

In each active cell choose any three actual points and take their middle point in the angular order of that cell. Its two nearest gaps are no larger than the two gaps to the other chosen points, whose sum is at most the cell width. Thus its Voronoi length≤h/2. Representatives from two distinct active cells are nonadjacent in the full stock: between each representative and any later cell in circular order there is at least a point after that representative in its own cell; the reverse circular arc similarly contains a point after the other representative. Therefore each pair of representatives from distinct active cells creates a genuine nonadjacent physical window of width≤h. If the cell indices are i,j mod M, its anchor lies between (i+j)h and (i+j+2)h modulo one. The entire actual arc is within circular distance 3h of the residue (i+j)h.

Let U be the number of residues s∈Z/M with an unordered pair of distinct active indices i,j satisfying i+j=s. For each fixed s, the involution i↦s−i has at most two fixed points and partitions the remaining ≥M−2 indices into disjoint pairs. The events that both endpoints of these pairs are active are independent, so

    Pr(s counted in U)≥1−(1−p²)^((M−2)/2)≥c>0

for sufficiently large M, since M p²≈1. Consequently E U≥cM.

To show U concentrates from below, use the elementary Efron–Stein variance bound under independent replacement of each active indicator. Replacing B_i by an independent B_i' can change U only through residues of pairs consisting of i and one other active index. Hence

    |U−U^(i)|≤ |B_i−B_i'| K_(-i),

where K_(-i) is the number of active indices other than i, independent of B_i,B_i'. Since E|B_i−B_i'|²=2p(1−p)≤2p and E K_(-i)²≤(Mp)²+Mp,

    Var(U) ≤ (1/2) Σ_i E[(U−U^(i))²]
           ≤ M p [(Mp)²+Mp] = O(M^(3/2)).

Thus Chebyshev gives U≥c'M with probability tending to one (variance divided by the squared mean is O(M^-1/2)). No independence of the sum-occupancy events themselves was assumed.

From these counted residues choose a subfamily with cyclic index distance >6, e.g. by greedy independent-set selection in the bounded-degree conflict graph joining residues of cyclic distance ≤6. This retains at least U/13 residues (any larger harmless constant works), including wrap. For each retained residue select one actual representative pair with that sum. Its physical arc lies within circular distance 3h of the residue's nominal axis. The chosen neighborhoods are strictly disjoint, so the actual open pair windows are pairwise disjoint. Each requires its own shared shape direction. Hence E(P_(Pois n/2))≥c'' M with probability tending to one.

Couple this Poisson count N of mean n/2 with the fixed iid n stock. N≤n with probability tending to one, and inclusion monotonicity transfers the actual packing lower to a lower palette cost of the fixed stock. Thus E_n≥c n^6/5 with probability tending to one. For every fixed q>0 this also gives E[E_n^q]≥c_q n^(6q/5). Together with §3 it proves the entire moment statement.

## 5. Interpretation and limits

The physical 6/5 mechanism is a collision of two local three-point rare clusters: each has probability about (nh)^3 per cell, and the number of distinct pair-sum cells is controlled by their product and by the spatial bin capacity. In this geometry, clusters are local and their high moments are controlled by independent bounded-neighborhood Poisson blocks; there is no shared global rare calibration producing a larger moment power. This explains the contrast to the fixed-free C-R1 counterexample. The moment linearity theorem is stronger than mean/typical exponent equality, but it does not imply any comparable property for arbitrary outsider-dependent selection models.

The lower proof independently recovers the already established uniform circle 6/5 lower through a particularly simple matching-per-residue argument. The genuinely additional statement in this package is the uniform law for every fixed positive moment and the all-small-scale moment upper. Constants may depend on q; no uniform large-q tail law is claimed.

The exact arc characterization is the existing dependency c4_palette_circle_rotation_final/proof.md. Its physical circle windows use doubled larger-eigenvalue axes and strict selection; those are retained throughout this proof. No claim is made that all arbitrary convex-curve palettes obey this law.
