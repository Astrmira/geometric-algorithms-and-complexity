# Row-covariance spectral stability of owner transport, and an actual ill-scaled expander bypass

2026-12-28. Pure native positive exact-one combinatorics and real geometry. Companion to B4 owner-parity robust-four-normal-matching geometric inverse/deterministic Gaussian conditional rounding. New quantitative nonlocal explanation: on row expanders with bounded raw factor norm ratio, small owner mismatch forces global pair-plane concentration, even if many local row planes rank1 or poorly conditioned. Ill-scaled near-rank1 rows genuinely bypass this conclusion on actual row expanders. Both are method results, not true defect/solver lower bounds. No generic favorable factor acquisition; no new high-girth lift or saved-stock rerun.

## 1. Actual row graph and covariance descriptors

Actual proper square cubic inventory N materials/rows, connected incidence, true real homogeneous factor b_i∈R^r nonzero with sum b_i=0 on every actual row (e.g. any real-kernel Gaussian parameter factor). Normalize u_i=b_i/||b_i||. Raw factor norm ratio R=max_i ||b_i|| / min_i ||b_i||≥1. This is ratio BEFORE normalizing signs/projectors, needed because original row sum is on raw vectors, not arbitrary normalized vectors.

For each material take its three actual incident rows, create one undirected row-graph edge for every unordered pair of these rows. Keep edge identity and multiplicity even if two rows share more than one material. Each actual row vertex degree6 (each of its3 materials supplies2 edges). No row selfloops since proper incidence distinct. Row graph connected by incidence connectedness. L=3N edges. Let λ>0 be its unnormalized Laplacian second eigenvalue, or any certified positive lower bound. Exact rational positive bound can be verified by PSD of L_graph−λ(I−11^T/N), with nonconstant subspace; no general expansion promise claimed.

Edge e connects rows r,s sharing the material i (specified by edge identity), with four other partner incidences j,k,l,m. Define p_e true probability under one common standard Gaussian of unequal row-minority owner flags for i, product of four partner signs−1. Repeated partner labels retained, no independence. Import prior proved four-normal inverse: smallest sum S_e of two squared UNIT direction residuals over three pair matchings of partner incidences and desired orientation signs with product+ is ≤C sqrt(p_e), fixed explicit C=2048/sqrt(c0) from earlier geometric inverse. This includes matching the two partners WITHIN each row, not merely matching across rows.

Use projection P_i=u_i u_i^T and row descriptor

M_r = ∑_{i∈r} P_i.

Each is PSD trace3, rank at most2 (raw row sum zero and nonzero vectors). Rank1/near-parallel rows accepted without spectral conditioning. Let mean Mbar=(1/N)∑_r M_r=(3/N)∑_i P_i exactly by actual degree3, trace3.

## 2. Uniform local descriptor stability, INCLUDING rank-one rows

For any unit u,v and orientation σ=±, rank-one projectors satisfy ||uu^T−vv^T||_F=sqrt(2(1−<u,v>²))≤sqrt2||u−σv||, in particular ≤2 times chord.

Take minimizing oriented matching for comparison edge. If it matches across r and s (either permutation), sharing P_i cancels. Let paired chord distances d1,d2. Then ||M_r−M_s||_F≤2(d1+d2) and square≤8(d1²+d2²)=8S_e.

If it matches within rows, let d1=||u_j−σ u_k||, d2=||u_l−τ u_m||. Raw row relation b_i=−b_j−b_k implies

sin(angle of lines i,j) = ||(I−P_j)u_i|| ≤ (||b_k||/||b_i||) sin(angle of lines j,k) ≤ R d1.

Thus ||P_i−P_j||_F≤sqrt2 R d1. Triangle gives ||P_i−P_k||_F≤sqrt2(1+R)d1. So ||M_r−3P_i||_F≤sqrt2(1+2R)d1; similarly ||M_s−3P_i||≤sqrt2(1+2R)d2. This uses shared raw material b_i and does not assume it dominates other norms. Combining and squaring,

