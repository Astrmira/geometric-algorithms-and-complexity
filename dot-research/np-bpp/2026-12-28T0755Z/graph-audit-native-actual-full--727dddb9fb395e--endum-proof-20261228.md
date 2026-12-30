# Actual full-real pair patch compiler: robust Hamming retraction to a true exact word for bounded source degree

Companion to newly verified tetrahedral real-rank-preserving pair-source cyclic input port compiler N=12m. Prior NAV cloud majority/local physical owner correction credited. Here each patch has no extra REAL private axes, and actual cyclic equality rows yield explicit bounded-degree base retraction. No generic highgirth or arbitrary source guarantee, no new raw run.

Use actual compiler of connected simple positive pair graph H of max degree Δ≥1, two tetrahedral patches per edge. Each patch has six materials, four internal rows, two external rows with designated input ports cyclically permuted across all occurrences of each source input. Full real chart ties U0=U1,U; V0=V1,V; W0=W1,W; U+V+W=1 exactly on all-good internal rows. Every original physical material occurs in exactly ONE external row (and two internal). Every source edge represented by exactly two patches; each source input v has cyclic list length l_v=2 deg(v) of patch input occurrences, l_v≥2.

Take ANY physical Boolean word x, no exact, odd or legal assumption. Let Q_int,Q_ext count actual non-onehot internal/external rows, Q=sum. Mark bad patches with at least one internal failed row; because internal rows disjoint per patch, at most Q_int patches. Replace all six bits of each bad patch by some local exact triple (e.g. U=V=0,W=1 and actual copies), ≤6Q_int physical flips. Other patches already real exact internally, hence their copied bits equal and onehot local. Now every internal row exact. Since each changed physical material touches just one external row, total external bad row count E≤Q_ext+6Q_int≤6Q.

Each actual external row contains its own two unpermuted port labels and a designated input from next occurrence along its source input cycle. Under local exact patch condition, its row count=1−(own designated input value)+(next designated value). Thus it is non-onehot iff these two occurrence bits differ. E is EXACTLY total number of directed disagreements along all input cycles, even length2 cycles counted by their two actual external row IDs.

For each original source input choose majority bit across its l_v patch occurrences, with arbitrary tie. Number T of input occurrence bit changes to make them equal:
 if cycle constant, zero;
 if nonconstant, ≥2 directed disagreements (closed binary cycle), minority size≤l_v/2≤Δ.
Hence T≤(Δ/2) E. This counts occurrence aggregate changes before adjusting mates.

Some source edges may have BOTH majority endpoints1. Each such edge has two patches, both originally local exact after first repair, so neither original patch had both input values1. For each of those two patches at least one input occurrence therefore changed to reach the two majority ones. Distinct source edges use disjoint patch occurrence positions, so number of conflicting source edges C≤T/2. Choose a set of at most C selected input labels hitting every conflicting edge (e.g. select one endpoint of each, union) and delete them (set to0). Result is independent set of source graph, cannot create new selected-selected conflicts. Each deleted global input affects at most2Δ occurrence bits, hence at most2Δ C≤Δ T additional changes relative majority aggregate assignment. Overall changed input occurrences relative repaired local patterns ≤(1+Δ)T.

Finally set each actual patch U,V copies to these consistent independent-set bits and its mate W copies to 1−U−V∈{0,1}. Its internal rows all exact; every external row exact because linked input occurrences agree. This is true full original physical exact word (W=N/3). Number of physical flips relative to locally repaired word: at most2 per changed input occurrence; a mate change requires at least one input change in that patch, and costs2 copies. Thus ≤4(1+Δ)T. Adding first repair gives exact Hamming distance bound

 dist(x,X_exact) ≤6Q_int+4(1+Δ)T
                 ≤[6+12Δ(1+Δ)] Q.

Construction deterministic polynomial on verified patch decomposition, no known exact target required. For legal input D actual parity defect, cubic identity gives Q≤3D/2, so bound ≤[9+18Δ(1+Δ)]D. Constants coarse, no optimum distance claim. This is actual allword Hamming retraction to real chart/Boolean exact set for bounded-degree positive pair-source base; if Δ grows factor grows. Source independent-set always easy feasibility, no NP complexity significance claimed. Contrast with arbitrary row-wise real clamping (no guarantee exact): here explicit source cycles and simple monotone independent-set repair yield genuine exact physical output. No generic highgirth lift transfer, because small patch proof loads may fail on raw lifts; no arbitrary ternary source compiler extension.

No new physical stock; analytic theorem using same already verified compiler and actual incidences.
