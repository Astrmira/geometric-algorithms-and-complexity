# Componentwise inward coefficient quantization: a free 3D ball C2 robustness inverse

This uses the main monograph's shallow auxiliary range theorem R10 (chapter 10-proxies.tex). It is a new sufficient condition for cheap strong nets of ordinary 3D balls and a corresponding necessary relative-cancellation condition on short-coordinate full-log hard families. It complements, rather than repeats, the full-sign parameter-hyperplane contact theorem in 10-pencils.tex: here the original entire trace need not admit a contact-preserving move; many of its true hits may be lost. Only a fixed positive fraction with a one-coordinate relative margin must survive a conservative move, which never introduces outside physical labels.

## 1. General affine coefficient slices

On physical data p∈R³ write the actual ball power
     F_θ(p)=B(p)+θ·φ(p),   B(p)=−||p||², φ(p)=(p_1,p_2,p_3,1),
where θ=(2c_1,2c_2,2c_3,r_B²−||c||²). True open-ball membership is F_θ>0, closed membership F_θ≥0.

Fix a finite library of M affine parameter scalar readings
     l_j(θ)=a_j·θ+b_j,
and variation vectors v_j∈R⁴ with a_j·v_j=1. All library entries are fixed (not selected anew independently for every ball). Define a relative inward-robust true hit of physical ball B for reading j at tolerance 0<η≤1 as a label p∈B with
               F_θ(p) ≥ η |l_j(θ) (v_j·φ(p))|.               (A)
The factors may be zero, in which case any actual true hit qualifies. We retain the ordinary strict/closed membership separately. One need not assume the whole trace or all sign margins are robust.

Suppose either original data coordinates or the original query centers and squared radii have rational bit bound B0. Library entries are rational with bit bound B1. Let B2=O(1+B0+B1+ln(2/η)); constants below depend only on the fixed dimension. If an original ball family consists of |I|≥k true rows and every row under consideration has ≥α|I| physical robust markers for at least one library reading (0<α≤1), then those rows have one physical strong net of size
   O((R/α) ln(2 M B2 /(α η))),       R=N/k.                   (B)

There is no multiplication by M or by B0. In the query-only bound the physical data can be arbitrary reals; in the data-only bound the original query parameters can be arbitrary reals, since only an existential short representative preserving the needed marks is used. More generally the result holds for any common fixed quadratic form B and three-dimensional data with rational coefficients of similar bit bound, including the exact positive definite anisotropic charts above with appropriate short parameters. It is not a claim that arbitrary floating computation is safe near the real sphere boundary.

## 2. One-sided relative rounding preserves a true subset

For a fixed reading suppress j and let l=l(θ), f(p)=v·φ(p). For now assume all possible nonzero l encountered in the proof satisfy 2^(−B2)≤|l|≤2^B2. Prepare a finite signed relative grid of prototype values l' covering this interval on both signs and zero, with a nearest lower and upper value for each nonzero l such that |l'−l|≤(η/4)|l|. One explicit grid subdivides each magnitude bin [2^e,2^(e+1)] into ceil(4/η) equal intervals and includes zero. Number of values O(B2/η); endpoint rounding at each sign is harmless. Grid can be rational by using a dyadic tolerance or ceiling. If l=0 use exact zero.

Partition the robust true marks of each row by the fixed physical sign of f(p), assigning zero to the nonnegative class. Choose the side with ≥α|I|/2 of its robust marks. For f≥0 choose the lower prototype l'≤l, for f<0 choose upper l'≥l. Put θ'=θ+(l'−l)v. Then l(θ')=l', and on that whole fixed-sign physical substock
               F_θ'(p)=F_θ(p)+(l'−l)f(p) ≤ F_θ(p).
Consequently **no actual outsider enters the auxiliary range** with the same strict or closed membership convention. At every selected robust mark with l f(p)≠0, the rounded power remains ≥(3η/4)|l f(p)|>0. If l f(p)=0, its power has not changed. This preserves even closed exact-boundary hits at zero product. The auxiliary θ' need not itself define an admissible sphere at all; its sign on physical labels suffices.

## 3. Each fixed slice is shallow three-dimensional halfspace geometry