||M_r−M_s||_F² ≤ 4(1+2R)² S_e

in both cases, since R≥1. The previous geometric inverse gives for every actual comparison edge (including repeated partner directions) the uniform bound

||M_r−M_s||_F² ≤ 4(1+2R)² C sqrt(p_e).

No requirement of well-separated partner lines, no need select local two-plane basis or condition on local rank, which was the obstacle of an earlier plane-projection argument.

## 3. Row graph Poincaré implies global leakage into actual row span

Apply the graph spectral inequality entrywise to symmetric matrices M_r. Since comparisons keep physical edge multiplicity,

V:=∑_r ||M_r−Mbar||_F²
≤ (1/λ)∑_{e=rs} ||M_r−M_s||_F²
≤ [4(1+2R)² C/λ] sqrt(3N ∑_e p_e).

Cauchy uses exactly3N comparison edges. No independence or randomness in descriptor summation.

Choose actual row r0 minimizing ||M_r−Mbar||_F (mechanical with rational factor because projectors P_i rational from rational b_i via squared norm denominator). Its squared distance≤V/N. Let P be orthogonal projector onto its actual row span, rank≤2. Because P M_r0=M_r0, trace relationships give actual normalized material leakage

L(P):=∑_i ||(I−P)u_i||²
= (N/3) tr[(I−P)Mbar]
= (N/3) tr[P(M_r0−Mbar)].

Last equality uses trace Mbar=trace M_r0=3 and P containing true local row span. By Frobenius Cauchy ||P||_F≤sqrt2, hence L(P)≤sqrt(2NV)/3. Therefore explicit inequality

**L(P)/N ≤ (2sqrt2/3)(1+2R) sqrt(C/λ) (3∑_e p_e / N)^{1/4}.**

Actual row span P, all leakage terms and row choice exact rational for rational supplied factor. R may be bounded rationally from norm² comparisons, λ certified by actual row-graph matrix. In particular if bounded R and constant row expansion and true Gaussian owner comparison average tends0, then actual material factor has o(N) squared normalized leakage into one ACTUAL rank≤2 row span. Conversely measured best plane leakage bounded below forces a positive lower on this *rounding objective* by rearrangement (fourth power), not on true legal defect or actual solving ability. This is a global constraint even when rank huge and no local well-conditioning. It shows why the earlier high-rank favorable cyclic modules exploit low row spectral gap, and why raw norm ratios matter in attempting to avoid global planar concentration. Does not imply generic factor with small leakage, nor that global low leakage solves all inputs.

## 4. Actual ill-scaled row-expander carrier: construction and full real kernel

To show the R hypothesis is substantial, construct actual proper cubic row expanders with small measured owner mismatch and large normalized rank-two tail through weakly connected-in-magnitude (not graph) private-mode rows.

Let H be any connected balanced directed multigraph on m≥2 modules, indegree/outdegree ℓ≥2 fixed, loops/parallel allowed at module graph only. Regard each directed arc as an undirected edge for Laplacian/expansion (loops irrelevant for differences). It has an Euler circuit: connected underlying graph and balanced degrees imply all edges of nonisolated component support directed Euler circuit (standard Hierholzer walk closure/splicing). Assign each module i its ℓ outgoing arc slots j. Following Euler circuit defines single cyclic permutation f of all mℓ slots, with head module of current arc equal to module of its successor slot. In particular f has no fixed slot (cycle length>1), even when arc is a module loop.

Actual distinct materials A_(i,j),B_(i,j),C_(i,j), and three proper rows for every slot s=(i,j):

R0_s=(A_s,B_s,C_s),
R1_s=(A_s,B_(i,j+1 mod ℓ),C_s),
R2_s=(A_f(s),B_s,C_s).

