# Actual guard funnel material-pair chip firing: exact odometer decodes ALL early roles given true terminal sinks, and quantitative extra-sink error bound

This is a new conditional deterministic graph-theoretic recovery on the already verified true sparse-seed FOURFOLD funnel guard construction, using the sandpile least-action principle and a true integer Laplacian potential. No seed proofs needed. With the actual true guard rows and actual terminal-bank sink label set supplied, a polynomial chip firing computes the exact reversed layer height, whose parity yields the true canonical pad/owner bits. Measured candidate partition verification is possible; if extra absorbing sinks are added but none of the true terminal sinks omitted, can bound resulting odometer-coordinate discrepancies by O(t) per extra sink. False INTERNAL terminal labels (missing sinks) and obtaining the correct true guard subgraph / sink partition from raw data remain separate, unresolved acquisition questions. No general B2/NP solver, arbitrary guard graph chip-decoding claim, or new physical stock experiment.

Mothers: actual sparse external seed/fourfold funnel/terminal J1 guard construction (independent NAV PASS); actual uniform integer guard gap and normalized LP recovery; bounded seed-parent facts and one-sided missing-role trajectory coverage. The present proof avoids all false seed facts if the terminal sink premise instead holds, by an unrelated chip-firing integer potential. Standard Abelian sandpile least action is explicitly proved below for this specific use rather than cited as a black box.

## 1. Actual material pair multigraph and true reversed layer potential

Use EXACTLY the true full guard rows of one actual sparse-seed funnel primitive, after inherited actual same-type proper highgirth repair. For every actual guard row with its three distinct material IDs, introduce its three undirected pair edges in an ANALYSIS multigraph G_pair on true guard MATERIAL labels alone (not the physical bipartite incidence graph). Count multiplicities of repeated unordered pairs if any. Every actual material of guard degree d_guard appears incident to precisely 2 d_guard pair edges, because two other labels per row. In this guard construction true original external pads (seeds and bulk) have guard degree2 and thus pair degree4; every other true guard material degree3 and pair degree6. DO NOT include the omitted original external-to-nonguard equality incidences, any actual non-guard source/equality row, or inferred missing row. This is the actual guard subgraph criterion. If only a predicted/noisy guard row set available, the following exact harmonic identities are NOT automatically valid, even with known terminal sink labels. That acquisition is an additional hypothesis.

True early funnel: stages l=0,...,t−1, actual input pads I_l, owners O_l, each activation row two I_l pads + O_l owner (one actual activation occurrence per owner, two activation occurrences per input pad); each owner has two actual export rows, each one owner + two distinct new child input pad labels in I_{l+1}, each child one predecessor export occurrence. Stage0 input pads originals seed external with only two guard incidences. For l≥1 input pad I_l also appears uniquely in predecessor export row. Last-stage child pads I_t belong to terminal standard J1 bank, along with all bulk input pads, final internal pads and final owners. Let F be the true set of ALL terminal-bank material labels, and E all true early material labels I_l,O_l for l<t. Thus these sets disjoint and partition ALL true guard materials. Treat all F as absorbing sinks. All physical rows including final-bank rows contribute actual pair edges, but sink-sink pair edges never influence early topplings.

Define proof-only true height h on materials:
   h(v)=2l for input pad v∈I_l, l<t,
   h(v)=2l+1 for owner v∈O_l, l<t,
   h(v)=2t for every terminal bank label v∈F.
In particular child pads I_t have height2t. Define nonnegative integer reverse potential
   u(v)=2t−h(v)   for all materials, so u=0 on F.
For an actual loopless multigraph Laplacian L_G use integer unnormalized convention
   (L_G z)(v)=d_G(v) z(v) − Σ_{actual pair edges v--w} z(w).
Multiplicity counted in both degree and sum. On early vertices, the integer values are:
- Stage-l input pad l≥1: in each of its two activation rows it meets another input pad of equal height and owner of height h+1; predecessor export row supplies one sibling child pad of equal height and predecessor owner of height h−1. Thus sum of (h_neighbor−h_v) over all six actual incident pair edges is +1+1−1=1, and L_G u=1.
- Stage0 seed input p: two activation rows only, each another same-height seed pad and one owner height+1, so actual pair degree4 and L_G u=2.
- Owner at stage l: activation row two input pads height h−1, two export rows four child input pads height h+1 (even last stage child terminal height2t). Thus L_G u=−2+4=2.
All these identities exact after typed repair, even if actual stage0 input cycles numerous/subgraphs not individually connected. No fake degree from physical row count. In compact form
     L_G u = 1 on nonseed early pads;
     L_G u = 2 on early owners and original seeds.       (1)
Also every early-incident actual pair edge has |u_v−u_w|≤1. At true early label 0<u≤2t. Its u parity is the canonical true bit because u=2t−h and h even on pads, odd on owners.

## 2. Actual chip firing and least-action proof on this graph

