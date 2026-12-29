# Complete candidate proof: the seven-site critical ellipse quotient equals the source upper value

**Status:** all eight exact exterior subdomain replays completed on the research worker. The exact nonresidual direction atlas and the A=L residual proof are also complete candidates. This is a mathematically complete proof chain **pending independent root replay and audit**. It is not a claim that an actual distinct-site realization exists at the limiting value, and it is emphatically not a lower bound at G+.

The pinned source is Astrmira/geometric-algorithms-and-complexity revision `80dc46c57f45624e42d1a6f0185a42f80b76d8f61edd7e2cd0a96cb76f49648e`, particularly `paper/geometric-transversals/chapters/05-seven-lower.tex`, `05-seven-upper.tex`, and `05-seven-stationary.tex`. Use the source's definition of g*, its strict empty-pair geometry and its previously established three-parameter upper-family minimization result. Source calls the limiting minimum g_circle (here g°), with strict rational isolation
```
2.36550083843849 < g° < 2.36550083843853.
```
The source constructs actual strict realizations approaching this value, so g*≤g°. The new proof seeks exclusion of every actual strict realization with g≤g°. In interval computation we use
```
G+ = 2365500838439 / 10^12 = 2.365500838439,
G+ − 2.36550083843853 = 47 / 10^14 > 0.
```
Thus all shape/angle inequalities at G+ are necessary for actual g≤g°. The terminal leaves use the exact analytic comparison with g° (not with G+), and this is why G+ is only an upper envelope for the proof search.

## 1. Reduce to one physical mirror type

The source permits a small common perturbation to make all chord directions distinct, preserving every strict empty witness in its fixed metric (no change of ratio). The direction order atlas then covers all orientation types. The exact common-axis waveform bounds and rational Farkas certificates in `c4-seven-wave-237-manifest.json` and its referenced parts cover the 54 projection cases and 78 colorings of all 29 nonresidual oriented classes at G=237/100=2.37. There are 745 leaves, 254 splits and 22,002 positive integer weights. Its physical checker is `c4-seven-phase-wave-ratio-check.py`, with the original pinned dependencies from the source direction checker. Since 2.37>g°, these classes cannot occur in a counterexample. The scope and orbit localization are in `c4-seven-orbit-localization-237.md`.

The only remaining orientation classes are mirror classes 21 and 30 (canonical ID 35619836). The source residual coordinates and actual crossing list give two possible A/L vs A/H colorings. The A=L coloring is strictly impossible through 19/8>g° by the independent physical same-H nearly parallel energy ratio
```
q_H(ts)/q_H(tr) > ((ts+1)/(tr+1))²
```
and the 388-leaf exact interval proof in `c4-seven-residual-A-L-2375.md` / replay.py / result.json. That proof does not use the exterior partition search. Thus it remains only the A=H coloring of this single mirror physical type.

## 2. Sound compressed necessary model, including both signs of U

The source residual physical coordinates are
```
P0=(-a,-b), P1=(-c,d), P2=(0,σ), P3=(t,0),
P4=(u,0), P5=(0,v), P6=(e,-f),
σv=tu=1, 0<σ,t<1, all displayed lengths positive.
```
Use the source normalized metrics L=[[1,U],[U,C]] and H=[[1,W],[W,D_H]], with C>1>D_H>0. The source crossing winners give the actual physical inequalities detailed in `c4-seven-residual-230.md` and `c4-seven-residual-234.md`. Keep the physical slopes and normalized scale variables
```
p=(a+t)/b, x=(e−t)/f=tr, z=(c+t)/d=ts,
B=b/t, D=d/t, F6=f/t, A=a/t=Bp−1, Lc=c/t=Dz−1 .
```
Here D is the site coefficient, not the H second diagonal D_H. Then p>0, 1<x<z<t C/v<C, B>1/p,D>1/z, A,Lc>0. Write q0,M=Q_M(p,1), q6,M=Q_M(x,−1), q1,M=Q_M(z,−1). Since x<t C, the previous T6,L/t upper bound x/t²+(C−2)x−2C/t+2U increases as t is increased to 1 (derivative 2(Ct−x)/t³>0). Hence the actual normalized energies satisfy
```
E=x(C−1)−2C+2U>0, V6=F6 q6,L≤E,
B q0,H < F6 q6,H,
B q0,L ≥ (1+ell)F6 q6,L + ell D q1,L,
ell=(p+x)/(z−x), P=q1,L/z=z−2U+C/z>0.
```
No assertion of physical realizability of the compressed state is made; these are necessary inequalities. Set M=(q0,L q6,H)/(q0,H q6,L)≤K, K=G+², m=1−1/K. They imply
```
M>1+ell,
(M−1)(z−x)E−(x+p)Z>0, Z=E+P=x(C−1)−2C+z+C/z,
B q0,L > M ell P/(M−1−ell).
```
In particular p<(K−1)z−Kx, x<m z, C>K/(K−1), C≤K, and 0<p<(K−1)K−K. The source hyperbolic shear inequality |U|²≤C−K(C−1)²/(K−1)² is always retained, so U∈[−G+,G+]. This is the exact signed five-coordinate initial domain (C,δ=C−z,x,p,U), and neither the older N>0 certificate nor any U positivity assumption is used.

