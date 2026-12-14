# C2: exact circular tables evading axis extraction

An extraction solely from incidences cannot force a large [bent-stack](../c2-bent/README.md) patch in the **given** realization. The following rational unit balls realize the entire binary depth-k product table, hence also the full q=2^20 table of depth m=k/20 by retaining the grouped levels. At each vertical address the centres are on a circle of radius one and all query radii are one. Nevertheless:

* No **two** vertical addresses satisfy the bent-stack hypotheses together. More generally a unit-speed normal stack of any fixed bounded length and bounded curvature in unit-ball coordinates contains only O(1) fibres. Even exponentially large curvature (up to a constant times 8^k) is needed on a short direct connector.
* The unique rank-dropping pole within each fibre has distance ratio exp(Ω(m²)), even after excluding q^((1−δ)m) arbitrary rows per fibre for fixed 0<δ<1. In the transposed direction not even three centres at a fixed other address are collinear.
* The full cost is O(m²) bits, **not** O(m). However any prescribed h grouped levels admit the same obstruction to normal-stack extraction with O((h+1)m) bits, logarithmic in the leaf count when h is fixed. Thus a proof assuming shortness must exploit more than an arbitrary fixed number of levels to force such geometry.

This rules out extracting the actual circles via those tests, not a sign-preserving re-realization; it does not resolve the unrestricted 3D bit problem.

## A digit-square shear

Transpose [note 49](../../../notes/49_congruent_balls_tangent_to_a_line.md): t indexes axial words and s angular words. At index i a row hits a block of 2^i aligned axial words and 2^(k−i) aligned angular words; this is horizontal height k−i and vertical prefix length k−i. Let I⊆{0,…,k} be the desired indices. Set

    K=8^k,   D=K·8^k,   B=4096D²,   L=K/64,
    a₀=1,   a_j/a_{j−1}=B if j∈I, else 8     (1≤j≤k),
    R=D a_k.

With bits t_j numbered from the least significant starting at zero, put

    A_t=Σ t_j a_j,    Z_t=Σ t_j a_j²,    W_t=L Z_t/R.

Use the rational unit direction v_s of note 49: for each 1 bit in position j from the **most** significant starting at one, multiply the complex unit by (u_j²−1+2i u_j)/(u_j²+1), u_j=K8^j. Thus |v_s−(1,0)|≤2/(7K). Write e=(0,1) in the direction plane. Use common radius R and centres

    c_{s,t}=(A_t, R v_s + W_t e).

For i∈I and respective axial and angular block starts u,w put U=a_i, θ=U/16, h_i=1/(K8^i), M=1−h_i²/4. The row is

    x=(A_u+θ M, θ² v_w/(2R) + W_u e).

Divide all lengths by R at the end. These are genuine tangent circles with circle centre o_t=(A_t,W_t e) before division, normal parallel to the first coordinate. Note the shift of **both** the row and the query at their own digit addresses.

## Every sign is strict

For t≠u let j be the highest differing digit and d=|A_t−A_u|. Geometric tails give

    (6/7)a_j ≤ d ≤ (8/7)a_j,
    (62/63)a_j² ≤ |Z_t−Z_u| ≤ (64/63)a_j²,
    L d²/(2R) < |W_t−W_u| < 2L d²/R.

For an aligned axial match d≤U/(B−1) (zero at i=0); on a miss d≥(6/7)U. Before shear the normalized power (R²−distance²)/θ² equals

    v_s·v_w − (M−(A_t−A_u)/θ)² − θ²/(4R²).

On axial matches note 49's angular estimate gives absolute power >θ² h_i²/3 in unnormalized units, positive precisely on an angular match: the normalized horizontal perturbation is <h_i²/32 and θ²/(4R²)≤h_i²/1024. On axial misses the unnormalized power is at most θ²−(d−θ)²≤−0.8d².

For either case the absolute shear error is at most

    2|W_t−W_u| (R+θ²/(2R))·2/(7K) + |W_t−W_u|² < 0.02 d²

when d>0, by d≤a_k/7 and L=K/64; it is zero otherwise. Here the narrow angle matters: displacing along the main radius instead would not give the same estimate. On axial matches 0.02d²<θ²h_i²/12. Hence every signed test has absolute power >θ² h_i²/4. The joint integer scale 512 R D² times the product of the k direction denominators clears all inputs before unit normalization. The product costs O(k²) bits if used literally; for the few-level assertion we give a separate rounding below.

## No large literal normal stack

Work before division by R. The circle and its plane are determined by any three distinct centres on it. The transverse component of an o_t to o_u chord has length >L d²/(2R), while its total length is <2d. Any unit-speed connector with curvature bound κ, tangent to the prescribed normal at the first endpoint, has transverse displacement ≤κ s²/2 on length s, by integrating its tangent. If κs≤1/2, its projection along the initial normal has absolute length ≥s/2, so s≤2d. Thus such a connector requires κ>L/(4R). For the bent theorem's unit length scale ℓ∈[R/2,R], κ≤10^−5/ℓ and s≤10ℓ violate this bound. More generally subdivide an arc of length ≤C R and curvature ≤C/R into O(1+C²) such short pieces. For fixed C and large k each contains at most one fibre, as claimed.

For fixed s the transverse slopes (W_t−W_u)/(A_t−A_u) for a highest differing digit j lie between 0.8 L a_j/R and 1.2 L a_j/R. In a triple in increasing axial order the two adjacent pairs differ first at different highest digits, since those bits are binary. Their slope intervals are disjoint. Thus transposing back does not produce line fibres.

The tangent circle has only one rank-dropping real pole: off its plane the translated centres already span dimension three; within the plane the power entry has affine constant |p−o_t|², which must vanish. For the full table choose i=0: at each t there are 2^k distinct rows with u=t at distance ≤1 from o_t. At i=k there are 2^k rows indexed by angular w, all with axial displacement from o_t at least a_k/32 because A_t≤a_k/(B−1). Both levels survive grouping, and both collections retain representatives after fewer than 2^k=q^m outliers. The ratio is ≥a_k/32=B^k/32. These are distances before unit normalization, which does not change the ratio.

## Few levels and exact replay

For |I|=h the largest numbers R,D,a_k have O((h+1)k) bits, but the exact angular products used above may have longer denominators. Replace each v_s by the rational unit (1−τ²,2τ)/(1+τ²), with τ obtained by rounding (v_s)_2/(1+(v_s)_1) to the nearest multiple of 1/(1024 D²). This parametrization has speed ≤2. The direction error is ≤1/(1024 D²), so in the normalized unsheared power the dot product changes by ≤1/(512 D²). The transverse coordinate of each direction is still ≤0.30/K in absolute value, so the shear error remains <0.02 d². All signs remain strict with margin >θ²h_i²/5. Directions remain distinct by the first-differing-bit chord bound of note 49. Every resulting rational coordinate has O((h+1)k) bits **individually**, without requiring a common denominator for the rounded products. The normal-stack obstruction depends only on o_t and R, so persists verbatim.

Run `python3 check.py` against `CHECK.txt` for an integer replay of all unrounded full-table signs through k=6 and the shear pair inequalities. The replay is a check, not the proof of the infinite family.
