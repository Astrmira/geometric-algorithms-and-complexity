# Native actual defect bundles: guarded eventwise decreasing shift acquisition and sparse Fourier global progress certificate, with measured near error

2026-12-27. C4. This extends the independently audited bank-free actual fixed-shift acquisition and defect polynomial bundle quotient. The new contribution is a target-independent *global progress certificate*: use individual condition patterns even when their whole pair arc fails, permit bounded actual guards, and certify that some decreasing event is available on every sufficiently defective chart word by exact sparse Fourier linear programming. This is not a generic guarantee that actual progress certificates exist. It credits the earlier C7 actual indicator/Fourier linear-span certificate principle; the physical odd-word movement, guarded bank-free event acquisition, integer progress potential and measured near-error application are the specific argument here. No new numerical stock is tuned.

## 1. Actual chart and pattern events

Let Y=a+K' be a verified nonempty affine GF(2) odd chart in the original proper three-uniform, three-regular physical inventory with N material labels and N rows. Thus all chart words have row counts one or three, and every h in K' is a genuine homogeneous chart direction. Write t in F2^d for exact Gaussian coordinates; y_v=a_v+f_v(t). For each row r, its defect bit is delta_r=1 iff all three actual material bits are one. Since their odd parity is one, delta_r=y_u y_v for any two labels of the row.

Group actual rows by their identical squarefree degree-two defect polynomial in t. Let B be these bundles and w_B their actual row multiplicities. Every member of a bundle has identical defects on every Y-word. Write delta_B for the representative bit and Q(y)=sum_B w_B delta_B(y), the number of defective physical rows. Constant-zero bundles need never move; a constant-one bundle rules out exactness within Y. Retaining constant-one bundles in the measured objective is also valid, but a successful exact cover then cannot occur.

For each affected bundle, conditions prescribe actual bits of its representative row, all-one for a donor or a sink, onehot for a transfer destination. In the earlier theorem, a pair transfer was retained as a whole arc only if every nonempty onehot pattern condition admitted a fixed universal h. Here we retain each individual successful condition, even if the other patterns fail. Additionally we may prescribe a bounded number g of actual material guard bits (any actual labels, in the affected bundles or outside them). These guards are temporary preconditions, not permanent chart pins; a move may change them according to its verified shift.

An event E is a nonempty affine slice of Y given by the chosen representative row condition(s) and these guard pins. It comes with a single fixed actual h in K' certified to do exactly one of:

- Transfer: remove the occupation of one designated donor bundle R and add an occupation to another S, while preserving every other bundle defect. The event prescribes delta_R=1, the particular onehot destination pattern delta_S=0, and the chosen guards.
- Sink: remove all occupations of a specified set of one, two, or three distinct bundles, preserving every other defect. The event prescribes them all defective, and the guards.

On every input in E, the returned h maps to a genuine Y-word with precisely the indicated changes. It is not enough to show the shift works on one particular input.

## 2. Complete bounded-guard bank-free event generation

For b designated bundles and g chosen actual material guards, let W be the span of all their pinned homogeneous forms. Since an actual odd ternary row's three forms sum to zero, rank of the representative row pins is at most two per designated bundle. Thus

dim W ≤ 2b+g.

In a nonzero defect bundle, the defect-one slice of its representative is nonempty and forces every constituent actual row all-one, so all actual material forms occurring in that group lie in the two-dimensional representative span. The precise proof is the annihilator argument from the previous bundle note. Consequently the representative pins determine the prescribed bits of its whole bundle. This remains true with extra temporary guards.

Check the event's actual affine feasibility by Gaussian elimination. Skip empty slices. For each nonempty event, enumerate evaluations of h on a basis of W. Compute by Gaussian membership every actual material label forced zero on the slice: its form must lie in W and its value at a particular slice word is zero. Every such label's h-bit is known under an enumerated evaluation vector. For an unaffected physical row, h is even and either zero or flips a pair. A flipped pair changes the defect precisely when the excluded third material currently equals one. Therefore:

- no forced-zero labels in the row: force all three h-bits zero by linear equations;
- one forced-zero label: its h-bit must be zero;
- two forced-zero labels: their two h-bits must not both be one (this is a check on already determined bits);
- three forced-zero labels cannot occur in a nonempty odd slice.

