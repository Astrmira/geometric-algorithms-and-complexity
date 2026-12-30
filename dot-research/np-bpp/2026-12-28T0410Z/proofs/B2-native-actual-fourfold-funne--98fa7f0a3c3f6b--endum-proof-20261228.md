# Compatible missing terminal sinks and exact funnel-only degree-two terminal acquisition in the actual chip-firing guard solver

Concise addendum to the proven actual full-guard material-pair chip odometer theorem (independently root PASS, physical proof-only typed geometry). Correctly distinguish EXTRA absorbing sinks X in the true early set from MISSING true terminal sinks Y erroneously allowed to fire. This adds one precise compatible missing-sink condition under which no new early bit errors occur, and a true funnel-only row-list acquisition observation. It does not achieve arbitrary noisy terminal partition recovery, or known true guard row acquisition from raw. No new random stock run.

## 1. Exact measured terminal I_t from the true FUNNEL-ONLY rows

If given exactly the actual early funnel activation and export row set (ALL stages l=0,...,t−1, including final export rows into I_t, but NOT any terminal J1 rows or original nonguard equality rows), its actual material pair graph is constructed directly (three pair edges per proper row, multiplicities retained). In THIS subgraph:
- seed external input labels appear exactly twice in activation rows, degree4 in pair graph;
- every later early input label has two activation incidences plus one predecessor export, degree6; every early owner has one activation plus two export, degree6;
- each true terminal child input I_t appears exactly once, in its own predecessor export row, hence degree2.
There are no other materials in this true funnel-only row-list graph. Consequently the true terminal sink set I_t is mechanically read off as the pair graph's degree2 material labels. This is NOT a statement that degree2 identifies terminal sinks in the FULL guard pair graph: in full guard all propagated I_t labels have two further terminal-bank row incidences, hence degree6. In that full graph degree4 labels are original external seeds/bulk. Actual row-list distinction essential.

Chip firing on this funnel-only material pair graph with its measured degree2 labels as sinks, actual degree chips on others, yields the exact same early odometer as prior full-guard true-F theorem. Early material degrees/pair-neighbor lists are identical; omitted terminal-bank edges are sink-sink or not incident to early vertices, hence no early toppling changes. All early Lu and plateau-forward arguments unchanged. Thus NO separate terminal dictionary needed IF the true funnel-only row set has been acquired exactly; row-list acquisition still open on arbitrary noisy raw chart. Parent fixed toy true-funnel-only control verified t=1,2,3, no native highgirth inference. Terminal bank row list and true terminal J1 input/owner reconstruction needed separately for full guard word.

## 2. Missing true terminal sinks Y: precise compatibility conditions

Return to the EXACT TRUE FULL guard pair graph G (all funnel+terminal guard rows, no nonguard), true early material set E and true terminal material set F. True odometer u=2t−h on early, u=0 on F, from previous theorem. Recall L_G u=1 on nonseed early input pads, 2 on early owner/seed. For each actual terminal label f,
    L_G u(f)=-1 if f∈I_t, and 0 otherwise.               (1)
Indeed an I_t child input pad has exactly one true predecessor export row whose other materials are its early owner u=1 and a sibling terminal input u=0; its two pair incidences to those contribute −1 and0, all its final-bank pair neighbors u=0. Other terminal labels have only terminal-bank neighbors. This uses the actual true FULL pair graph and counts all multiplicities.

Let proposed non-firing sink set be F minus Y, where Y⊂F is an arbitrary set of MISSING true sinks (these labels erroneously are allowed to fire). Impose the following sufficient true structural compatibility conditions:
(A) for each true early owner, at most one incident terminal child pair edge has its terminal endpoint in Y (only last-stage owners can have any); for all earlier vertices no Y neighbor automatically. Equivalently every last-stage owner has at most ONE of its four actual exported child pads omitted as sink. Count actual pair multiplicities, not abstract set dedup.
(B) each y∈Y has at least TWO incident actual pair edges to NOT-Y vertices if y∈I_t, and at least ONE such edge otherwise. Those other vertices may be true early or terminal sinks. A particularly simple stronger sufficient condition is Y independent in the true pair graph and (A), because actual degree≥4, but independence not necessary. These are conditions on the true misclassification, not claimed detectable from arbitrary raw candidate partition whose true F unknown.

