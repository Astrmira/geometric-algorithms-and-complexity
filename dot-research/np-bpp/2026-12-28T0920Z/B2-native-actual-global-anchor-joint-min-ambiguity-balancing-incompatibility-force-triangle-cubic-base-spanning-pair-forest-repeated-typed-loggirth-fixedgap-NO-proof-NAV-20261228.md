# Strict joint minimum-anchor ambiguity versus full balancing obstruction on actual fixed-gap typed highgirth family

2026-12-28 NAV. Answers whether mechanical minimum unweighted anchor ambiguity plus native local size balancing can always jointly preserve low ambiguity. Companion to direct native global-anchor graphic parity, universal branch-size balancing and fractional clamp/girth rounding (including final unweighted T -> weighted S entropy). Credit C3 generic actual full-IID typed gap/girth repair and simultaneous legal entropy theorem. Construct actual connected proper cubic base, explicit real fractional p, maximum spanning pairing forest with tiny unweighted ambiguity relative N, persist under all type-preserving lifts/switches. On separately certified fixed-gap highgirth lifts every FULLY balanced maximum forest on SAME p has weighted AND unweighted ambiguity bounded below constant N. Hence cannot retain asymptotically minimum unweighted objective while doing full balancing. This is fixed supplied p and these two certificate conditions, not impossibility of arbitrary LP selection, other balancing objectives, or NP solver. No raw stock sampled.

## 1. Actual cubic base with bounded occurrence force rows and disjoint triangle gap

For any integer s>=2 put t=2s. First construct connected simple cubic graph G on 2t=4s vertices, s blocks each K4 with vertices a_i,b_i,c_i,d_i. For each adjacent pair i,i+1 (i<s), remove socket a_i--c_i of left block and a_{i+1}--b_{i+1} of right block, replace by cross edges a_i--a_{i+1}, c_i--b_{i+1}. Distinct socket edges even though both at a_i in an internal block; each 2-edge switch preserves degrees. Result simple (cross edges between distinct blocks, no duplicated pair), cubic, each block retains triangle b_i,c_i,d_i and edge a_i--d_i; internal block missing at most a-b,a-c so connected. Cross edges connect entire chain. For every Boolean assignment of the 2t vertex bits, each retained triangle has at least one equal-endpoint edge by pigeonhole, s=t/2 different actual edge IDs. Graph has 3t edges.

Make t separate force gadgets on actual materials P_i,z_{i1},z_{i2},z_{i3}, fresh distinct for each i. Three physical rows

    (P_i,z_{i1},z_{i2}), (P_i,z_{i1},z_{i3}), (P_i,z_{i2},z_{i3}).

On true Boolean exact-one values, subtract rows to get all z equal, P+2z=1 -> P=1,z=0. P has degree3, each z degree2 within gadget and one free incidence. Add one physical material for each of 2t graph vertices (F labels). For every actual graph edge uv introduce ONE row (z,u,v) using a distinct spare z; biject all 3t spare labels to edges. This completes all F vertex degrees3 and each z degree3. Actual N0=4t+2t=6t materials, rows3t internal +3t edge rows. Proper distinct rows (fresh force/private labels, z assigned once, graph simple), connected full incidence (G connected, every force gadget attached through its 3 z rows). No positive occurrence compiler needed; this is directly proper square cubic base.

Fixed fractional p: every P bit value1, every z value0, every F vertex value1/2. Each actual force row sum1, each actual graph edge row .5+.5+0=1. Thus A p=1, p in box.

Actual allword gap independent of p. For ANY Boolean physical word let U_int be bad count-one force rows and U_edge bad graph rows. Number dirty force gadgets (some internal row bad) <=U_int. Every good force gadget forces its 3 z=0. At least s graph triangle edges have equal F endpoints. If attached z from good gadget, such edge row count0 or2, bad. All dirty gadgets together can affect at most3 U_int graph rows (each spare label actual edge incidence once), even if all rescue a mono edge. Therefore

    s <= U_edge+3 U_int <=3(U_int+U_edge)=3U,
    U>=s/3=t/6=N0/36.

For legal physical words U<=3 D/2 as standard incidence count, so base D/N0>=1/54. The stronger ALLWORD count-one gap beta=1/36 is exactly what prior typed transfer needs. No base exact target and not just a small contradiction proof; growing fixed gap verified directly. Base itself short incidence-girth, raw highgirth from prior transfer only.

