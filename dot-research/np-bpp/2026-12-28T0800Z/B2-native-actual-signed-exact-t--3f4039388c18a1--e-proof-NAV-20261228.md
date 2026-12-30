# Terminal-free mechanical paid-axis acquisition via incidence conductance and rational sweep

2026-12-28 NAV. Stronger measured companion to actual axis basis-support hyperedge s-t mincut/heavy-terminal acquisition, paid direct-sum component solver and signed exact-two-of-four legal backfill. Credit standard normalized Cheeger/Rayleigh/sweep (elementary proof here), C7 exact rational spectral pruning, actual basis-support mincut. Remove the need for heavy SINGLE LINE terminals: a low-volume-ratio incidence cut guarantees many clean tuple owners on both basis sides and a large mixed clean region. No general low conductance or source parser. Strict source with no second heavy line, connected axis matroid/growing rank.

## 1. Actual incidence graph of axis supports, conductance -> owner side mass

Use actual real source chart L after target-safe dynamic coloop closure; nonzero local Hadamard axes independent, K signed local sums, W actual equality wires, P prior necessary pins retained. Actual tuple owners n, each source bit max d incident wire edges, original tuple wire graph max degree Delta and verified edge expansion gamma>0. Let rho=1+Delta/gamma. Choose mechanically a basis B of L* among actual nonzero axis dictionary. For each nonzero axis OCCURRENCE a compute exact rational coefficient support S_a subset B, nonempty. Let ell=max |S_a| measured, number actual nonzero occurrences M<=3n. Basis vertices have positive incidence degree (each is itself actual axis occurrence). Construct unweighted BIPARTITE auxiliary graph H incidence nodes: one vertex for each basis line and each actual axis occurrence, edge b--a for b in S_a. All degrees positive; number edges e_H=sum |S_a|<=3ell n. Treat actual support occurrence IDs separately (including parallel equal-line axes), no hidden frequency approximation.

For ANY nontrivial partition S,T of H with cut cost c (actual incidence edges) and normalized conductance h=c/min(vol S, vol T), use induced partition B0,B1 of basis vertices. A crossing actual axis support meets both basis sides and, wherever its axis node lies, contributes >=1 cut edge. Pay each tuple owner having any crossing axis, p<=#crossing axes<=c. Clean axes wholly in one basis side, local nonzero independent. We need ensure many actual owners carrying contained axes on BOTH sides, not merely basis-node counts. For either side X, let d_A(X)=sum degrees of axis nodes there, d_B(X)=sum degrees of basis nodes there. Every internal edge contributes equally, cut edges at most c imbalance, so

    |d_A(X)-d_B(X)|<=c,
    #axis nodes in X >= d_A(X)/ell >= (vol X-c)/(2ell).

Axis node in X whose support is crossing OR wholly in opposite basis side contributes >=1 cut incidence edge. At most c such axis nodes. Hence at least

    q_X >= (vol X-c)/(2ell) - c

actual axis occurrences in X are noncrossing and supported entirely in its basis side. Distinct tuple owners carrying one of these axes at least q_X/3 because at most3 axes per tuple. This counts ALL owners before excluding paid: among those owners at most p paid, and at most k others outside giant below. Thus requirement q_X/3 > p+k genuinely leaves at least one CLEAN giant owner carrying that side. No double count of synthetic edge nodes.

If c>0, h <= 1/(16 ell rho) suffices: vol X >= c/h so q_X/3 >= c[(1-h)/(2ell h)-1]/3 > rho c >= p+Delta p/gamma. For explicit inequality h<=1/16, first term >= (15/16)*8rho =7.5rho, minus1 divided3 >rho for rho>=1. Furthermore

    k=Delta p/gamma <= (rho-1)c <= (rho-1) h e_H
      <= 3ell n h (rho-1) <= 3n(rho-1)/(16rho) < n/4.

Here min side volume<=e_H. The original tuple-wire expansion argument of previous proof then gives unique giant clean component of >n/2 vertices with at most k other clean vertices. Every side X has q_X/3>p+k distinct owners before exclusion, so both basis sides occur inside giant C by above. This is the needed side mass condition without any single line heavily repeated. If c=0, nonempty positive-volume sides (all degrees positive) each contain actual basis/axis vertices, no paid and connected tuple graph; both sides propagate throughout directly, exact solution as in matroid disconnection theorem. Nonempty basis sides automatically: if one had no basis vertex, every axis node in it misplaced, incompatible with positive q_X in small-h case (and impossible c0). Good.