Construct integer candidate upper script U defined by
             U=u + 1_Y
on true materials (u0 on terminal as known), so U=0 on proposed sinks, 1 on missing sinks Y, u on early. For early e, (A) gives
    L_G U(e)=L_G u(e)−#actual pair edges e--Y ≥1.
The only affected early type is last-stage owner with original Lu=2 and at most one such edge; other early labels unaffected. For y∈Y use (1):
    L_G U(y)=L_G u(y)+#actual pair edges y--complement(Y) ≥1
by (B). Thus U is a nonnegative stabilizing upper script for proposed sink set and same initial chips equal actual pair degree at every nonsink. Actual legal chip firing terminates with odometer v≤U by previous least-action proof; no claim arbitrary missing sink set satisfies (A),(B).

In fact every early label keeps EXACT true odometer u. The previous forward plateau comparison applies also for ANY stabilizing script f with this smaller sink set: w=u−f, at true terminal labels F we have u=0 and f≥0, so positive maximum plateau can contain ONLY early vertices. All early still nonsinks, L_G f≥1 there, so at plateau vertex L_G w≤L_G u−1 as before. Nonseed input budget0 includes forward owner; seed budget1 includes some forward owner; owner budget1 includes at least one (indeed ≥3) forward child. Eventual true terminal contradiction proves f≥u on early. Apply to actual v and combine upper v≤U=u on early. Hence v(e)=u(e) every e∈E. At y∈Y, v_y≤1, and its initial chips=actual degree so it must fire at least once in any terminating legal stabilization (incoming chips nonnegative, without firing it would remain unstable). Therefore v_y=1. Conclusion:
                     v=u+1_Y.                           (2)
The only altered odometer labels are the wrongly unfrozen true terminal sinks themselves; **no avalanche damage on early roles** under this actual compatibility condition. The missing sink bit1 need NOT equal that terminal label's true guard role; terminal classification still separately checked.

## 3. Combine with extra sinks in early region

Now allow both Y as above (missing true sinks) and extra absorbing early labels X⊂E. Proposed sink set F'=(F minus Y) union X. Same U=u+1_Y, but set U|_X=0 to obtain U_X. For any remaining nonsink, lowering U at true extra sinks only increases its Laplacian, hence U_X is still a stabilizing upper script. Actual odometer v≤U_X. In particular v≤u on early (zero on X), and v≤1 on missing terminal Y. For every true early coordinate let w=u−v≥0; on true terminal F, w=−v≤0. Define T={true early labels with w≥1}. All w outside T ≤0 (including possibly −1 at missing sinks), so each actual pair edge from T to its complement contributes ≥1 to sum_{T} L_G w. The old cut identity still holds because |u_i−u_j|≤1 on every edge incident to early (terminal-terminal diff0); hence
     Σ_T L_G u ≤ paircut(T) ≤ Σ_T L_G w.
For nonsink early v in T\X, L_G odometer≥1 implies L_G w≤L_G u−1. At extra sink v=0, L_G odometer≥−d(v)·2t ≥−12t because U_X max≤2t for t≥1 (Y values≤1). Thus L_G w≤L_G u+12t there. As before
                   |T|≤(12t+1)|X|.
Thus under compatibility Y, adding simultaneous extra sinks still incurs early odometer-coordinate/parity mismatch count at most (12t+1)|X|, independently of number of compatible missing true terminal labels. Missing true sinks themselves may have wrong classification/bit or unresolved final-bank word. This is a one-sided structural sufficient condition, not a claim arbitrary missing-sink sets benign or robust acquisition of F. Candidate actual partition soundness/verification, true guard rows acquisition and terminal-bank exact constraints as in mother unchanged. No NP conclusion, no new raw replay.
