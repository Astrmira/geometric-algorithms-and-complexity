# Balanced exact-five completion of the actual cheating-aware path source preserves its measured optimum by variable-disjoint contradiction supports

This addendum lifts the previous connected P-M-M signal-network YES/fixed-gap NO source to a true ordinary proper signed balanced exact-five source, without asserting arbitrary MaxSAT preservation of alias completion. The preceding exact signal-network MinSAT theorem gives for L path blocks an actual original source of n=83L-2 variables and m=220L-4 rows, true optimum L for the monotone marked modules, zero for the signed YES variant. Its hard-consistent signal-zero chart pays 2L on all-NO; an actual signal-one assignment pays only L, and a real row-disjoint contradiction lower proves exact physical optimum. We now prove these particular optimum values survive the occurrence-clone completion used in earlier C3 guarded-parity/Fano work.

## 1. Actual balanced-five physical completion

For each actual occurrence of each original variable v introduce a distinct real copy. Every one of the m original proper signed rows becomes one semantic physical row on its three actual occurrence copies (preserve signs). Connect the copies of each original variable of degree d_v by a path of d_v-1 equality links. All original variables occur. Total copies=3m; total links=3m-n.

Each actual equality on u,v is enforced at zero defect by two proper rows (NOT u OR v OR f),(u OR NOT v OR f'), with separately fresh guards f,f'. For each such guard use fresh a,b,c and five real forcing rows

    (NOT f OR a OR b),
    (NOT f OR NOT a OR NOT b),
    (NOT f OR a OR NOT b),
    (NOT a OR b OR c),
    (NOT a OR b OR NOT c).

As before, if f=1 first three force a=1,b=0, last two contradict; f=0,a=b=c=0 satisfies all. Each link thus uses eight new guard-packet variables and twelve original physical rows. Every occurrence-copy has one semantic occurrence and zero/one/two link incidences each contributing one positive and one negative; its signs fit a balanced 3/2 five-budget. Each private forcing variable likewise fits (f degree4 signs1+/3-, a,b degree5 balanced, c degree2 one each). Before padding exact counts

    n0=3m+8(3m-n)=27m-8n,
    m0=m+12(3m-n)=37m-12n,
    q=5n0-3m0=24m-4n.

For each old variable choose a desired 3/2 sign budget dominating all current signs; q is total missing actual occurrences. Add a fresh dummy variables, where a∈{0,1,2} makes q'=q+5a divisible by3, each dummy assigned a five-budget. Pad every missing signed occurrence ell by one proper row (ell OR NOT g OR NOT h) with fresh distinct roots. Partition all 2q' fresh roots into triples (u,v,w), add four filler rows with positive sets {u,v},{v,w},{u},{w}, other literals negative. Every new fresh root occurs negatively once in its own pad and twice positive/twice negative in filler; exact five, 2+/3-. Fresh allzero satisfies all pad/filler rows regardless of old assignments. Each old variable now has exactly its desired balanced sign count. All original semantic and equality scopes unique by occurrence/private labels, guard and filler rows distinct sign patterns on their verified private scopes, all physical rows proper and distinct. Counts

    N'=n0+a+2q'=75m-16n+11a,
    M'=m0+q'+8q'/3=5N'/3.

For the strict signal path this gives q=4948L-88, a=(L-1 mod 3) in {0,1,2}, and

    N'=15172L-268+11a,
    M'=5N'/3.

Original actual source connected implies clone/equality/guard core connected. Pads attach to their original variable (or dummy). Dummy groups, if any, can be joined to core using mixed filler triples with fresh roots attached to core; since there is ample core padding this preserves each triple/degree and fresh0 truth. The deterministic replay below simply groups sequential fresh labels, dummies last, ensuring actual connectivity for its L1/L2 cases. General connectedness can be ensured by the explicit mixing choice. Exact balanced five proven at every variable. No native highgirth claim.

## 2. True physical optimum preservation for THIS carrier

For each original P-M-M path block i, take original row subset W_i consisting of that block's pin P_i owner (four rows), adjacent equality P_i-M_i1 owner (four rows), and first marked Fano module M_i1 owner (102 rows). These are intrinsically contradictory in the monotone NO source: all true forces the pin signal zero, equality propagates zero, masked Fano module conditional s=0 has no true word. Crucially the W_i use pairwise disjoint ORIGINAL variable sets V_i, each of cardinality 42 (two signal bits, two pin private bits, two equality private guards, 36 module private bits). They do not include the second module, subsequent link or next block's signals. Some variables of V_i occur in original rows outside W_i, but no V_i overlaps any V_j.

Define each lifted physical contradiction W'_i by taking the semantic occurrence-copy rows corresponding to the actual W_i, and EVERY equality-link row plus its twelve-row complete guard/equality inventory on the clone path of every original variable in V_i. (Per original link this is twelve total physical rows including its two equality rows and ten forcing rows.) No padding/filler rows needed. The complete lifted support intrinsically unsatisfiable: if every row in W'_i true, all counted guards forced false, every counted clone path equal, giving a consistent original Boolean assignment of all V_i variables and hence satisfying all W_i original rows, contradiction. This does not assume ANY physical equality/guard outside W'_i true. Since V_i disjoint across blocks, cloned equality and guard row owners disjoint too; semantic W_i row IDs distinct. Thus W'_i are genuinely row-disjoint physical contradictory subformulas, so every arbitrary complete physical word must pay at least L original physical rows, regardless of cheating on compiler clone equalities or guards.

Conversely take the actual original all-signal-one optimal word of defect L, copy each original bit into all its occurrence clones, set all compiler guards/private forcing helpers to their true witness values and all filler bits0, dummies arbitrary. Every newly introduced actual equality/forcing/pad/filler row true. Semantic row defects unchanged, exactly L. This proves true PHYSICAL optimum L (not merely a consistent upper). For the signed YES source copy its verified all-signal-zero true word, identical completion backfill all rows true and optimum zero. Same balanced-five counts in both comparisons.

Consequently this is a true connected ordinary proper balanced-five YES/fixed-gap NO family, with all-NO gap L/M' >=1/25300 (since M'/L < (5/3)*15172). Its original hard-consistent chart overestimates defect2L, while the physical exact optimum L is retained. No arbitrary MaxSAT preservation: the specific variable-disjoint ORIGINAL contradiction closure is why this lower survives the completion. For general source path contradiction supports sharing signal variables, lifting their full clone paths can overlap and this argument cannot be reused. The previous inner signal-network cut computes original exact optimum, not automatically a completion's exact physical optimum outside this verified closure condition.