The source L owner-14 bound after t normalization gives
```
Lc P ≤ y(1+C)−z y²−C/z, y=1/t≥1.
```
Its maximum is (1−1/z)(C−z) if z≥(C+1)/2 and (C−1)²/(4z) otherwise. The latter is a universal bound. The separate 02/15 crossing forces I'_0−I'_1 to change sign between endpoint metrics; from the metric power through the vertical pair,
```
I'_X=C_M(y−σ)(y−v)/x+2U_M y+x,
```
one endpoint gives the necessary inequality
```
(d−σ)(d−v)/c ≤ (b+σ)(b+v)/a+2(U_M/C_M)(b+d)+(a−c)/C_M.
```
Multiplying by t and using t≤1, σ>z/C, 1<v<C/z produces its normalized form. If D≤Dhi<min(z/C,1), let D1=(z/C−Dhi)(1−Dhi)>0, Bnum upper bound (Bhi+1)(Bhi+C/z), and rest upper bound Ahi/D_Hlo+2(Bhi+Dhi)max(0,Uhi/Clo,Whi/D_Hlo). Then D1≤Lc(Bnum/A+rest). This yields A≤Lhi Bnum/(D1−Lhi rest) when its denominator positive, and Lc≥D1 Alo/(Bnum+Alo rest) when A≥Alo. These tighten B and T1,L (now normalized D q1,L=(1+Lc)P), and thereby owner-16. All sign-sensitive interval evaluations in the checker are directed outward. See `c4-seven-residual-234.md` for the detailed derivation.

## 3. Exact metric and joint-disk necessary bounds

The shape coordinates θ=(U,V), η=(W,Y), V²=C−U², Y²=D_H−W² describe the two normalized forms in the upper half-plane. Their hyperbolic distance≤log G+ gives the physical H disk
```
|η−(U+iγV)|²≤ρ² V², |η|²=D_H<1,
γ=(G++1/G+)/2, ρ=(G+−1/G+)/2 .
```
The corresponding PSD sandwich λH≤L≤KλH, λ∈[C/K,1], λ D_H≥C/K, gives |U−λW|²≤m C(1−λ). The exact monotonic λ refinement and the two-circle W extrema, equation
```
W_extrema=[(C+1)U/2 ± γV sqrt(ρ²(C−U²)−(C−1)²/4)]/(C+ρ²V²)
```
are proved earlier in `c4-seven-residual-230.md` and `c4-seven-residual-234.md`. The checker uses the intersection-extremum formula only when γ² V_lower²>1. Both signs of U are supported. Distance-to-ball bound supplies joint lower D_H and q0,H from the triangle inequality, e.g.
```
D_H≥(sqrt(C+ρ²V²)−ρV)²,
q0,H≥(sqrt(q0,L+ρ²V²)−ρV)².
```
The relative ray contrast M satisfies
```
M≤[sqrt(1+ρ² sin²β)+ρ sqrt(sin²β)]²,
cos²β=(px+U(x−p)−C)²/(q0,L q6,L).
```
To see this, in L-orthonormal ray coordinates use the two eigenvalues of uuᵀ−R vvᵀ and the spectral bound I≤H'≤KI, as in the 2.3 residual proof. The checker also directly bounds q6,H/q0,H using D_H∈[D_Hlo,1] and W interval (linear-fractional endpoint extrema). The optional exact Möbius contrast and nearest-pole tests in `c4-seven-residual-235.md` give stronger joint D_H=1 boundary bounds only when their strict outside-unit-disk predicates succeed.