For a designated changed row, the h-bits are already determined; require exactly two flips with its excluded third prescribed one. Use representatives or verify every original physical row. Solve the remaining linear Gaussian system in K' with the enumerated evaluations and required zero pins. The guards impose only precondition bits, not h guard zero unless required elsewhere.

This is sound and complete for a fixed global shift on exactly the prescribed slice. Necessity of the unaffected checks is actual: if the excluded third is not forced zero, there exists an event-word with that material one, and its defect toggles undesirably. Thus every true fixed shift's evaluation vector passes and its remaining coordinates solve those equations. Completeness says nothing about arbitrary state-dependent h on the unsplit slice.

For b≤3 and a predetermined maximum g, enumerate all pairs/triples/singletons of distinct affected bundles, possible representative conditions, and guard sets of at most g physical material IDs with all their binary assignments. There are N^{O(g+1)} choices (constant b), with 2^{2b+g} evaluation vectors and polynomial exact binary solves each. We may include all earlier unguarded events. Every retained event has an explicit N-bit genuine shift and a full actual verifier. With g fixed this is polynomial; with g=O(log N) it is quasipolynomial, and all ensuing polynomial-in-bank operations preserve that bound. A verified supplied event bank can also be used. No generic small sufficient g is assumed.

## 3. Bounded numerical potential and eventwise descent

Let c_B be a positive integer height for each nonconstant defect bundle (constant ones can also be included), and define actual occupation potential

Phi(y)=sum_B c_B delta_B(y) ≥ 0.

Retain only transfer events R→S with c_R>c_S, and all sink events. Each applicable event strictly decreases Phi by a known positive integer: c_R−c_S for a transfer; sum of c_B on the annihilated set for a sink. This is true even for weighted physical bundles of unequal sizes. A transfer need not decrease the physical defect count Q; the proof measures Phi and verifies the final physical Q rather than claiming monotonic Q. Oddness and the actual chart always persist.

A simple entirely mechanical height choice: construct a directed graph with an arc whenever ANY of its pattern/guard events was acquired, without pretending it is a complete universal arc. Mark bundles occurring in a nonempty sink event, compute shortest directed distance to the marked set, and set c_B=1+distance on reachable vertices, or c_B=B+1 when unreachable (where B is the number of bundles, not a weight). Keep strict decreases. This is merely a candidate choice; no coverage assertion follows from graph reachability alone. Alternatively any acyclic chosen transfer subgraph has integer heights given by reverse longest path plus one, all at most B. Every set of already selected transfer events admitting strict scalar heights is acyclic, so replacing its heights by these bounded integers is legitimate. An arbitrary supplied height function must have a controlled numerical sum; small bit length alone does not bound the number of unit descent steps.

For a chosen bounded height bank, start at any actual Gaussian particular word in Y. Repeatedly find any retained event whose actual preconditions hold, apply its stored shift, and check original physical rows. Every step decreases Phi by at least one, so after at most sum_B c_B≤B(B+1) steps for the above choices the process stops with no applicable retained event. If all defects already zero, stop immediately. The algorithm cannot be asserted to terminate at an exact word without the coverage certificate below. Even if no events are available, the residual can be measured honestly.

This addresses the gap between an acquired event and a useful full transfer network. Different destination patterns may route to different outgoing destinations. We need neither one universal arc for every pattern, nor an SCC containing a sink. Instead certify actual availability of some strict descent move on every relevant chart state.

## 4. Exact sparse Fourier coverage LP

For a nonempty affine condition E in t-coordinates, reduce its equations to an independent system of rank rho, say ell_i(t)=b_i, i=1..rho. Its exact indicator has Fourier expansion on the binary group:

I_E(t)=2^{-rho} product_i (1+(-1)^{b_i} chi_{ell_i}(t)),
chi_f(t)=(-1)^{f(t)}.                                               (1)