Each row proper by material types; distinct across slots because C_s unique, and within slot because ℓ≥2 and f(s)≠s. A material has one R0, one R1 and one predecessor R2 occurrence, B one R0, preceding cyclic R1 and own R2, C three own. Thus actual degree3 and N=3mℓ rows/materials. Each module's 3ℓ row vertices induces connected subgraph of the actual row graph: C_s joins its three rows; B_s connects to previous slot via cyclic R1, so all slot triples connected. For each directed H arc from slot s to successor slot f(s) in module j, physical A_f(s) gives two actual row edges from R2_s to R0_f(s), R1_f(s). Thus row graph connected, quotient contains doubled H cross edges, physical edge multiplicity as defined earlier.

Subtract R0 from R1 => all B in module equal B_i. Subtract R0 from R2 => A_f(s)=A_s, and f single cycle => all A global. C_s=−A−B_i in homogeneous kernel. These equations are entire solution space, arbitrary A,B_i solve all rows. Dimension d_R=m+1, same over GF2 because no division. True binary exact word all A selected, all B,C unselected. This is actual positive exact-one YES, never a claim of hardness. No 21× completion required; it is directly proper cubic of N=3mℓ.

**Uniform row-graph spectral expansion.** If underlying module multigraph H has Laplacian gap λ_H>0 and w=3ℓ, the actual row graph has gap bounded below by constant depending only on w,λ_H. Proof via real row values t_r and module averages μ_i. In each connected induced internal module graph, path length≤w−1; pair variance identity and path Cauchy give V_in=∑_{i,r in i}(t_r−μ_i)²≤w² E_total, where E_total is actual row graph edge energy, since internal edges disjoint across modules (use conservative w²). For H arc s→f(s), compare μ_i−μ_j with actual representative edge R2_s−R0_f(s):

(μ_i−μ_j)²≤3[(μ_i−t_R2_s)²+(t_R2_s−t_R0_f(s))²+(t_R0_f(s)−μ_j)²].

Each outgoing R2 slot appears once and incoming R0 slot once; these are distinct rows. Sum endpoint deviations≤V_in, representative edge energies≤E_total (edge identity kept even for module loops). Therefore H edge energy of μ≤3(E_total+V_in). Using H Poincaré and equal module size w,

∑_r(t_r−tbar)² = V_in+w∑_i(μ_i−mubar)²
≤ [w² + (3w/λ_H)(1+w²)] E_total.

This proves constant actual row gap if ℓ and λ_H fixed. No assertion of expansion for an arbitrary typed highgirth lift, nor of base high girth: these base inventories contain short cycles.

**Existence of suitable module expanders without hidden assumptions.** Fix ℓ=24. Take ℓ independent uniform permutations π of m vertices; directed arcs i→π(i) give balanced out/in degree ℓ (loops and parallel harmless). For any fixed S size s≤m/2, if outgoing crossing arcs≤ℓs/8 then at least 7ℓs/8 among ℓs positions map inside S. For any chosen t such positions, in one permutation probability all chosen map to S≤(s/m)^t for their count by sampling without replacement; independent permutations multiply. Union over choices yields failure≤binom(ℓs,7ℓs/8)(s/m)^(7ℓs/8). Union over choices of S, using binom(m,s)≤(em/s)^s and binom(ℓs,ℓs/8)≤(8e)^(ℓs/8), yields total probability

≤∑_{s=1}^{floor(m/2)} [ e (8e)^3 (m/s)^(−20) ]^s
≤∑_{s≥1} [ e (8e)^3 2^(−20) ]^s < 1,