## 2. Explicit maximum native pairing SPANNING tree with almost-zero anchor ambiguity

Use direct native global anchor H+ options, root edge H--a and complementary pair edge b--c for each selected original row (a,b,c). Max independent parity forest rank<=N0, hence k<=N0/2=3t. Choose a spanning tree T_G of G with 2t-1 actual edges, leaving t+1 non-tree edges. The spare z bijection to graph edge rows specified as follows:
* assign t different non-tree edges to z_{i1}, one per gadget;
* choose remaining non-tree edge e=uv and assign to one z_{i3} (say i=1);
* assign all 2t-1 tree edges bijectively to all z_{i2} and remaining z_{i3}.
All labels distinct, no further edge pattern constraint; all true base counts/gap from §1 unaffected.

Select t internal force row options on (P_i,z_{i1},z_{i2}): root H--z_{i1}, pair P_i--z_{i2}. Select every graph TREE edge row (z,u,v) with option H--z and pair u--v, so roots of these are z2 or z3 per allocation, none z1. Before last option, count t+(2t-1)=3t-1. The chosen graph on N0 physical material vertices plus H is a FOREST of exactly 3 components: anchor tree with all P and all z except the one z3 of e, since each P attached to its z2 which now root-attached; one free tree on all F vertices from T_G; and that omitted z3 singleton. Pair/root edges distinct, no intra-component cycle (anchor branches are isolated z1,z3 or z2--P). Select last graph row e=(z3,u,v) with option H--u and pair z3--v. This adds two edges between three existing components, joins spanning tree. Thus k=3t maximum cardinality independent parity forest (N0 edges on N0+1 vertices). Its actual root partners all z=0 except ONE F vertex u with p_u=1/2. Unweighted ambiguity T=sum_root min(p_a,1-p_a)=1/2. In particular min T over maximum forests <=1/2, normalized O(1/t). We don't require prove this is exactly min; upper sufficient. This is a true spanning pairing forest in original physical graph, no signed exact assignment implied by this forest (NO base).

## 3. Repeated maximum forest persists on ANY verified typed uniform lift with same incidence types

Take an actual common-width-L typed lift of this base, every material and row type fibre size L, incidence maps between each row-slot type and material type bijections. Later type-preserving switches retain this fact. Copy the SAME OPTION of each selected base row to every actual row copy, using its actual three material IDs (not aligned sheet guesses). In lifted option graph every actual root material fibre of each distinct base root a has exactly L anchor edges, one to each actual material member (bijection), no parallel H-root duplicates. Root labels distinct across selected base owners. Every selected pair edge b--c of base corresponds to exact perfect matching of its two material fibres (compose the two incidence bijections through row copies). Thus actual lift of BASE MATERIAL PAIR graph (remove H) is ordinary uniform graph cover, base pair graph is forest (because spanning option tree). Each base pair-tree component has EXACTLY ONE base root neighbor to H (spanning original tree: at least one for connectivity and at most one to avoid cycle). A uniform cover of a finite tree is disjoint L copies of that tree: start each copy at one member of root fibre, follow each tree edge's bijection uniquely; no cycles or clashes, projection rooted tree unique paths give bijections to every vertex fibre and cover all materials. Therefore actual pair-edge graph separates into these tree copies with exactly one root material per copy. Global synthetic H attaches each via its one root edge, yielding true spanning tree on N0 L +1 vertices. Option pairs k=(N0/2)L=N/2 maximum by rank. This proof holds after every type-preserving repair since matchings remain bijections; no exact rank or probabilistic event needed for forest existence.

Repeat fractional p from base on every actual material fibre; still actual LP solution by type preservation. Lifted spanning forest unweighted T=L/2 (only F root fibre has ambiguity; others zero), so min over maximum forests <=L/2 and normalized min T/N<=1/(12t)->0 with size of base. The balancing problem in following section is on this SAME fixed repeated p, not choosing new p during swaps.

## 4. Separately verified highgirth typed fixedgap transfer