Actual propagation/construction: on a clean tuple, any axis in a chosen basis side makes ALL four ordinary spin readout restrictions to evaluations supported on that side nonzero (nonempty signed combination of independent local axes). Along actual W equality identities this presence propagates to every tuple in its clean connected region. Giant has both sides present, so every tuple has axes in both, chooses U0-supported evaluation leaving some axis zero and all four spin restrictions nonzero. Generic rational evaluation avoiding all giant zeros polynomial (moment curve), extend by zero on B1. Actual full chart retained; every equality holds before signs, including zero coordinates outside. Choose uniform ordinary sign(0)=+1 before local h so all equality wires agree initially. Giant tuples exact-two by opposite-pair and nonzero. Repair at most TWO bits per outside tuple owner (<=p+k) to a genuine tuple state. Thus at most 2d(p+k) violated wires, and actual source physical backfill (unequal wire c_var=0 -> one zero logical payload, exact clouds) yields genuine legal

    D <= 6d(p+k) <= 6d rho c <= 18d rho ell h n.

This is terminal-free conditional productive near acquisition. If h bound yields promised gap witness, true measured decision. No allword target preservation when supported restriction; constructive output verified. If measured h unfavorable, UNKNOWN.

## 2. Exact rational spectral acquisition of low conductance cut (no exact sparsest-cut solve)

For auxiliary H, if disconnected take any component side (positive volume, cut0). Otherwise degrees positive and graph connected. Let degree vector d_H, diagonal D_H, total volume V, ordinary Laplacian L_H. For rational candidate h>0 test matrix

    L_H - (h^2/2)(D_H - d_H d_H^T / V)

PSD by exact rational elimination. Failure yields exact rational negative vector; subtract its weighted mean (both forms kill constants) to get nonzero y with d-weighted mean0 and

    sum_edges(y_u-y_v)^2 < (h^2/2) sum_v d_v y_v^2.

Take weighted median m, f=(y-m)_+, g=(m-y)_+. Both supports have degree volume <=V/2, edge energies sum<=E(y), weighted squared norms sum=||y-m||_D^2>=||y||_D^2. Therefore one nonzero nonnegative f or g has strict Rayleigh<h^2/2. For f chosen,

    sum_edges |f_u^2-f_v^2|
      <= sqrt(E(f) sum_edges(f_u+f_v)^2)
      <= sqrt(2 E(f) sum_v d_v f_v^2)
      < h sum_v d_v f_v^2.

Threshold coarea on f^2 then gives a nonempty cut conductance<h, since every threshold support volume<=V/2 and weighted count denominator sum d_v f_v^2. Sweep exact rational squared levels, compute exact integer cut/volume, return verified cut. This is standard normalized Cheeger upper sweep with explicit rational PSD search, not reliance on numerical eigenvectors. Rational matrix entries, elimination, median and sweeps polynomial bit/time (Gaussian minor bounds).

If any cut has conductance phi, its weighted-mean-centered indicator Rayleigh <=2phi: numerator cut, denominator vol S vol T/V >= minvol/2. Thus whenever phi < h^2/4 the PSD test must fail and verified sweep cut <h acquired. Can search dyadic h <=1/(16ell rho) (initial exact threshold or rational smaller), keep last failing-test cut before success as h halves. For connected graph any nontrivial cut conductance>=1/e_H, so enough O(log e_H) dyadic levels (rational input bit for h0 included); below this threshold sweep impossible hence PSD test must not fail. If optimum phi sufficiently small compared h0^2 (strict), initial failure and final returned conductance h_return <=4 sqrt(phi) (previous h=2h_success, PSD at h_success gives h_success^2/2<=lambda2<=2phi, or elementary indicator). This recovers the usual factor-square-root spectral guarantee with safe constants; if no failure within threshold, no near certificate, not true NO.

A useful sufficient existential condition on the FIXED actual basis: some partition crosses at most c0 actual axis supports and has >=zeta n noncrossing axis occurrences supported entirely on each side, for zeta>0. Place monochromatic axis nodes on own basis side and crossing nodes arbitrarily. Then cut<=ell c0, minvol>=zeta n, so original auxiliary phi<=ell c0/(zeta n). Thus for ell, d, Delta/gamma, zeta fixed, c0/n sufficiently small, mechanical rational sweep produces true legal D/N=O(sqrt(c0/n)) on this actual packet image, combining measured spectral cut and backfill. No fixed basis/balanced partition assumed supplied; basis chosen mechanically, existence conditional in that basis. No general small c0/ell/phi theorem nor generic near-factor arbitrary source. This relaxes heavy individual line premise of previous mincut acquisition.