Expansion produces at most 2^rho distinct characters (independent ell_i make all sums distinct), rational dyadic coefficients. This equality on every actual chart word needs no numerical approximation and no distribution assumption. Each event has rank at most 2b+g and hence short support. Each defect delta_B is itself an affine-slice indicator of rank at most two, if nonzero, and its Fourier expansion contains at most four terms. Constant-zero is the zero polynomial and constant-one the constant character. Distinct characters are linearly independent over R by exact orthogonality: sum over all t of chi_f chi_g is zero for distinct f,g, and 2^d for f=g. A sparse symbolic character key is just the actual d-bit form f. We can compare coefficients without listing any chart words.

For a fixed retained decreasing event bank, seek nonnegative rational lambda_E and rational mu_B≥1 satisfying the identity of functions

sum_E lambda_E I_E(t) = sum_B mu_B delta_B(t).                       (2)

Each side's Fourier coefficients are obtained by (1). Equating each key in the union of these sparse supports makes this an ordinary exact rational LP feasibility problem of polynomial size in the event bank and its sparse support. One may more simply fix mu_B=w_B so the right side is exactly the true physical Q. The input bit lengths are polynomial; standard exact rational LP feasibility and certificate arithmetic suffice. A returned rational solution is directly verified coefficient-by-coefficient. The equality is pointwise on the whole chart, not only equality under a selected law.

If y is nonexact, some actual bundle has delta_B=1, and the right side of (2) is positive. Hence some event with lambda_E>0 has its actual preconditions true. By construction that event has a genuine stored decreasing shift. Thus the deterministic descent algorithm of §3 cannot stall on a nonexact word, and ends with all physical rows count one after at most the bounded potential steps. Oddness plus cubic degree yields W=N/3. Check every original row. This is an exact YES certificate and algorithm on any chart satisfying the measured LP condition. If there is no exact word in Y, such a verified positive coverage equality cannot exist for a truly decreasing bank on all Y (it would contradict finite descent). LP infeasibility is not a general NO certificate: an exact word may exist even though the chosen event/height bank or the particular coefficient criterion fails.

Signed lambda_E can also safely be used for the implication that some event is active: if none active the entire left side is zero regardless of signs. The nonnegative formulation above is a particularly transparent sufficient certificate. No need to assume a probability law or interpret these coefficients as transition probabilities.

## 5. Measured uniform residual and legal near output

One can weaken exact identity to a measured bound, without requiring it to be uniformly small on general instances. Fix the right hand to the actual Q. Solve the exact rational L1 coefficient regression

minimize E_0 = sum_f | r_f |,
where Q(t) - sum_E lambda_E I_E(t) = sum_f r_f chi_f(t).              (3)

Use nonnegative lambda for the same interpretation as §4, or permit signed coefficients (safe for the stall implication). Linear positive/negative residual variables give a polynomial exact LP over the same sparse character dictionary. Feasible lambda=0 provides a finite initial bound. An independently verified rational solution and its residual coefficient list give a valid measured E_0 even without using optimality. Because every chi_f(t) has absolute value one,

|Q(t)-sum_E lambda_E I_E(t)| ≤ E_0 everywhere on Y.                  (4)

Run the same actual strict descent algorithm. At a terminal word no retained event applies; in particular all its indicators are zero. Equations (3)-(4) give the true physical defect bound Q(y_final)≤E_0. This does not claim Q decreased monotonically during the walk. If it ends earlier with lower actual Q, retain the verified better value. With nonnegative lambda and a fixed bound Lambda=sum_E lambda_E>0, (4) even implies an applicable event when Q>E_0, but finite deterministic descent and direct testing suffice; no quantitative probability lower bound is needed.

For the usual native promise N divisible by three, every odd chart word satisfies 3W=N+2Q, so W−N/3=2Q/3 is an integer. Remove exactly this many genuinely selected physical labels, arbitrary deterministic ordering if desired. The resulting word has legal weight N/3. Each removal changes parity on at most three actual rows, and the starting odd word had zero complement-parity residual. Thus actual legal parity defect D is at most 3(2Q/3)=2Q≤2E_0. Verify W and D on every original physical row. This output is a legal parity word for the native formulation, not a claim it is a conflict-free packing after this simple weight trim. If the required promise threshold is D<epsilon N, a verified 2E_0<epsilon N suffices. A target-exclusive chart is not needed for this direct physical near certificate; only the actual odd chart and returned verified word. No universal small bound for E_0 is assumed. Large residual is a measured limitation (UNKNOWN unless another independent certificate applies).