Use prior C3 actual arbitrary connected proper square cubic full-IID typed lift/loggirth rank-safe compensation and allword entropy theorem, not a new gap claim about arbitrary deterministic covers. Prior jointly-good highgirth exact-rank common-width polynomial-sheet accepted family applies to this actual base (positive proper connected cubic, base short cycles allowed), with type-preserving switches count s_sw=o(N), g=Theta(log N), and simultaneous legal-only fiber ambiguity bound from C3 note c3-native-actual-full-iid-uniform-legal-only-majority-trim-decoder-linear-log-entropy-stability-integer-near-exact-fixedgap-loggirth-addendum-20261228.md §§1–4 (13,423B), previously independently audited and used by C7 one-log typed proofs. On accepted entropy event, for ANY final legal word x, epsilon=D/N, epsilon'=(D+2s_sw)/N<=1/3,

    hbar=(1/N0) sum_true material types min(selected fraction,1-fraction)
           <=40 epsilon' ln(e/epsilon')+5 Gamma_L,
    Gamma_L=12 ln(L+1)/L.

This is simultaneous uniform allword event on original IID lift retained with measured switch allowance, not inferred from final rank/girth tests alone. Width L polynomial large, Gamma_L->0.

Explicit transfer using base allword gap: majority assignment to true type fibres, repeat to physical y. Hamming dist(x,y)=N hbar. Every material bit change affects at most3 actual count-one violation indicators. Thus U(y)<=U(x)+3N hbar<=1.5D+3N hbar. By type repeat U(y)=L U_base(majority), irrespective legality of base majority word. Section1 ALLWORD gap gives U(y)>=N/36. Combine

    1/36 <=1.5 epsilon +3 hbar
          <=1.5 epsilon +120 epsilon' ln(e/epsilon')+15 Gamma_L.

For example epsilon<=10^-6, sufficiently large t/L so 2s_sw/N<=10^-6 and Gamma_L<=10^-4, then epsilon'<=2*10^-6; monotonic x ln(e/x) on [0,1], ln(e/(2*10^-6))<16, RHS <=0.0000015+0.00384+0.0015<1/36, impossible. Hence accepted jointly-good highgirth typed lifts have uniform positive legal gap epsilon0=10^-6 (coarse explicit) for all sufficiently large base. Exact rank/girth/entropy existence imported from separately audited C3 theorem; no new sampled stock. This does not assume lower on any arbitrary deterministic cover, or transfer physical local proof loads unchanged. Only the base allword gap plus prior uniform entropy and measured sparse switches establish result.

## 5. Joint incompatibility for this SAME p, using native rounding and depth entropy

On each of these accepted raw highgirth NO images, choose ANY maximum global-anchor pairing forest and suppose fully locally balanced in branch size potential with ALL owners eligible for swaps (no fixed restrictions). Use the repeated fractional LP point p of §3. Prior exact native fractional rounding theorem gives an actual legal word with

    D <=12 S+6 N/(g-1),
    S=sum_actual anchor roots a [size of its material tree] min(p_a,1-p_a).

Against uniform true gap D/N>epsilon0 from §4, for g-1>=12/epsilon0 obtain

    S/N >= epsilon0/24.

This holds for EVERY such fully balanced forest on SAME p, not just an undesirable optimizer. Moreover balanced rooted tree degree<=3 and total rooted ordinary depth<=N imply sum_A s_A log2 s_A<5N (earlier proof, ball size<=3*2^depth). For any R>=2, weighted ambiguity obeys

    S/N <= R (T/N)+ (5/2)/log2 R,
    T=sum_anchor min(p_a,1-p_a).

Choose fixed R_epsilon large enough that (5/2)/log2 R_epsilon <=epsilon0/48. Then T/N>=epsilon0/(48 R_epsilon)=:delta0>0 for EVERY fully balanced maximum forest with p repeated. No dependence on t,L, though constant tiny. In contrast min T over maximum forests on same p <=L/2 so min T/N<=1/(12t)->0 by explicit lifted spanning forest. Thus no sequence of fully balanced max forests retains asymptotically small/minimum unweighted ambiguity on this fixed supplied LP point. This is a genuine global tradeoff barrier (not just one swap increasing T) on verified highgirth fixedgap NO family.

This does not prove all rounding/LP joint selection impossible on YES or arbitrary instances, nor any solver lower bound. Indeed same raw is true NO so cannot have both conditions sufficient for near witness; the new content is existence of arbitrarily low minimum-T maximum forests nevertheless every fully balanced forest on the SAME p necessarily much worse. In particular an analysis cannot simply minimize T by weighted graphic parity and then invoke full balancing while assuming T remains comparably small. No new raw generation/retuning; explicit base counts/forest and typed-lift preservation proved, highgirth/gap imported only under previously audited joint event.
