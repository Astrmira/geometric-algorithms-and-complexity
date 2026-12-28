# Strict reverse actual separation: global row cancellation submodular NO, unary-marginal BLP value zero

2026-12-28 C7. Analytic actual connected fixedgap NO control complementary to the previous K=5 triangle where ordinary BLP/local modular minorants beat all-gauge Fourier residual-drop lower bounds. Here cancellation across actual row scopes makes the TRUE global physical odd energy submodular after a gauge and certifies NO, while singleton-row and even equal-scope-grouped local BLP with common UNARY marginals have value0. This is NOT a limitation of stronger pair/overlap consistency, and not a generic solver lower, no raw/growing-loggirth claim.

## 1. Positive source module, actual affine odd chart and global cancellation

For each module i use fresh labels F,G,H,P with three force rows

    (F,G,P), (F,H,P), (G,H,P).

Exact-one forces F=G=H=0,P=1 by ordinary row subtraction and 2F+P=1. Odd equations give P=1, F=G=H; exact target needs those same zero pins. Add four free logical phase labels a,b,c,d, fresh u,ubar,cbar,dbar, and complement rows

    (u,ubar,F), (c,cbar,F), (d,dbar,F).

Add defining row (a,b,ubar). Finally four penalty rows with unique fresh output auxiliaries

    (u,c,p1), (u,cbar,p2), (ubar,d,q1), (ubar,dbar,q2).

Thus 3+3+1+4=11 proper distinct logical rows per module, every label occurs. Connect t modules in chain by fresh rows (F_i,F_{i+1},L_i), i=1,...,t−1. All module logical variable IDs disjoint, all L fresh, connected source. Total M=12t−1 logical rows. No logical cubic degree requirement before compiler.

On necessary force-pinned logical odd chart, complement phases are their GF2 complements, defining row ubar=1+a+b ⇒ u=a+b. All final row auxiliaries uniquely given by odd equation (third=1+first+second), cross L_i=1. Thus module's a,b,c,d freely independent, chart dimension4t. Every logical exact target obeys chart; no existence guess. Logical force/complement/cross rows exactly count1 always here. Defining row count3 iff a=b=1, giving ab objective. Penalty rows count3 respectively u c, u(1−c), (1−u)d, (1−u)(1−d), where ordinary Boolean u=a xor b. Hence true logical module odd bad-count

    E(a,b,c,d)
       = ab+uc+u(1−c)+(1−u)d+(1−u)(1−d)
       = 1+ab.                                                  (1)

This is actual row summation, cancellation not a relaxed deletion. Minimum1>0 even after force pins, so no exact logical solution. Direct exact contradiction as well: first two penalty rows exact require u=0 (c,cbar opposite), last two require ubar=0 ⇒ u=1. This does not depend on a,b,d phases.

Flip parameter b to b'=1−b, then E=1+a(1−b'), submodular in these gauge bits: mixed difference −1 for pair a,b', all others0. Across modules sum globally submodular and exactly optimizable (easy NO). The original row terms themselves can be individually non-submodular; it is their ACTUAL sum that cancels to (1). No claim all local row functions gauge-submodular.

## 2. Actual proper connected square cubic physical compiler and objective scope

Use explicit occurrence-cloud construction as earlier notes: for a logical variable X of degree d_X, each cyclic occurrence i has three clones x_{i,j}, j=0,1,2; group A_i and B_i each fresh private split pair. Clone j internal rows on it with respective common A_i and B_{i+j mod d_X} pairs; each group has exactly three distinct clones, each clone two internal rows. Three physical payload copies of every logical row use its three cloned occurrence positions at common j. Thus each clone degree3, each private pair material degree3, all rows proper/distinct. Variable group incidence connected by j=0,1 edges, including d_X=1; logical source connected ⇒ physical connected. Counts total N=21M materials and rows (18M internal,3M payload), here

    N=252t−21.

In physical odd or exact words common pair parity in each group makes all three clones equal; overlap connectivity gives consistent phase X throughout variable. Payloads reproduce logical word. For any logical odd phases choose canonical private pairs (1−X,0), affine in logical bits; all internal rows exact, payloads reproduce logical row counts. Each group's pair parity1+X has minimum selected count1−X, independent among groups; canonical choice attains minimum original physical weight for fixed phases. Exact physical target projects logical exact, which obeys force pins; any logical exact lifts canonically (here none). Thus force-pinned canonical subchart verified existence-safe for actual physical exact decision, objective-preserving split elimination per phase, not claiming contains all split assignments/all unpinned odd words. Independent chart bits dimension4t read from clones of phases a,b,c,d.