Crucially, the physical **lower** ratio Rlo≤q6,H/q0,H follows from the H owner relation and actual upper F6 and lower B. For Rlo>1 define the Apollonius disk
```
J_A=−(x+Rlo p)/(Rlo−1), RA=sqrt(Rlo)(x+p)/(Rlo−1),
|η−J_A|≤ RA .
```
The intersection with the H ball at B0=U+iγV of radius R0=ρV lies in each disk
```
|η−Cλ|²≤Rλ²,
Cλ=λB0+(1−λ)J_A,
Rλ²=λ R0²+(1−λ)RA²−λ(1−λ)|B0−J_A|².
```
This is the exact weighted squared-distance identity, proved in `c4-seven-residual-joint-disks.md` and independently symbolically checked. Outward interval bounds on these enclosing disks improve D_H, W, q0,H and q6,H jointly, or prove a box impossible if radius-squared upper is negative. The partition checker uses only rational λ=20,24,26,28,30 divided by 40, and only when the lower contrast and box size conditions are met. It carries the proved bounds to subsequent local propagation rounds. Optional metric bounds are used only under their explicit positivity tests; failed optional checks are not exclusions.

The checker also performs the sound local propagation from the contrast F>0, E>0, shape bounds and A<...; exact signed dot products and chord energy lower bounds may tighten p,U,x,δ. See `c4-seven-residual-235.md` for the propagation formulas. All box clipping uses only necessary inequalities. Subdivision order has deterministic positive weights (2,1,2,8,2) in C,δ,x,p,U and normalized widths; it has no mathematical effect beyond efficiency.

## 4. The new reduced analytic terminal (used in final parts 6 and 7)

This is the sole nontrivial terminal class used in the completed global exterior partition (type R). The older dynamic seven-input terminal code is also included for completeness, but **terminalAccept=0 in every successful part**. In particular no type Q leaf is needed for the completed result.

The formal compressed model allows the exact nonnegative slacks
```
c1=1−D_H,
c3=F6 q6,H−B q0,H,
c4=B q0,L−(1+ell)F6 q6,L−ell D q1,L,
c5=E−F6 q6,L.
```
When the late root branch z≥(C+1)/2 is certified it also has c2=1+C−z−C/z−Lc P≥0, but the **reduced terminal does not require c2 or a bound on it**. We remove z, Lc, c3 and c4 analytically. Keep free C,U,x and remaining nonnegative c1,c5,A. Set D_H=1−c1, V=E−c5=f q6,L>0, A_b=1+A. If x>2U, define
```
R(z,L)=[V+L P(z)]/(z−x), L=1+Lc; R0=[V+P(C)]/(C−x).
```
Then R_z<0 exactly since its numerator is −[V+L(x−2U+2C/z−Cx/z²)]<0, and R increases with L. Therefore R(z,L)≥R0 strictly for actual Lc>0. The actual owner-16 equality with its slack is
```
A_b(p+2U+C/p)−V−c4 = (p+x)R(z,L).
```
Let p0 be the unique positive root of
```
a_p p0² + b_p p0+c_p=0,
a_p=A_b−R0, b_p=2UA+2C−x(C−1)+c5−xR0,
c_p=A_b C,
p0=2c_p/[−b_p+sqrt(b_p²−4a_p c_p)].
```
When a_p<0, the actual p≤p0 follows because its quadratic, divided by p, equals c4+(p+x)(R−R0)≥0 and the unique positive root cuts off the positive side. With p0²<D_H and metric positivity, define
```
W0=[f(x²+D_H)−A_b(p0+D_H/p0)]/[2(fx+A_b)].
```
The actual H owner equation gives W_actual≤W0, strictly if Lc>0, since p+D_H/p decreases for 0<p≤p0<sqrt(D_H) and c3≥0. If
```
S_W=2U D_H−W0(C+D_H)>0,
D_H−W0²>0
```
then F_rel=(C+D_H−2UW)²/[(C−U²)(D_H−W²)] decreases strictly in W along the actual to reduced W segment. Thus actual F_rel>F_reduced for a strict distinct configuration, while the reduced state is defined by z=C,Lc=c3=c4=0. No upper bound on these four removed input values is required.

For the reduced state, the sign of the remaining three slack derivatives can be certified by the analytic scalar tests of `c4-seven-residual-analytic-terminal.md`, `c4-seven-residual-reduced-terminal.md`:
```
p0²<D_H, p0²<C, C−U²>0, D_H−W0²>0, f,p0,P(C)>0,
C>x>2U, S_W>0,
S_A=C−D_H+(CW0−D_H U)/p0+(U−W0)p0>0,
S_D=C−D_H+2W0²−2UW0+2 W_D S_W>0,
W_D=(f−A_b/p0)/(2(fx+A_b)).
```
More explicitly let g_p=A_b(C/p0²−1)+R0>0. The key identity
```
(C/p0²−1)q0,H−(D_H/p0²−1)q0,L=2 S_A
```
implies total W_A<0. It also implies total W_f>0 from the two exact owner equalities, because q6,H≥(1+ell) q6,L q0,H/q0,L. Therefore increasing c5 decreases f, decreases W and increases objective; increasing A decreases W and increases objective. Direct D_H differentiation gives sign of d log F_rel/dD_H equal to −S_D, so c1=1−D_H increases objective as well. The identities are independently checked by `c4-seven-residual-analytic-symbolic-audit.py`.

