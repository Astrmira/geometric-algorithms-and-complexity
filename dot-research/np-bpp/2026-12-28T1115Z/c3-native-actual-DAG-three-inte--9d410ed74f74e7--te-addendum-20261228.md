# Amplitude-free actual three-integer-phase rounding: material sign ambiguity, averaged legal defect, and positivity-list rainbow 2SAT

2026-12-28, C3. Strong extension of actual sign-owner DAG three-prefix rounding: NO indicator/consecutive-ones or bounded coefficient magnitude required for valid actual candidate words. Bound legal defect by COUNT of materials with two positive phases M and COUNT p of nonidentity actual rows, not polynomial coefficient magnitudes or total integer overflow. Exact averaged bound 2M+4p/3; if p=0 improved 4M/3 via integer sign trim. Positivity lists size≤2 give independent exact rainbow 2SAT recourse, can recover three disjoint true targets despite large M/p. Also measured interval-order tail and arbitrary integer solution triple. No generic small M/p or rainbow existence, no raw.

## 1. Three integer phase words with exact coordinate sum1

Use previous actual full-support sign DAG rechart:
repo-ready/c3-native-actual-full-support-sign-kernel-majority-owner-strict-magnitude-DAG-nonnegative-additive-source-exact-rechart-three-phase-consecutive-ones-legal-rounding-blind-dyadic-growing-loggirth-both-shore-obstruction-recovery-proof-20261228.md.
Every actual material (or exact alias class, multiplicities retained) has y_e(t)=c_e^T t−k_e, nonnegative integer c_e, k_e integer, with x_e=1−y_e on P sign and x_e=y_e on Q sign. Chosen defining rows always symbolic identities, any unchosen actual row with coordinatewise coefficient/offset equality also identity; let I all actual identity row IDs, J remaining p=N−|I| rows. Uniform actual x=1/3 yields source t* entries1/3 or2/3. For ANY source ordering, prefix F_i=Σ_{j≤i} t*_j, offsets theta=0,1/3,2/3, define binary sources t_i(theta)=floor(F_i+theta)−floor(F_(i−1)+theta). Their average exactly t* because prefixes multiples1/3. No restriction on resulting y magnitudes in this addendum. Actual
       x^theta_e ∈ Z,          Σ_(three theta) x^theta_e=1        (1)
by integer coefficients and exact linear average. For each identity row r∈I, actual Σ_{e∈r} x^theta_e=1 for EVERY theta because true coefficient identity. Nonidentity actual rows not assumed sum1 individually, but by (1) their sums over phases total3.

This applies more generally to ANY three actual integer candidate words satisfying (1) and integer count1 on some common actual row set I, independently of DAG. In particular choose any two actual integer solutions Az^0=Az^1=1 and z^2=1−z^0−z^1 (integer, A1=3) then (1), p=0. Existence of an integer solution decided polynomially by earlier Smith/Hermite sign proof, can pick the same solution twice or arbitrary integer-kernel perturbation; no guarantee resulting triple useful.

Clamp each integer candidate by positivity b^theta_e=1[x^theta_e>0]. Since three INTEGERS sum1 at each material, #positive phases is exactly1 or2 (all nonpositive sum≤0; three positive sum≥3). Define
       m_e := Σ_theta b^theta_e −1 ∈{0,1},
       M := Σ_(actual material IDs e) m_e.
With alias classes count actual multiplicity, no dedup. M is actual number of materials with two positive phases, an amplitude-free measured quantity, even if integer x enormous. Thus Σ_theta W(b^theta)=N+M. We need N divisible3 (otherwise exact native target impossible by cubic count, reject exact promise YES immediately). All following legal trim quantities integer. This is weaker condition than each x^theta binary but useful.

## 2. Exact averaged physical parity count and legal trim

For every original physical row r define m_r=Σ_(e∈r)m_e∈{0,1,2,3}. Across three positivity-clamped words its three actual row counts total
       Σ_theta (A b^theta)_r=3+m_r.                         (2)
Each material occurs in exactly3 physical rows, so Σ_r m_r=3M exactly. On any IDENTITY row r∈I, each integer x^theta has row sum1, hence clamped counts in {1,2}; its total number of parity-bad phases is EXACTLY m_r by (2). Define B_theta=#identity rows whose clamped count2 at this phase. Then
       Σ_theta B_theta =Σ_(r∈I)m_r ≤3M.                    (3)
No count3/0 on identity rows even for integer overflow of any magnitude.