## 3. Strict connected-axis matroid/growing-rank source lacking any second heavy line

Modify previous paired-wire control transparently: n base all-plus exact-two tuples, Q-layer paired equality wires between ports3,4 for every edge of degree6 connected LPS expander. No P wires at ALL. At each vertex spin parametrization (A_v+P_v,A_v-P_v,-A_v+Q_v,-A_v-Q_v). Q-layer equalities force A,Q common globally; P_v arbitrary independent per tuple. Actual real kernel rank n+2. Base axis A common line n occurrences; local B_v=(P_v+Q)/2,C_v=(P_v-Q)/2 independent with A and all B_v,C_v different lines across v (P_v independent). Static/dynamic coloop coverage stalls all n base tuples.

Add one actual redundant signed tuple connector of four distinct occurrence bits wired by four separate equality owners to ports x_1,x_3,x_1,x_3 of ONE base vertex v0, signs (+,-,-,+), signed values (x1,-x3,-x1,x3). Its axes A+C_v0,0,B_v0; actual chart unchanged, local nonzero axes independent, no new nonzero pin. As preceding proof, V span of P_v,Q has connected axis matroid: four-circuit B_v-C_v-B_w+C_w=0 for distinct v,w, all triples independent. Connector circuit (A+C_v0)-A-C_v0=0 joins A line to V. Thus FULL actual axis matroid connected. All axis lines except A have multiplicity <=2 (B_v0 occurs twice; connector mixed new), so for any nontrivial paid cut with p>=1 the earlier heavy-two-single-line sufficient threshold min mu>p+Delta p/gamma cannot be met in this graph (although direct actual clean giant check may still solve; no stronger failure claim). This makes terminal-free volume guarantee genuinely broader.

Mechanical basis for this control: seed A (largest occurrence count), B_v0 (second, repeated), and independent axis C_v0 from its base tuple, then greedily complete by one B_v or C_v of each other base tuple. All selected actual normal lines independent, span dim n+2. This basis acquisition uses actual multiplicities/local axis readouts and exact independence, not target signs. Frequency greedy with suitable actual fixed tie order also suffices. The other unselected complementary axis at each remaining tuple differs by +/-Q where Q=B_v0-C_v0, so its support size <=3. Connector mixed support size2. Thus ell<=3.

Auxiliary basis support partition A vs V (only one A basis vertex) crosses connector axis A+C_v0 only. Put that crossing axis node in V, all other nodes with their sole support side. Incidence cut c0graph=1; A-side volume=2n+1 (n singleton A axis occurrences plus its basis degree n+1), other side has >=2n volume from V axis occurrences alone. Hence phi<=1/(2n). Rational spectral sweep mechanically yields h=O(n^(-1/2)) and total cut c=O(sqrt(n)), for sufficiently large n meets small-h threshold even without any second heavy line.

Actual tuple graph expansion: doubled Q LPS graph has edge expansion >=1 from rational Poincare>=1 on original; add connector vertex with 4 wires to v0. For any shore <=(n+1)/2 vertices, n even => old vertices at most n/2. If connector included with nonempty old subset, |old subset|>=|shore|/2; otherwise connector alone exits4. Thus gamma>=1/2. Max degree Delta<=16 (12 old plus4 connector), max bit wire d<=8. All bounded. By Sections 1–2 actual near D=O(sqrt(n)), increasingly small ratio despite growing rank, all base local axes independent and full matroid connected. This strict calibration uses standard redundant connector, not hard-instance claim; in fact exact sign solution exists by obvious A phase but acquisition theorem does not know it.

Counts: n base all-plus tuples 17 logical rows each, one connector two negative signs19; Q wires6n plus4 connector, each5 logical rows. R=17n+19+5(6n+4)=47n+39. Prior actual proper connected 21-fold positive cubic N=21R. Output costs use true wire-owner violations and physical legal word; highgirth of LPS alone does not imply highgirth of paired wire or physical inventories (short internal circuits retained). No raw sample, no universal conductance theorem or NP claim.