Given true G_pair and terminal sink set F, initialize each NONSINK material v∈E with exactly d_G(v) integer chips (one above stable maximum d_G(v)−1). Sink chips discarded permanently (sink never fires). A legal firing of a nonsink v having at least d_G(v) chips sends one chip along every actual incident pair edge, including multiplicities, subtracts d_G(v) at v; any received at a sink disappears. Fix any deterministic queue/tie rule.

A script is a nonnegative integer vector f on materials with f=0 at sinks. Firing each nonsink its prescribed number in any order would produce final chip counts
     chips(v) = d_G(v)−(L_G f)(v) on nonsinks.
For least-action comparison only a *stabilizing upper script* is needed: any such f satisfying L_G f≥1 on all nonsinks, making those final formal counts ≤d−1 (they can be negative formally; no need actual legal firing sequence for f). By (1) the true u is such an upper script.

Ordinary bounded least-action proof here: try to follow any legal firing process. Suppose a next legal firing at some v would for first time make its count exceed f(v). Immediately before that firing, current firing count at v equals f(v), all others ≤f(w), sinks0. Its actual current chip count is
   d(v)−d(v) f(v)+Σ_{w~v} current_firings(w)
   ≤ d(v)−(L_G f)(v) ≤d(v)−1.
This contradicts legal firing threshold≥d. Thus for ANY legal process its coordinate firing counts never exceed f. Taking f=u, process terminates after at most Σ_E u_v ≤2t|E| legal firings (unless already stable earlier). At termination every nonsink stable so the measured actual integer odometer v obeys v≥0, zero at sinks, L_G v≥1. We have v≤u by least action. Each firing updates at most pair degree6 labels; initial degrees/chip numbers integer bounded by actual row count, straightforward polynomial queue implementation, no generic sandpile time claim beyond this explicit upper bound.

We prove conversely every stabilizing upper script f is coordinatewise ≥ u, making the observed odometer EXACT u. Suppose otherwise. Let w=u−f, take maximum positive integer m>0 and plateau T={actual material labels with w=m}. T nonempty and no true sink (u=f=0 there). For v∈T, every neighbor has w≤m, and each edge to outside plateau contributes at least1 to L_G w(v) because integer difference. On the other hand L_G w(v)=L_G u−L_G f≤L_G u−1 by stabilizing condition. From (1):
* A nonseed early input pad in T has budget0 outgoing plateau edges, hence ALL its actual neighbors lie in T, including its two stage owner neighbors.
* A seed input pad in T has budget at most1, but has TWO distinct stage0 owner incidences (actual distinct activation rows/owners; even if multiplicity counted, two actual edges), so at least one forward owner neighbor lies in T.
* An owner in T has budget at most1 and FOUR distinct actual child pad incidences from its two export rows, hence at least three (in particular at least one) forward child pad neighbors lie in T.
Thus from any actual member of T we can move along a true strictly increasing-height forward guard path staying in T: pad→owner in its stage; owner→next-stage child input. After finitely many steps it reaches a true terminal input pad I_t∈F, impossible. No graph connectivity or expansion assumption on the intermediate activation cycles is needed. The forward-path argument is why the plateau comparison holds on this actual inventory, not on arbitrary sandpile systems.

Therefore no f below u at any coordinate. The actual stabilization odometer v is such a script, so v≥u and also v≤u. Unique exact conclusion:
                       v=u.                            (2)
In particular pad/owner classification of EVERY true early material is recovered exactly by v parity. This includes every early seed, even if no true seed-parent facts supplied or arbitrary prior seed facts wrong. No hidden seed IDs used by algorithm; they only appear in proving (1) for its true graph/partition.

## 3. Terminal bank and measured structural acceptance

With the true terminal material set F supplied, every actual guard row whose three labels lie in F is an actual terminal bank row; all others are early activation/export (including export rows with two terminal inputs and one early owner). The final-bank-only subgraph then has exactly its usual J1 input pads of degree2 within THAT bank, and all other material degree3. This identifies ALL final input pad labels, including propagated I_t and original bulk; their missing final-bank incidence outside is respectively predecessor export or nonguard equality. Their true canonical values are all0. Thus after chip firing recovers all early material bits, pin these final-bank input pad IDs0 and use the earlier true J1 pinned GF2 unique-recovery proof (or its exact zero-error real box LP consequence) on the actual terminal-bank rows. Under the already audited true J1 bank good events this returns its exact canonical pad/owner word. Even without probabilistic premise, if the measured terminal GF2 system has a solution of actual integer row counts one, one can directly verify it. Need not know whether input pad was original external or propagated.