There is an optional higher-expressivity but still sparse coefficient extension: include features I_E chi_f over a predetermined polynomial-size bank of actual binary character forms. Their ordinary function value is zero whenever their event is inactive. Each feature has at most the same number of character terms as I_E (just multiply each key by chi_f), and coefficient equality or L1 residuals remain exact rational LP/linear algebra on sparse support. Signed coefficients are allowed for this expanded feature bank. If all retained conditions fail simultaneously, every such feature vanishes. Hence the same implication and (4) at a stalled word hold. This is a certificate hierarchy with a chosen finite bank, not a claim it is complete or that a small bank always suffices.

## 6. Strict analytic full-chart N18 control: guards resolve a failure of all unguarded sinks and transfers

Use the previously fixed N18 actual inventory, not a new tuned stock. Its physical labels a,b,c,d,z,p1..p4,A1..A4,B1..B4,T; rows

r=(a,b,z), s=(c,d,z);
(a,c,p1),(a,d,p2),(b,c,p3),(b,d,p4);
(p_i,A_i,B_i),(p_i,A_{i+1},B_i) for cyclic i=1..4;
R2=(A1,A2,z),R3=(A3,A4,T),(T,B1,B2),(T,B3,B4).

All 18 rows are proper and distinct, every material degree three, connected. The full odd affine chart, without the old B1=0 pin, has exactly three independent binary coordinates a,c,A. Direct row comparison as proved earlier gives

b=a, d=c, z=T=1,
all A_i=A, all p_i=P=1+a+c,
all B_i=B=a+c+A.

Every combination of a,c,A gives an odd word and every odd word has this form. Here capital B means the common bit, not the number of bundles. The full chart has eight words. Earlier independent exhaustive acquisition on this same full chart (no new run) found 208 inconsistent, 452 vacuous, 256 nonempty no-fixed-shift, 2 pass among all 918 ordered-pair physical destination-pattern conditions. All 816 physical row triple conditions were nonempty, due to allones, and none admits a fixed universal triple annihilation. That limitation is consequential and preserved.

The complete actual nonconstant defect polynomial bundles of the full chart are:

* R: r, defect a, weight 1;
* S: s, defect c, weight 1;
* C: all four cross rows, defect ac, weight 4;
* L: all eight loop rows, defect A(1+a+c), weight 8;
* H: R2,R3, defect A, weight 2;
* J: the two final T/B pair rows, defect B=a+c+A, weight 2.

Indeed row parity makes each defect the product of any actual pair, and direct substitution gives these formulas. E.g. all loop rows have actual values (P,A,B); defect occurs exactly when a=c and A=1. All six polynomial vectors are distinct and nonconstant. Their actual multiplicities sum to 18. The unique exact word is a=c=A=0, selecting z,p1..p4,T and W=6.

### 6.1 Unguarded bundle mechanism really stalls

In each of the four states a≠c, exactly two bundles are occupied. If a=1,c=0, the occupied set is {R,J} when A=0, or {R,H} when A=1. If a=0,c=1 the symmetric sets are {S,J} or {S,H}. Each has physical defect weight 3. There is no unguarded singleton sink on an occupied bundle in such a state: its weight is 1 or 2, whereas a nonvacuous true annihilation must lower physical Q by a multiple of three.

Nor does any of those four occupied pairs admit an unguarded fixed-shift annihilation. For the pair R,J, a true direction must flip a (to change R), keep c (preserve S), keep A (preserve H). Thus its effect on the three independent chart coordinates is uniquely the a flip. But the allones state a=c=A=1 belongs to the unguarded condition R=J=1, and this shift changes the unwanted cross defect C=ac, contradiction. For R,H, preserving S forces c unchanged, while toggling R,H requires a and A flip; again the allones state belongs to their condition and C changes. The two symmetric cases follow interchanging a,c. No triple sink can be applied to a two-occupation state. An unguarded transfer may change which two bundles are occupied, but preserves their number. Across these eight chart states, the only two-occupation states are precisely the four just listed: the other nonexact states have three occupations or all six. Thus even allowing all unguarded fixed-shift bundle transfers and sinks of size up to three, any walk beginning at a mixed a≠c state stays in the two-occupation class until a sink, and no such sink exists. This is a strict certificate-class limitation on a real chart, not failure of general exact solving.