because e<3 and base coefficient≤3·24^3/2^20<1/20. Thus there exist connected H with directed outgoing edge boundary>ℓs/8=3s every s≤half. Balanced in/out means undirected crossing multiplicity twice outgoing, expansion h_H≥6, max degree Δ=2ℓ=48 including loops. For completeness elementary spectral estimate λ_H≥h_H²/(2Δ)≥3/8: subtract median of any scalar vector, separate its positive/negative parts supported on ≤half, coarea ∑|g_u²−g_v²|≥h_H∑g², and by Cauchy this ≤sqrt(E(g)*2Δ∑g²). Sum for positive/negative parts (original energy dominates sum), and median shift squared norm ≥mean-centered norm. Loops contribute zero and only loosen bound. This is an elementary existence proof of bounded-degree modular expanders; no external random lift theorem needed. One may choose any such H, calculate Euler permutation, verify actual row spectral gap via exact matrix certificate. No new large expander sampled here.

## 5. Ill-scaled measured factor defeats global planar concentration but not our theorem

On the actual carrier §4 take orthogonal latent axes e0,e_i, real factor

A=h e0, B_i=e_i, C_i=−h e0−e_i,

with rational h∈(0,1]. Exact homogeneous row sums, all nonzero, full rank m+1 even when h tiny. For module i under common Gaussian, A owner iff its two partners G_i and −G_i−hG0 have same sign. Conditional on G0, G_i lies in interval between0 and −h G0; probability ≤h|G0|/sqrt(2π). Average ≤h/π≤h. Thus for any pair of modules, A-owner discrepancy probability≤2h by union bound, even without independence between module flags. Every B,C material has three identical module partner types; no owner discrepancy there. Each A material has one predecessor row possibly from other module and two own rows, only two possibly disagreeing comparisons, each ≤2h. Hence

∑_e p_e ≤4 h mℓ =(4/3)h N.

Take h→0 to get o(N) owner objective and actual deterministic legal near certificate from smooth CE. In contrast normalized B_i=e_i repeated ℓ times each, independent orthogonal across m modules. Any plane of rank≤2 captures at most 2ℓ squared B energy, so entire physical normalized leakage≥ℓ(m−2)=(N/3)(1−2/m). Actual row expansion uniformly positive on the family in §4. No contradiction to spectral stability: norm ratio R= sqrt(1+h²)/h diverges, and each local row's B/C pair approaches opposite projective lines while A is tiny raw norm. Within-row matching yields low owner parity mismatch without implying B/C direction close to shared A. This is the genuine rank-one-degeneracy/ill-scaling bypass. If raw factor norms stayed comparable, descriptor proof would rule out simultaneous three phenomena (expansion, small owner mismatch, large planar tail), even if local Gram rows nearly rank1.

Actual logical family remains trivial exact YES via A selected, and factor is supplied analytical certificate, not discovered by arbitrary bank method. It is a distinction in rounding geometry, not a complexity lower bound.

## 6. Fixed exact arithmetic controls

Sibling JS reconstructs Euler circuits, actual proper cubic rows, real normal row identities, rank mod2 and prime101 (matching explicit independent chart), physical row multigraph degree6/connectivity, exact rational row covariance matrices/variance/edge energy and true material plane tail. Fixed module H examples:
- m3,ℓ2 offsets1,2 modulo3, underlying doubled K3; actual N18, rank4, 54 row edges; h=1/8, raw norm ratio²65, min actual row-plane normalized leakage 516/65, any-plane lower2 from B alone, owner comparison upper24/8.
- m5,ℓ2 offsets1,2 modulo5, underlying K5; actual N30, rank6, 90 row edges; h=1/64, ratio²4097, min actual row-plane leakage65544/4097, any-plane lower6, owner comparison upper40/64.
Both exact true A word, proper distinct row IDs and degree3 verified. This is fixed proof arithmetic, not asymptotic stock experiment. The random permutation expander-existence argument above is analytical only; no random production stock generated.

## Scope

Row covariance stability forces global planar leakage from small Gaussian owner mismatch precisely under measured bounded raw norm ratio and expansion; no local Gram condition required. Actual expander ill-scaled family demonstrates ratio cannot be removed by merely handling local rank degeneracies. No lower bound on true D, no generic favorable factor acquisition, and no complexity inclusion.