Per logical variable canonical W contribution 3d_X X+2d_X(1−X)=2d_X+d_X X. Sum d_X=3M and logical odd count identity sum d_X X=M+2Q3_log. True original physical quantities on chart

    Q3_phys = 3 sum_i (1+a_i b_i),
    W = 7M + 2 sum_i (1+a_i b_i) = N/3+2 sum_i (1+a_i b_i).      (2)

Thus exact global SFM in flipped b gauges gives min physical Q3=3t and W=N/3+2t>N/3. All original physical material counts correctly included. This certifies exact NO using true global cancellation in this chosen chart, no claim all odd words outside chart force pins have these minima.

## 3. Unary-marginal BLP value ZERO even grouping equal scopes

Consider actual physical singleton-row BLP on the canonical chart (or combine all original physical rows whose ACTUAL union-of-readout-support scopes are identical, retaining summed delta table on that same scope). Give every independent parameter a,b,c,d in each module common marginal1/2. The canonical internal row count3 tables identically zero, as are force/complement/cross payloads. Their scopes may be empty or subsets of module parameter coordinates, with no cross-module scope (cross F=0,L=1 constants). Remaining nonzero physical payload tables are three copies each from §1:

* defining row (a,b,ubar): scope {a,b}, delta=ab;
* first two penalty rows (u,c,p1),(u,cbar,p2): scope {a,b,c}, sum of their logical delta tables u=a xor b;
* last two (ubar,d,q1),(ubar,dbar,q2): scope {a,b,d}, sum 1−u.

The specified scopes are actual: auxiliary third normal is XOR of preceding readout normals; union no extra coordinates. Internal row tables on auxiliary-phase scope identically0, so grouping them with these scope factors does not change energy.

For equal-scope-grouped {a,b,c}, choose fair a=b (00 or11 with probability1/2), c independent fair. This has all three required unary marginals1/2; u=0 always, both actual penalty deltas0. For {a,b,d}, choose fair a≠b (01 or10), d independent fair, so u=1 always and both actual penalty deltas0. For {a,b}, fair a≠b gives ab=0. Every other zero-table scope may use independent fair bits (or the matching choice when same scope as one of these). Constant scopes unique empty. Across modules choose these scope laws independently. This provides explicit consistent UNARY marginals and zero expected value in every local grouped table, hence BLP optimum0 since actual energies nonnegative.

Singleton-row BLP also value0 by taking same chosen law on each identical-scope row. By previous equality theorem, any signed individually-submodular local row minorant cone (or equal-scope-grouped cone, any gauge) has lower optimum0, cannot certify this NO by strict positive global bound. In contrast true global Q3 after gauge submodular, min3t exactly. This is a strict actual reverse method separation versus ordinary unary-marginal BLP, including trivial aggregation of identical scope tables.

Important: these local laws DISAGREE on shared PAIR {a,b}: one requires equal, other unequal. Adding overlap pair-marginal equality between those factors immediately disallows this zero law (indeed all zero laws require incompatible relation). Therefore no claim stronger overlap/local consistency or higher-level hierarchy fails. Global SFM cancellation bypasses this particular local relaxation only. Also no claim prior net Fourier solver fails here; on chosen chart it can retain actual globally quadratic submodular expression after gauge. Together with prior strict K=5 BLP>Fourier-drop case, this illustrates complementary measured mechanisms and why neither lower relaxation dominates the other generally.

## 4. Direct actual owner fixedgap lower on unrestricted legal words

For each module i, assign disjoint original physical row set R_i containing every internal cloud row for EVERY logical variable local to module (including F_i's whole cloud with cross-occurrences) and all payload copies of its 11 original module logical rows. Module local variable labels distinct across modules, their internal cloud row sets disjoint, module logical row IDs disjoint. Cross fresh L_i clouds and cross payload rows need not be assigned. If any arbitrary physical Boolean assignment had all actual rows of R_i exactly count1, clone group equations over all its variable clouds force consistent logical module phases, and every module payload exact implies impossible exact module. Therefore every arbitrary physical assignment has at least one original row not count1 in each disjoint R_i, at least t total. No force-pinned/canonical assumption on this allword statement.

For any legal actual word q_j counts row count j, identity 3W=N−q0+q2+2q3≤N gives q0≥q2+2q3. D=q0+q2 (even parity) so Q_bad=q0+q2+q3≤1.5D. Consequently

    D≥(2/3)t,     D/N≥2/(3·252)=1/378

since N=252t−21. True connected proper cubic growing fixedgap NO at uncontrolled short girth, independent of local/global chart relaxation. No generic highgirth lift assertion, no raw stock run.

No general solver lower or claim arbitrary actual acquisition; strict algebraic/physical method separation only.