### 6.2 Six actual guarded/unguarded sink events give exact coverage

Use just one additional physical material guard where needed (g=1). No global chart pin. The following actual events have the stated universal shifts, written in the genuine free coordinates (a,c,A); all original material components are determined by the chart.

1. E_LHJ: L,H,J all defective. This is precisely A=1 and a=c. Flip only A. Because P=1 in this event, all eight loop defects, both H defects and both J defects vanish; r,s,cross unchanged. Sink bundles L,H,J, physical defect gain 12.
2. E_RSC: R,S,C all defective. This is precisely a=c=1, either A. Flip a and c. The unchanged values a+c,P,A,B ensure L,H,J unchanged; R,S,C vanish. Sink gain 6.
3. E_RJ: R,J defective, guard c=0 (actual material c). This forces a=1,c=0,A=0. Flip only a. R and J vanish; all other bundles remain zero. Sink gain 3.
4. E_RH: R,H defective, guard c=0. This forces a=1,c=0,A=1. Flip a and A. R,H vanish; all others remain zero. Sink gain 3.
5. E_SJ: S,J defective, guard a=0. Forces a=0,c=1,A=0; flip only c. Sink gain 3, no other changes.
6. E_SH: S,H defective, guard a=0. Forces a=0,c=1,A=1; flip c and A. Sink gain 3.

The guards are actual physical labels, not latent requests; they simply impose those bit values in the candidate event. Each direction is genuine in the full original affine chart, not dependent on hidden targets. Every claim is direct substitution in the six actual bundle polynomial functions, whose physical meanings were verified above. For each event the earlier bank-free algorithm enumerates it (b≤3,g≤1) and acquires a suitable fixed shift without being told these analytical directions. No new numeric fitting.

On all eight actual chart words the exact identity holds:

Q = 12 I_{E_LHJ} + 6 I_{E_RSC}
        + 3 ( I_{E_RJ}+I_{E_RH}+I_{E_SJ}+I_{E_SH} ).                 (5)

For a=c=0,A=0 both sides zero. If a=c=0,A=1 only the first event applies, Q=12. If a=c=1,A=0 only the second applies, Q=6. At allones a=c=A=1 both apply, Q=18. At each of the four mixed states exactly the corresponding guarded event applies, Q=3. These eight cases exhaust the true affine chart analytically. Thus (5) is a bona fide nonnegative Fourier coefficient identity by character independence, with mu_B=w_B. The fixed-shift acquisition and exact LP can mechanically rediscover a valid cover from the full bounded-guard bank. Set all c_B=1 since these events are sinks, then each move strictly decreases potential. From ANY chart word greedy strict descent returns the exact W=6 physical word, without the previous safe B=0 pin. This is a strict improvement over the unguarded bundle certificate class, not over all existing native algorithms (the chart is tiny and full unit propagation also works).

The same symbolic events and identity repeat on any independently verified fully repeated typed lift of this chart, with all six bundle physical weights and the right-side coefficients in (5) multiplied by the sheet number. The raw defect polynomial method discovers the actual repeated groups (conditional on the verified repeated chart). One additional actual material guard from a repeated class suffices. No high-girth existence or rank-repeat property is inferred from this finite low-girth base. No general random reduction is claimed.

## 7. Final scope

This constructs and verifies a global *actual* coverage criterion that can leverage incomplete pattern arcs and short guard splits, rather than assuming a transfer graph's entire arcs are available. Sparse Fourier acquisition is exact, captures a measured uniform error via a rational L1 objective, and proves actual legal parity D≤2E_0 at termination under bounded numerical heights. The strict N18 full-chart control verifies both the unguarded mechanism stall and a guarded six-event exact coverage identity on every true chart state, including allones. On general high-girth native instances or reduction images, the needed event guard rank or small coverage residual might still fail. No universal NP inclusion follows and no inference of global NO is made from a failed event cover.