## 3. Blind raw scope and fixed deterministic replay

The earlier C3 raw alias-completion parser identifies exact filler groups by true occurrences, forced-false guard groups and binary equality pairs, then quotient semantic rows. Here all original semantic physical rows use distinct occurrence-copy IDs, so their scopes cannot mimic repeated private guard/filler groups. The parser recovers the actual original signal network before the completion (up to alias phases/labels), whose equality/pin/private module chart is verified by the signal parser. The exact original optimum is then computed by its mincut and lifted upper. For this specific family the variable-disjoint W'_i lower closes the full physical optimum. No assertion that arbitrary raw balanced-five formula or arbitrary source MaxSAT compiler can be parsed/solved this way.

Deterministic portable replay graph_signal_exact5_replay.py, output graph_signal_exact5_result.json: predeclared L=1,2 monotone NO and signed YES. It constructs the actual proper source, explicitly enumerates all 128 Fano point words to verify the core minimum one, builds real occurrence copies, all actual guarded links, exact padding/filler rows, checks every physical variable degree/sign and every proper distinct row, verifies full incidence connectivity, verifies genuine original and completed witnesses, and checks the lifted actual support row IDs disjoint. Mathematical lower uses the structural support proof above, not brute-force full-word enumeration. Results:
- L=1 each: original81 vars216 rows, n0=5184,m0=7020,q'=4860, N'=14904,M'=24840; one physical W'_i support3614 rows; true witness false rows1 NO,0 YES.
- L=2 each: original164 vars436 rows, n0=10460,m0=14164,q'=9813 (one dummy), N'=30087,M'=50145; disjoint supports3614/3662 rows; true witness false rows2 NO,0 YES.
All four real full physical stocks pass balanced occurrence, proper/distinct rows and connected incidence. Raw-normalized row hashes and source-size/replay summaries recorded in result. No arbitrary source lower or highgirth claim; these are deterministic constructed controls, not a tuned external stock. No universal NP inclusion.