For each prototype c=l', parameter θ' lies in one fixed 3D affine hyperplane of R⁴. Choose a basis w_1,w_2,w_3 for ker a, write θ'=(c-b)v+Σ_s λ_s w_s, and define
    g_c(p)=B(p)+(c-b) v·φ(p),
    z_s(p)=w_s·φ(p).
Its actual rounded sign predicate is therefore
                     g_c(p)+λ·z(p)>0   (or ≥0).
On the fixed labels of each of the three sign classes of g_c, this is an ordinary 3D halfspace range. For g_c>0 or <0, divide by |g_c| and use data map z/|g_c| with constant threshold +1 or −1; for g_c=0 it is a homogeneous halfspace on z itself. At worst one of these three classes contains ≥α|I|/6 of the original robust labels after §2's sign choice. Intersect the auxiliary range with that class and the fixed sign-of-f substock. The resulting physical proxy T is a true subset of I on the original labels, with
                        |T∩I| ≥ α|I|/6,  |T|≤|I|.
Neither map needs to be injective; multiplicities are actual labels. Open/closed halfspaces on a finite substock have the same shallow trace bound (shift thresholds infinitesimally to replace equality safely).

For 3D halfspaces the shallow trace count on m labels at depth≤j is O(m(j+1)^2) (the same bound used in the monograph's 10-pencils.tex and related chapters). Restricting to the fixed sign substock does not enlarge it, including duplicate labels under the map. Summing over the M readings, O(B2/η) prototypes per reading, two sign-of-f restrictions and three g classes gives an auxiliary family with shallow coefficient A=O(MB2/η) and fixed exponent d=2. Empty auxiliary ranges may be added harmlessly. Apply exactly the established theorem "Approximation by shallow traces", main paper/geometric-transversals/chapters/10-proxies.tex, with a=α/6, b=1 and the true ordinary sphere family of fixed VC dimension as target. It yields (B). This step uses that theorem's relative packing and shared repairs; we do not naively union M B2/η separate halfspace nets.

The input-dependent feature map for each fixed prototype is formed from the actual data values, not a claim that the rounded geometry equals some physical affine transformation of P preserving all other query signs.

## 4. Why both one-sided precision settings are covered

If query centers and squared radii have rational bit bound B0, then θ has rational bit O(1+B0); any fixed affine library reading of bit bound B1 has rational nonzero magnitude between 2^(−O(1+B0+B1)) and 2^(O(1+B0+B1)). This proves the assumed prototype range regardless of data precision.

If only physical data have short rational bits, choose, for each eligible original true trace, its witnessing library scalar and robust mark subset. We may reconstruct a short rational parameter θ* for that trace and those same robust labels. Indeed fix the actual sign of l_j(θ); the true sign constraints F_θ(p)>0 / ≤0 for open balls (or ≥0 / <0 for closed) are affine inequalities in the four query coefficients. On the chosen h robust labels, (A) is also an affine inequality after fixing this l-sign, because f_j(p) is a fixed known physical value. If l=0 impose equality. Choose a positive dyadic tolerance η0∈[η/2,η] so all coefficients are rational of bits O(B0+B1+ln(2/η)). The actual original θ proves feasibility. In a fixed-dimensional rational affine sign system, any feasible strict/weak sign cell has a rational sample of O(1+coefficient bits) (e.g. the fixed-dimensional sign-projection/lifting proof in our c2_global_chord_degeneracy_query_only, whose univariate root sections in this affine setting have rational roots; or ordinary fixed-dimensional rational polyhedron and slack bounds). The number of constraints does not multiply this bit bound.

The reconstructed θ* preserves all actual original truth signs and all selected mark inequalities with η0. It still has the fixed physical quadratic coefficient −1. If one actual strict-positive label exists, it determines a positive squared radius; for closed zero-radius cases its radius square is nonnegative. In fact this radius observation is unnecessary because only its physical sign and true subset proxy are used. The nonzero l_j(θ*) values now lie in the short magnitude interval used in §2. Apply the same conservative grid to θ* with η0 and get the same (B) up to constants. This does not assert that the ORIGINAL arbitrary-precision query parameters were short, nor that short reconstructed versions preserve an unrelated family of column-collinearity constraints. No such constraints are needed for this free-ball strong-net criterion.

The proof depends only on linearity in θ and the fixed data feature B, so the exact common positive definite quadratic chart used in the near-degenerate prescribed-table work is also admissible when its data/query affine coefficient inputs have correspondingly bounded rational or fixed-degree algebraic descriptions. For algebraic coefficients, apply the fixed-dimensional algebraic sign sample height argument if necessary; the quantitative short-magnitude interval is enough.

## 5. A simultaneous relative-cancellation necessity for short-bit full-log hard families

Suppose ordinary true k-heavy ball families on N physical labels, with R=N/k→∞, have transversal number ≥c R lnR. Assume the data-only or query-only bit bound and fixed library satisfy
             B0+B1 = R^{o(1)},        M=R^{o(1)}.
This includes the original C2 single-threshold regime N=Θ(R ln R) and O(logN)-bit coordinates, and polynomial threshold windows with polylog-bit library. Fix α>0. Choose η=R^(−δ) for a sufficiently small fixed δ(c,α)>0. Equation (B) gives a physical net costing at most (c/4)R lnR for large R, removing every row with an α-fraction relative-robust mark set for ANY library reading. The residual hard family still costs ≥3cR lnR/4. For every remaining true row I and every library index j,
       |{p∈I: F_θ(p) ≥ R^(−δ)|l_j(θ) f_j(p)|}| < α|I|.       (C)
This is a statement about the original actual powers and original parameters, even in the data-only case where existence of alternate short representatives was used in the proof. It allows arbitrarily many nonrobust signs to change under the potential perturbation; it requires only enough real interior hit margin to enable a conservative partial move to a fixed affine coefficient slice.

As one concrete choice, take the four coordinate readings l_j=θ_j and the four canonical directions v_j, including the constant term. In any retained row, at least (1−4α)|I| actual labels satisfy simultaneously
    F_θ(p) < R^−δ |2c_1 p_1|,  < R^−δ |2c_2 p_2|,
    < R^−δ |2c_3 p_3|,         < R^−δ |r_B²−||c||²|.
For open balls the left side is positive; for closed balls it is nonnegative. In either case all products on the right must be strictly positive for these retained labels, since F≥0. Thus a hard query having an exactly zero center coefficient or zero constant-power coefficient, or many labels in its corresponding zero coordinate plane, is cheap under this gate. Shifted tests can also be included: choose v=(e_j,−a) for an a in a small fixed library and l=θ_j−centerPrototype, then f(p)=p_j−a. These give relative margin obstructions near selected physical coordinate planes and parameter prototypes. Do not infer the same residual bank for arbitrarily many directions chosen afterward; the library is fixed before the proof.

This is a strong relative **one-term cancellation** necessity, distinct from absolute Euclidean clearance or exact entire-sign cone contact. It is not sufficient for large transversal number (near-boundary disjoint-copy constructions can make powers arbitrarily small relative to all available coordinate terms and still have cheap transversals). Unbounded coordinate precision and libraries of exponentially many planes may lose the sublog saving. General C2/C1/C3 closure is not asserted.

## 6. Exact independent control

Run node check.js. Twelve integer 3D stocks, 269 actual nonempty open/closed sphere rows and 10,416 actual original sphere-power comparisons. Six affine parameter readings include individual center coefficients, the constant coefficient, shifted intercept variations, and genuinely mixed scalar readings. All prototype operations use exact rational relative bins, one-sided sign partitioning and actual fixed-slice halfspace normalization. The reference verifies 3,228 actual affine slices, 45,192 conservative sign and independently normalized three-dimensional halfspace equivalences; 4,834 actual robust true marks survive, including 500 zero-product marks. Forty-four physical sphere boundary cases and 1,410 fixed-slice zero-normalizer cases are included. No false-positive actual outsider is admitted. One nonrobust true marker is lost under inward quantization, illustrating the need for its true relative-margin qualification. The tests validate the new geometry and relative marker argument, not an independent rerun of the monograph's asymptotic shallow-proxy sampling theorem.