This suggests an always-sound conditional exact guard reconstruction test for ANY proposed sink partition, but NOT a guarantee of successful partition acquisition:
1. Given actual guard row candidate list, form actual pair multigraph and proposed F. Run the above integer toppling process for at most 2t |E| firings (true structural cap). If not stabilized, reject this partition candidate.
2. Decode h=2t−v on proposed nonsinks. Require integer h in [0,2t−1] for each early material (true seeds h0 have guard degree2, true later input/owner have correct degree3), and inspect every actual proposed guard row touching a nonsink. An activation row must have two nonsink input-pad heights 2l and one nonsink owner height2l+1; an export row one owner height2l+1 and two child pads height2l+2 (for last stage interpret both child labels in F as height2t). Also verify actual each early input/owner incidence counts of the specified type, actual proper row list, intended terminal-only rows and degree2 terminal input labels; reject any structural failure. This checks true actual row types at candidate's height pattern, not trusting guessed pivot bits or false seed facts.
3. Assign each proposed nonsink its measured v mod2 bit, pin proposed terminal input labels0, solve/verify exact terminal row counts by available appropriate solver (true J1 uniqueness suffices on correct family). Verify **every actual proposed guard row** has integer sum1 in combined word. If an independent full raw task, also check non-guard/shared/source rows and true weight separately; the guard check alone does not verify full raw target.
On true subgraph and true F all these pass by proof. On arbitrary erroneous F or candidate row list the tests may fail and give UNKNOWN, not a NO conclusion about original exact solution. If a candidate passes exact GUARD rows on the TRUE guard subgraph, its resulting full guard word is actually exact there; prior uniform unpinned integer uniqueness of true funnel canonical guard implies it equals true canonical bits on this good family. Mere predicted-row verification when some true guard rows omitted does NOT imply that fact. The test is a verified actual conditional solver, not recognition of an arbitrary partition or hidden source by chip firing.

## 4. Extra absorbing sinks (true terminal set contained in supplied sinks): one-sided O(t) disturbance bound

Still assume the ACTUAL true full guard rows available. Now supply sink set F'=F union X where X⊂E arbitrary extra absorbing early labels (false terminal classification; no true terminal missing). Initialize nonsink chips degree as above, sink firings0. Let v' be its actual stabilization. Define u' equal true u outside X and zero on X. On every remaining nonsink,
  L_G u' = L_G u + Σ_{neighbors w∈X} u(w) ≥ 1
(actual pair multiplicities retained). Thus u' is a stabilizing upper script. Termination and v'≤u'≤u hold by the same least-action proof, with polynomial firing cap. Set w=u−v'≥0 integer (true sinks w0; extra sinks w=u, positive since X early).

Let T={actual labels where w≥1}; T⊂E. Sum Laplacian over T, internal edges cancel:
    Σ_{i∈T} L_G w(i) = Σ_{actual pair cut edge i∈T,j∉T} (w_i−w_j)
                       ≥ |δ_G(T)|
because w outside T is zero integer. Also sum L_G u over the same set equals cut differences u_i−u_j, each at most1 (absolute diff≤1 on early-incident actual edges as checked in §1). Hence
    Σ_{i∈T} L_G u(i) ≤ |δ_G(T)| ≤ Σ_{i∈T} L_G w(i).     (3)
For i∈T\X, stabilization gives L_G v'≥1, so L_G w≤L_G u−1. For i∈T∩X, v'_i=0 (sink), hence L_G v'(i)=−Σ_{neighbors} v'(j) ≥−d(i)·2t ≥−12t, since v'≤u≤2t and actual pair degree≤6. Thus at such extra sink
    L_G w ≤ L_G u +12t.
Sum these two upper bounds and compare (3):
  Σ_T L_G u ≤ Σ_T L_G w
            ≤ Σ_T L_G u − |T\X| +12t |T∩X|.
Consequently
     |T| ≤ (12t+1)|X|.                                  (4)
In particular early material bits proposed by v' parity differ from true canonical only at labels in T, so at most (12t+1)|X| discrepancies (on extra sinks one may use 0 as provisional early bit or count omitted labels). This is an ACTUAL one-sided robustness estimate linear rather than exponential in depth t, valid for arbitrary location of extra sinks and actual known guard graph; no randomness in X. One can refine extra-sink budget using its actual neighbor u depths instead of 2t, not needed. It does not certify terminal recovery if some true early vertices were removed, nor does it assume the candidate solver knows which supplied sinks are extra.

This cut/least-action argument is specific to the true reversed-height pair graph with unit edge differences. If a true TERMINAL sink is instead falsely classified as early interior, the restricted true u need no longer be feasible there (L_G u at an input sink can be −1 from its true last owner), so the comparison v≤u and (3)'s one-sided use break. A false interior can trigger an avalanche; no claim of symmetric error bound, no arbitrary row correction capacity. Also unknown/misclassified guard rows change the actual pair degrees and (1); exact/robust acquisition of the guard subgraph and terminal partition remains to be proved separately.

## 5. Scope

This identifies a genuinely different actual role computation not dependent on propagating seed truth facts: integer chip-firing odometer and its exact true-terminal restricted height. It gives a verified conditional exact physical guard solver and extra-sink perturbation bound, not a solver of arbitrary source constraints, arbitrary cubic inventory, or full raw fixedgap decision. The prior one-sided stage role coverage theorem might help propose terminal partitions, but it does not guarantee absence of false interiors; no such composition asserted. No new random sampling or raw control.