For nonidentity row r∈J, each clamped count0..3. Number of odd-count GOOD phases has parity equal to parity of their total row sum 3+m_r. Thus if m_r even, total odd implies at least one good phase, at most2 parity-bad phases. If m_r odd, at most3 bad phases, bound2+(m_r mod2). Always ≤2+m_r. Consequently actual total pretrim parity defect across three clamped words satisfies
       Σ_theta D(b^theta) ≤ Σ_I m_r + Σ_J (2+m_r)
                         = 3M+2p.                         (4)
This uses parity defect actual definition; nonidentity count3 odd but not exact-one, which is why not claiming total count-one failures bound (4). Individual rows retained exactly by original IDs.

Let w_theta=W(b^theta)−N/3 be signed integer weight deviation. For identity rows, actual clamped count−1 nonnegative. For nonidentity, each count−1≥−1. Hence by cubic column incidence balance
       3 w_theta =Σ_r ((A b^theta)_r−1) ≥−p.              (5)
Also Σ_theta w_theta=M≥0 by weight identity. Thus at most two phases strictly underweight (all three negative would sum negative), and total deficits Σ(-w_theta)_+ ≤2p/3. Total REQUIRED positive removals over phases
       Σ(w_theta)_+ = M+Σ(-w_theta)_+ ≤M+2p/3.             (6)
