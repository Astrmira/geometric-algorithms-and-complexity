# Relative-column Rado cyclic3 coherent-row construction: strict separation from first-order left/right incidence matching

2026-12-28 NAV, C4 symbolic N8 twin/trade gadget co-credit, C3 cyclic Fourier rank/matroid construction. Companion to NAV multi-twist left/right incidence MI theorem. New conditional relative-column support rank criterion permits higher-order perturbations, preserves chosen nonrepeat directions but forces all X-orbits coherent. Strict actual YES carrier where criterion passes and first-order incidence MI cannot span specified X. Verified highgirth continuation via prior exact-rank cyclic theorem only, no sampled lift, no fixedgap claim for exact YES or arbitrary source.

## 1. General measured relative support Rado criterion

Actual proper connected square cubic A, n physical labels/rows, real kernel dimension d. Choose actual material subset X hitting each row. Let A_0=A restricted to columns outside X, fixed columns. Assume exact measured rank r0 over R equals rank over F2 (hence over F4). Let K0 be real kernel of A supported on outside X (dimension d0=n-|X|-r0), and assume d>d0 for nontrivial connectivity below. X coherent means all its coordinate values same across sheets, so preserving K0 permits extra modes outside X.

Work over F4 with omega primitive order3. For each j in X, allowed column coefficient vectors have each of its three actual incidence positions independently chosen from {1,omega,omega²}, zero outside actual support; at most27 choices. Their span = full coordinate support U_j: varying a single coefficient while others fixed and subtracting yields nonzero multiple of its actual unit coordinate. Work modulo F=im_{F4} A_0. Measured criterion: there exists choice of one allowed vector per X column so their images independent modulo F. Ordinary partition-linear matroid intersection on explicit quotient vectors mechanically tests/acquires; by Rado equivalently for every Y subset X,

    rank( (F + sum_{j in Y} U_j)/F ) >= |Y|.

No need exponentially test all subsets if MI algorithm; inequality used for analytic strict proof. Not assumed automatically true.

Assign cyclic three-sheet shifts on actual X incidences by exponent of acquired coefficient (others parallel). Actual proper uniform cover. Its nontrivial Fourier matrix M_omega consists fixed A_0 columns and selected vectors, rank r0+|X|=n-d0. Conjugate block rank same. Mod2 reduction Z[zeta]->F4 of corresponding complex primitive cube root identifies same minors; some (n-d0)-minor nonzero mod2 => complex rank >=n-d0. Complexified K0 is included in kernel of each nontrivial block (fixed outside X and X coords0), so rank <=n-d0. Thus complex kernel exactly K0. Actual real raw homogeneous dimension d+2d0, repeated base K plus two real sheet Fourier modes from K0. Nontrivial modes vanish on X, so all X material orbits coherent. Each quotient row hits X, prior odd-sheet majority theorem gives exact raw YES iff quotient YES, raw fixedgap-NO promise descends preserving normalized epsilon, repeated base candidate legal with D multiplied3. No generic base-NO gap amplification.

Connectedness: cyclic3 regular cover of connected base either connected or its closed-walk voltage subgroup trivial (prime3), in latter case voltage potential difference. Then nontrivial Fourier block diagonal row/col gauge-equivalent to A over C (assign sheet origin by path voltage), hence rank n-d. But rank n-d0>n-d by assumption. Contradiction. Thus connected. Girth >=base cover property, row/degree proper checked by incidence bijections. No guaranteed useful X or Rado success. This criterion permits choosing multiple coefficients per column and higher-order couplings, not just first-order twists on independent left/right incidence rows.

## 2. Explicit growing disjoint twin/trade chain (C4 N8 gadget)

For t>=4 modules, each has materials x,y,a,b,c,d,e,f, rows

    R1=(x,y,a), R2=(x,y,b), R3=(x,y,d),
    R4=(c,e,f),
    R5=(a,b,c), R6=(d,e,f), R7=(a,d,e), R8=(b,c,f).

All labels local; proper distinct; degrees3. Replace incidence e_j of R4_j by e_{j+1} cyclic mod t. This permutation preserves degrees, distinct proper rows (cross R4 rows retain local c,f, foreign e). Connected: inside each module R1--3 connect twins and a,b,d; R5 reaches c, R7 reaches e, R6/R8 reach f, connected even without R4; cross R4 connects modules cycle. n0=8t.

Homogeneous over either R or F2: set s_j=x_j+y_j. R1--3 give a=b=d=-s. R5 gives c=2s, R7 e=2s, R6 f=-s, R8 then satisfied. Cross R4 gives c_j+e_{j+1}+f_j=s_j+2s_{j+1}=0. Over R cyclic iteration s_j=(-2)^t s_j => all s0; over F2 immediately s_j=0. Hence both real/GF2 kernel dim exactly t, independent localized twin differences (x_j=-y_j, all other coordinates0; signs interpreted in field). Left actual row trade R5+R6-R7-R8 per module zero (all six non-twin labels appear once each side), t disjoint independent, full left dimension t. No actual incidence between ANY right-nonzero material (twins) and left-nonzero row (R5--8), since twin labels only R1--3. This verifies all signs and ranks, no raw scan. Base exact NO because all non-twin homogeneous coordinate readouts0, affine particular1/3 fixes them at1/3 in every real solution, impossible Boolean; no fixedgap claim.