The exterior checker derives actual three-input upper bounds on c1=1−D_H, c5=E−V and A=Bp−1 from the propagated metric/energy boxes. In each attempted reduced terminal it covers the closed nonnegative rectangle down to zero by a small bounded recursive exact subdivision of its three input coordinates. Each of its subleaves is either:
* R: the strict reduction comparison and the three derivative signs above hold, so at these free and input values the reduced shape continuously descends as inputs scale down; or
* N: the physical objective cannot be at most the evaluated G+ target. Cases D_H≤0 or V≤0 are impossible and cannot be encountered by a nonnegative-input descent starting from positive D_H,V (they increase); otherwise either the unconditional metric minimum over W,
```
F_rel≥4+(C−D_H)²/[D_H(C−U²)],
```
or the validated reduced objective lower bound is > (G++1/G+)². These are strict outward inequalities.

If every subleaf is R or N, a starting physical state with g≤g° must be in R, and its reduced objective is strictly below its actual one. Scale (c1,c5,A) continuously towards zero holding free C,U,x fixed. While in R, the objective strictly decreases (A>0). It cannot cross into an N region because of the strict lower objective bound, continuity, and positivity of D_H,V (the all-positive metric and root identities on each closed R leaf ensure continuity up to boundaries). Thus it reaches all-zero inputs. The source-domain condition is tested on the free interval before **every** reduced terminal success. The all-zero point is its admissible source upper family, whose objective is at least (g°+1/g°)². This contradicts the strictly smaller reduced/starting objective at g≤g°. A bounded unsuccessful reduced subcall returns false and the outer box continues subdividing; no special assertion of emptiness.

## 5. All-zero source family is exactly the stated admissible family

At zero formal slacks/openings z=C,D_H=1, and the above equations simplify to
```
p=(C−x)/(C x−2C+1),
f=[x(C−1)−2C+2U]/(x²−2Ux+C),
W=[f(x²+1)−p−1/p]/[2(1+fx)].
```
The physical boundary sites are O=(0,1) and Z=(1,0), each a colliding pair, and P0=(0,−1/p),P1=(0,1/C),P6=(1+fx,−f). The exact conic equivalence with the source active five-row model was proved in `c4-seven-residual-boundary-transfer.md`. The checker maps to L-Euclidean coordinates with O at origin and horizontal tangent at O. Let (y_c=\sqrt{1-U²/C}), (s_c=\sqrt C), (L_0=(1−2U+C)/y_c). Then
```
r_s=(1−C)/(s_c L0),
t_s=(U−C)/(s_c y_c),
q_s=[U(1+f x)−C(1+f)]/[s_c y_c(1+f x)],
w_s=r_s t_s−1, k_s=r_s²+w_s²,
A_s=r_s(q_s+t_s)−1, M_s=A_s+k_s, Z_s=1+k_s+2w_s.
```
The code `boundary_admissible` strictly checks r_s<0, 0<k_s<M_s<1, k_s−w_s²>0, Z_s>M_s, and metric positivity on the full free interval. This is the exact source domain; no assumptions of nearby root uniqueness are required.

For completeness the source H parameter κ is uniquely forced on this admissible domain, not merely found numerically. The tangent conditions give the source H coefficients B_s=−t_s+κ U_s/2, C_s=t_s²+κ V_s, with U_s=2t_s−r_s(1+t_s²), V_s=1−t_s²+r_s t_s(1+t_s²). The remaining source determinant (quad 1245 with divided tangent row) has exact κ coefficient
```
−(q_s−t_s)(M_s/r_s)(M_s−1)/[(q_s²+1)² A_s].
```
It is nonzero on the admitted domain (q_s−t_s=(M_s−Z_s)/r_s>0). The unique root is exactly the source κ formula [M_s²−A_s(Z_s−M_s)]/[A_s M_s(1−M_s)]. The independent symbolic replay `c4-seven-upper-source-family-unique-audit.py` verifies the coefficient and substitution identically. Thus the actual all-zero equality endpoint is in the source family for which the source proved the minimum g°. The proof relies on that already stated source minimization result, not on a numeric optimum of the new compressed model.