For each phase remove exactly (w_theta)_+ arbitrary selected materials. Each flip changes parity defect count by at most3 actual rows; output b'^theta legal. Sum (4)+(3 per removal):
       Σ_theta D(b'^theta) ≤ (3M+2p)+3(M+2p/3)=6M+4p.
Choose smallest measured true parity defect among the three legal words, guarantee
       D_legal ≤ floor((6M+4p)/3)=floor(2M+4p/3).         (7)
All arithmetic with original material multiplicity and physical rows. This is deterministic actual near output, no supplied target/near word, coefficient magnitudes irrelevant. If M=p=0, exact legal D0 forces all rows count1 by ordinary B2 incidence count (also each word identity clamped row sum1 here). If (7) strictly below fixedgap NO threshold, promise YES (not general exact-YES unless D0). No universal small M/p.

Stronger p=0: all three integer words actually solve Az=1. Apply prior verified general integer sign property-B trim
repo-ready/c3-native-actual-integer-exact-one-solution-sign-propertyB-universal-two-shore-XOR-pin-correctness-tight-legal-four-e-trim-centered-four-sparse-cube-Fourier-N15-loggirth-N21-both-shore-limitation-proof-20261228.md.
For each clamped word w_theta=e_theta≥0 integer, pretrim count2 exactly3e_theta, bad-pair multigraph trim e_theta greedily uncovered endpoints gives legal D≤4e_theta. Their sum e_theta=M, so choose phase with min e≤floor(M/3). Actual improved guarantee
       D_legal ≤4 floor(M/3) ≤4M/3.                       (8)
May also independently try both actual sign-shore XOR/pin solvers for each integer phase, even stronger exact on some inputs, no guaranteed one-shore feasibility. All legal outputs completely verified. This supersedes ordinary magnitude-based overflow and previous crude single-phase averaging on general DAG.

## 3. Measured total variation / source order certificate (optional)

For source coefficient row c_e nonnegative INTEGER vector in a chosen source order, append endpoint zeros. Define V_e=1/2 sum of absolute consecutive differences including endpoints. Positive variation equals negative variation, V_e integer. Decompose c_e as sum of V_e contiguous interval indicators with multiplicity: for each height l≥1, take connected components of {i:c_e(i)≥l}; their intervals reconstruct values, total count exactly positive variation (at each coordinate starts as many new intervals as positive increase). No need materialize exponentially many intervals computationally, formula direct from coefficient entries of polynomial bit length. Each nonzero coefficient row has V_e≥1 (uniform transformed y_e fractional, so cannot be zero).

Three-prefix systematic rounding on ANY interval differs its fractional sum by <1 as previous proof. By decomposition, |c_e^T(t(theta)−t*)|<V_e. Since fractional actual y_e* in {1/3,2/3} and integer y_e(theta), get 1−V_e≤y_e(theta)≤V_e (same for x or complement). In particular V_e=1 iff indicator of single nonempty interval, then all three actual x bits0/1 and m_e=0 (they sum1 exactly). Therefore
       M ≤ weighted COUNT of actual materials with V_e>1,
       M ≤ H:=Σ_(actual e)(V_e−1).                         (9)
First inequality stronger than magnitude-weighted tail H; measured signs M often much smaller still, evaluate exact. Identity interval theorem p small and V=1 all recovers legal D≤p from its direct three-binary-phase average (stronger than (7) when p>0; use best applicable method). Even with some coefficient multiplicities or fragmented supports, few such actual material IDs suffices for near bound (7)-(8), no matter how huge coefficients. Existence of good source order not guaranteed.

Optional mechanical order certificate: source columns c_{.,i} over actual material IDs, use weighted l1 distance with alias-class multiplicities as weights. Then
       2 Σ_e V_e = dist(0,col_first)+Σ dist(col_i,col_(i+1))+dist(col_last,0).
Thus minimizing SUM variation is metric traveling-salesperson roundtrip through source column vectors and origin in exact weighted l1. Standard MST traversal+shortcut yields order with cost ≤2 optimum TOTAL variation; measure actual H and M for produced order. This is NEVER a factor2 excess-tail guarantee because baseline N, and no generic small tail; MST lower cost similarly only lower bound for total variation, not directly count M. Exact consecutive-ones / laminar order from previous theorem retains stronger when available. Can test multiple mechanically chosen orders, all actual outputs verified, no need target. No new arbitrary TSP approximation claim beyond standard metric inequality.

## 4. Positivity-list rainbow recourse: ordinary actual 2SAT yields THREE exact valid words

Lists L_e={theta:x^theta_e>0} of each ACTUAL material (physical ID) have size1 or2 by (1). Seek an assignment of one color theta_e∈L_e to each material such that every actual row rainbow (all three phases represented once). For each material with two allowed colors use one Boolean variable deciding which, singleton fixed. For every original actual row, every unordered pair of its distinct actual material IDs, and every color a in the intersection of their lists, forbid choosing both color a:
       (theta_u≠a) OR (theta_v≠a).
This is a binary clause on their Boolean choice literals, simplifies to unary if one fixed, tautology/empty conflict according to fixed values. Handle empty conflict explicitly. At most6 clauses per physical row (three pairs, each at most2 common colors), retain actual row-ID ownership. Can choose per-material colors even if original alias classes grouped for deriving x; verified all-row rainbow then automatically satisfies every actual row, hence all true real aliases if necessary; may instead impose equal class colors, still binary, but not needed. Pair clauses exact iff no equal color in any pair of each actual row. Deterministic exact 2SAT solves via implication SCC.

Success means actual partition into three color classes, each actual row contains exactly one bit selected per color, so THREE disjoint exact-one Boolean targets. Each has W=N/3 by cubic incidence and D0. This can recover exact even with large M and p, not requiring every integer candidate itself exact. Failure of this stricter listed rainbow method is NEVER exact target NO (one true target need not extend to three). Simple actual counterexample: N6 proper cubic from four vertices of K4 as zero materials, two r positives, each edge row its two K4 endpoints plus one r, assign three edge rows to each r. r alone exact YES; any rainbow actual coloring would require four distinct pairwise different colors on K4 vertices since every edge appears in a row, impossible with three. Thus even arbitrary list/triple selection not universal rainbow method, not a complexity lower.

Measured paid clauses: if remove an actual collection of b conflict clauses to make list 2SAT satisfiable (each clause tagged originating physical row), satisfy the remaining clauses. Each nonrainbow row must violate at least one removed conflict, so at most b actual nonrainbow row IDs (or count distinct paid owners if known). Every rainbow row exact for all three color-class words. Since color classes partition N, at least one weight≤N/3; choose smallest or best verified legal one, D≤#nonrainbow≤b. No trim or magnitude assumption. Conversely any coloring with ≤p_bad nonrainbow rows yields satisfiable clause system after removing all ≤6p_bad clauses owned by these rows. Thus standard Almost-2SAT deletion to budget6p_bad (fixed-parameter for clause deletion, classical theorem) can conditionally obtain listed solution with actual defect≤6p_bad; stronger if verified row deletion directly. Not claiming generic small p_bad, not general source NO on failure. This is actual three-disjoint-target recourse from arbitrary integer phase triple, complementary to one-shore graph solvers/general DAG rounding.

All actual outputs rigorously binary/legal and original physical parity checked. Conditional bounds only; no generic favorable ordering, small sign ambiguity, small p, or list rainbow feasibility. No NP/QP/BPP inclusion, no new raw.