Apply prior NAV odd-three-sheet Rado exact excess-two construction (every row permutations of 1,omega,omega², true row rank n0-1) to this actual base. Result actual connected proper cyclic3 cover B on n=24t labels/rows:
- exact YES select sheet0 across all original types;
- real and GF2 nullities both d=t+2;
- real right homogeneous space = repeated t localized twin modes + two common sheet contrast modes;
- real left homogeneous space includes repeated t localized row trade modes (cover type incidence bijections), plus a complementary space of dimension two (exact rank count).
Connected by base NO and degree3 cover disconnected would contain a one-sheet base copy contradicting exact raw YES. No girth claim for this intermediate short-girth B.

## 3. Choose X on B: first-order MI impossible

Leave outside X precisely six actual B materials that are the three copies each of x_t,y_t (private last original module twin orbit). All other B materials in X. Every B row hits X: if it contains private twin copies, third is a non-twin a/b/d copy; otherwise all slots X. In real B kernel, any direction vanishing on X must have both common sheet modes zero (every sheet has non-twin labels in X), and every nonprivate localized mode zero; only repeated private last twin difference remains. Thus d0=1 and r_X=d-d0=t+1.

First-order multi-twist incidence matching would need r_X independent right readout functionals among X and independent left row readouts on corresponding incidences. To span all t-1 nonprivate localized modes, chosen material normals must include at least one material copy from each nonprivate twin type group (that mode affects no others); thus at least t-1>=3 chosen incidences touch nonprivate twin materials. Every physical B row incident to any such twin is a copy of original R1--3, so all repeated left trade coordinates identically zero on these rows. Therefore their left readout vectors lie entirely in the two-dimensional complementary left-coordinate space (choose basis repeated t trades then two others). Cannot select >=3 independent such vectors. Hence no first-order common independent incidence set reaches rank r_X for this X. This doesn't exclude other choices of X or other algorithms. The obstruction is actual full left/right readouts, not a generic abstract matrix.

## 4. Relative-column Rado succeeds on same X, exact count

Private six B material columns have support only the nine copies of R1--3 in last module; each such row contains exactly two private materials (one x_t copy, one y_t copy) and one X material. Regard these nine row incidences as multigraph edges between the three x_t copies and three y_t copies: proper bipartite 3-regular graph P on six vertices (parallel edges possible, no loop). P connected: a real vector on six private columns vanishing on all actual B rows assigns opposite values along its edges, one independent phase per connected component; but Section3 established private kernel dimension1. Hence A_0 rank5 over R AND GF2 (connected bipartite edge-sum row matrix; mod2 equal along edges). This verifies r0 equality exactly, no rank assumption.

For any nonempty Y subset X, denote actual row neighbor set U=N(Y), a=number of private graph rows in U. Every private row touched has exactly one incident Y (the only X slot). Actual cubic count yields

    3(|U|-|Y|)= sum_{r in U} (3-degree_Y(r)) >=2a,
    |U|-|Y| >= ceil(2a/3).

Let F=span_{F4} A_0. Its intersection with coordinate support U has dimension c-1, where c=#connected components of P after removing its a edges whose rows are in U. Proof: a private vertex vector maps under A_0 to edge-sums; requiring output zero on remaining edges means equal potentials on each component in characteristic2, dimension c, with full A_0 kernel one constant dimension. Rows outside private graph identically zero in image. Thus exact intersection rank c-1.

Bound c-1<=ceil(2a/3) for all a=0..9:
- a=0 connected c1;
- 1<=a<=5: P bridgeless (3-regular bipartite multigraph decomposes into disjoint perfect matchings; every edge in union-of-two cycle including length2 parallel). If c>1 each component original edge cut at least2, all removed, so 2c<=2a and c-1<=a-1<=ceil(2a/3); if c=1 trivial.
- 6<=a<=8: at least one edge remains connecting two distinct vertices, c<=5, loss<=4<=ceil(2a/3).
- a=9 all6 isolated, loss5<=6.
Therefore actual projected union coordinate support rank

    |U| - dim(F ∩ coordinate(U)) >= |Y|.

Empty Y trivially. Rado criterion verified for every Y with exact incidence counting and six-vertex private graph, without enumeration. Choose X-column vectors as §1, nontriv rank5+|X|=n-1. Actual second cyclic3 cover has real kernel d+2d0=t+4 (and GF2 same by Fourier ranks), private mode survives, all X coherent despite impossibility of first-order MI for same X. Connected by nontriv rank gap (n-1>n-d), proper actual cover. Exact YES repeated from B, odd majority quotient correct for all exact targets. This is a strict yes carrier with nonzero nonrepeat directions, not solely exact-rank full kernel repetition.

## 5. Genuine highgirth continuation with supplied verified composite cover, no gap assertions

Apply previously audited C3 deterministic digitwise 3-power cyclic exact-GF2-rank girth amplification to this second 3-cover, iterating until girth Omega(log initial size), polynomial total odd width L0 by geometric girth doubling. The intermediate actual base connected proper cubic, so theorem conditions; rank equality d_R=d_GF2=t+4 proved above, repeated real kernel yields full repeat after exact GF2 rank. Therefore actual raw final logarithmic-girth image has full real readouts repeated from second cover, preserving X coherence across composite width3 L0 cover of B. Verified uniform composition of actual incidence bijections, proper quotient B, odd width, every row touches X. The quotient theorem applies. No new sampled raw, no fixedgap-NO claim, no blind recovery of this composite cover (typing can be supplied/certified; distinct blind refinement theorem has own carrier).

Exact prior deterministic theorem archive:
dot-research/np-bpp/2026-12-28T0255Z/proofs/c3-native-actual-deterministic-digitwise-3power-cyclic-rank-preserving-edge-local-voltage-halving-polynomial-loggirth-exact-lift-structural-matroid-transfer-proof-20261228.md.
Only rank/girth/connectedness, no fixedgap preservation invoked.