## 6. Exhaustive exterior partition replays

The two self-contained checked-integer C++ programs have integer scale S=10^12. All arithmetic uses directed outward floor/ceil; checked signed __int128 arithmetic throws on overflow, negative roots or invalid division rather than using them to conclude a leaf. Integer square roots use Newton iteration and exact floor-root certificate. Optional inconclusive bounds are skipped; only proven necessary contradictions, or R terminals as above, discard a box. No floating point geometry or numerical optimizer appears.

The initial C interval in raw scaled integers is [1217599716784,5595594216656], containing the physical [K/(K−1),K]. The other four coordinates are the whole initial signed five-coordinate ranges from section 2 for every C subdomain. Divide C into exactly eight closed adjacent rational intervals using the following nine raw endpoints (divide each by 10^12):
```
1217599716784, 1764849029268, 2312098341752,
2859347654236, 3406596966720, 3953846279204,
4501095591688, 5048344904172, 5595594216656.
```
Thus no physical C is omitted. The grid interval for K is [5595594216655,5595594216656]/10^12. Subdivision inside each prefix uses the widest weighted normalized axis, preserving exact closed box coverage.

| part | executable source | nodes | leaves | max depth | R terminal leaves |
|---|---|---:|---:|---:|---:|
| 0 | ordinary partition | 1 | 1 | 0 | 0 |
| 1 | ordinary partition | 1 | 1 | 0 | 0 |
| 2 | ordinary partition | 15 | 8 | 6 | 0 |
| 3 | ordinary partition | 103 | 52 | 13 | 0 |
| 4 | ordinary partition | 1,865 | 933 | 27 | 0 |
| 5 | ordinary partition | 69,235 | 34,618 | 37 | 0 |
| 6 | reduced partition | 932,723 | 466,362 | 42 | 237,703 |
| 7 | reduced partition | 473,959 | 236,980 | 43 | 100,834 |
| **total** | | **1,477,902** | **738,955** | 43 | **338,537** |

All eight completed with exit status zero, no ignored leaf, no depth/cap failure in these completed runs. Earlier unsuccessful bounded searches are not included. The exact deterministic per-part full trees were generated and their ASCII SHA256 digests, counts and raw interval endpoints are in `c4-seven-upper-exterior-partition-manifest.json`. The compact archive retains deterministic full verifier and tree digests; the full generated JSON trees also exist in the work environment. There are no Q (ordinary dynamic terminal) acceptances in the eight successful runs: parts 0–5 use purely necessary interval bounds, and parts 6–7 use only the reduced R terminal when necessary.

Reproduce with all four files in one directory:
```
c4-seven-upper-exterior-partition.cpp
c4-seven-upper-exterior-reduced-partition.cpp
c4-seven-upper-exterior-partition-manifest.json
c4-seven-upper-exterior-replay.py
python3 c4-seven-upper-exterior-replay.py .
```
The Python orchestrator compiles both exact checkers in temporary scratch, runs parts 0–5 with the ordinary source and 6–7 with the reduced source, verifies raw partition coverage and rational G+, exact leaf counts, prefix tree structure and every per-part SHA256. Individual commands:
```
g++ -O3 -std=c++20 c4-seven-upper-exterior-partition.cpp -o exterior
g++ -O3 -std=c++20 c4-seven-upper-exterior-reduced-partition.cpp -o exterior_reduced
./exterior         2365500838439 1000000000000 1 <part 0..5> 8
./exterior_reduced 2365500838439 1000000000000 1 <part 6..7> 8
```
Run the independent symbolic source uniqueness and analytic identity audits as well. Separately replay `c4-seven-wave-237-manifest.json` by the physical direct checker and the A=L through 19/8 replay.

## 7. Logical conclusion if independent audit confirms the packet

The nonresidual classes are impossible at every g≤g°, because their direct certificates go to 2.37. The residual A=L coloring is impossible through 2.375. The above physical compressed necessary inequalities and exact checked subdomains exclude the remaining A=H coloring at every actual g≤g°: ordinary leaves contradict necessary geometry, reduced leaves prove a strictly smaller feasible formal source-family objective would be required, impossible. Hence no actual distinct seven-site configuration can attain or beat g°. Since the source provides ratios arbitrarily close to g° from above, g*=g° as an infimum. It is **not** a statement g*≥G+; that would contradict G+>g°. The only use of G+ is a sound rational relaxation in the exclusion proof, and reduced terminal comparisons explicitly use the source exact optimum.

Until root independent execution and mathematical review of all these dependencies is complete, communicate this as a complete candidate proof packet, not an already established theorem.
