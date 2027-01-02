# Three-axis dyadic grid charging also false: actual arbitrary-D counterfamily

The global row/absolute-column grid Hall conjecture was false. Adding the natural diagonal direction (same relative offset e-lambda) repairs that earlier exact family, but the enlarged three-axis certificate conjecture is itself **false** on the actual family proved here. The original weighted no-four-cap inequality remains open and is not disproved.

## 1. Expanded finite Hall certificate

Use the same exact regular dyadic grid, demand x, slack s and nonnegative tail reserve g=1-W_tail. Permit each demand to use any slack in its own row y, absolute column c, **or relative offset d=c-y**, or the global reserve. This is a finite fractional flow after retaining slack cells in each relevant demand column or demand offset (union, not double count), and aggregating every other unused row capacity into a row-only supply. For any selected demand subset, its neighbors are exactly all slack with a matching row, column, or offset from the subset plus g. Thus max-flow/min-cut gives exact sufficiency and necessity:

    for every R,C,O,
      sum of demand at cells with y in R, c in C, c-y in O
        <= g + sum of slack at cells with y in R OR c in C OR c-y in O.

As before this is an exact characterization of the certificate model, and success implies W<=D+1 by conservation; no universal success claim follows. The finite graph and exact dyadic arithmetic proof are unchanged apart from retaining the union of two relevant slot families per row.

It repairs the earlier row/column counterfamily constructively: for its source row zero red bonus at offset i, assign it the vacant slot at relative offset i in later regular row i (that row contains only its anchor). The capacity equals its exact bonus, every such supply distinct, and all bonuses are paid even though tail reserve is zero. This is a natural forward diagonal transfer explaining the old failure, not a universal solution.

## 2. New family with no spare capacity on any of the three axes of a single demand

Take any integer D>=5 and X=1000. Start with source bank

    h0=(0,0), a=(1,1), p=(2,4).

For r=1,...,D-1 insert two points in each subsequent group,

    h_r=(rX+2,(r^2-5)X),
    q_r=(rX+4,(r^2-5)X+4r+3).

Then append tail h_D=(DX+2,(D^2-5)X), followed by high final z=((D+1)X+2,1000(D+2)^4). All points are in increasing x.

### Actual signs and absence of four-caps

Each low anchor is on the parabola y=X(((x-2)/X)^2-5). Each q_r lies 3-4/X above that same parabola at its x. The slope between any two points of distinct low groups therefore differs from the exact parabola long slope by at most 3/(X-2), tiny compared to the slope separations below, uniformly in r; this follows by subtracting the two bounded vertical perturbations. Thus three distinct low groups always cup. The local h_r→q_r slope is 2r+3/2. For a later low group s=r+1 its outgoing long slope from q_r is close to 2r+1 and lower than this local slope, so the turn h_r,q_r,target is cap. If s>=r+2 it is close to r+s>=2r+2 and strictly higher, so the turn is cup. One earlier group point followed by h_r,q_r cups, since incoming slope is at most approximately 2r-1, less than the local pair slope. This also applies to a target h_D, which is the sole point of its group.

For any source bank point (i,i^2), i=0,1,2 and any low point v with normalized coordinate z=(x_v-2)/X, its incoming slope is <z: the numerator minus z times denominator is -5X+delta-i^2-z(2-i)<0, where delta=0 or 3-4/X. This is less than any subsequent within- or cross-low-group slope. Hence any source point plus two low-group points cups. Two source-bank points plus a target low point may cup or cap, but never collinear: the source pair lines have slopes 1,2,3 and integer intercepts 0,0,-2. Substituting h_r in their line equations leaves a nonzero residual constant 2 or 4 modulo X, impossible. Substituting q_r gives a residual congruent to 1 or 3 modulo 4, impossible because X is divisible by four. The source triples are a strict cup. All triples ending at final z cup by its dominating height (old pair slopes and extrapolations are bounded by O(XD^2)). Therefore GP holds. A cap involving two source points is followed by a cup because one source and two low points cups; a cap in the low sequence must involve a complete same row pair as first two with target in the immediate next group, and the following turn is cup. No four-cap exists.

For the final tail h_D, every pair of source points followed by h_D cups because its incoming long slope exceeds three when D>=5: D^2-5>3D and X is large. Combined with the preceding low-group rules this will matter for its smaller final E label.

### Legal labels and ranks

For source bank h0,a,p use E=t=1,1,2. For regular low groups r=1,...,D-1 set

    E_h_r=r+1; t_h_r=1 for r<D-1, t_h_(D-1)=2;
    E_q_r=r+2; t_q_r=2.

For tail h_D use E=D,t=1; final z use E=D+1,t=1. Always F=D+t-E.

A cup path among low groups can use both h_r,q_r only if it then skips the entire immediate next group (otherwise that turn caps). Every extra same-group vertex on a path can thus be charged to a distinct omitted next group, except for the last group if the endpoint is q. Consequently U from a low group r to h_s is at most s-r, and to q_s at most s-r+1. C=2 can occur only when start is h_r and target is in the next group (the cap through q_r); otherwise C=1. In a cup from a source-bank point, using two source vertices before a low group requires that group index be at least 3, since all two-source turns into low groups one and two cap. The additional source vertices are paid by those skipped groups. Thus U from source bank to h_r<=r and to q_r<=r+1, with C<=2. At tail h_D, C from any source point equals one by the special high-y condition above. All turns to final high z cup, so C=1 and U increases by at most one relative to the low-group bounds (or source bounds), using the same skipped-group argument.

These bounds directly prove every pair inequality E_target-S_source>=U+C-1. Source S=0; in regular low groups S_h=S_q=r except weak top h_(D-1) with S=D-2; tail h_D S=D-1, final S=D. For immediate next-group cap from h_r, the regular target E=r+2 or r+3 exactly accommodates U+cap increment; the special top weak h has F=2, and the smaller tail E=D is legal because the only such incoming cap can start at weak h_(D-1), whose S=D-2. Other old sources have C=1 to tail. Individual incoming cup ranks are bounded by the same count (source bank 0,1,2; low h_r<=r,q_r<=r+1; tail h_D<=D; final z<=D+1). All outgoing cap ranks <=2; top q_(D-1) and tail h_D have at most one, final zero. The displayed F labels cover them, so the whole table is legal.

### Exact actual backward states

The final z is state lambda=e=D+1 and tail h_D has lambda=e=D, since every incoming turn to h_D followed by z cups. In regular row r, outgoing to next h_(r+1) has state r+1, and from q_r the successor h_(r+2) (or final z in the top row) supplies a cup term r+1 for the incoming edge from h_r. Its next-row cap term is r+2 because t_q=2; all later cup targets give >=r+1. Thus A_(h_r,q_r)=r+1. Earlier-group incoming edges to q_r have cup successor turns and attain its singleton minimum r through h_(r+1). Therefore lambda_q=r,e_q=r+1. For h_r, incoming earlier-group turns to its q_r and later points cup, and the outgoing q_r state r+1 gives lambda=e=r. This induction includes the top h weak fee two, with the same E and state. For the source bank, outgoing states to low h1,h2 are small cap terms for its earlier bank predecessors; the first low anchor has state one, creating lambda=0 and cap-boosted e=i for source a_i indices i=1,2. Later low cup targets (r>=3) have state>=3, so cannot reduce e<=2. Source h0 has e=lambda=0.

Consequently actual states are:

    source bank (lambda,e)=(0,0),(0,1),(0,2);
    each regular h_r: (r,r), q_r: (r,r+1), 1<=r<D;
    tail (D,D),(D+1,D+1).

This also follows directly from the integer replay for every D tested.

## 3. Minimal single-demand three-axis Hall cut

Source row zero has weights 1/2,1/2,1/4 at offsets 0,1,2. Its only slack is vacant offsets>=3 of total 1/8. A demand of 1/4 occurs at (row 0,absolute column 1,relative offset 1), as in the earlier seven-point obstruction. Absolute column one has no other slack because h1 fully occupies its zero slot. **Every regular row's offset-one slot is occupied**: source by fee1, all low groups by fee2 q_r, exactly its baseline 1/4. Thus relative-offset axis one has no slack. Tail has two fee-one points, so g=0. For the single demand, the full enlarged neighbor union R={0},C={1},O={1} supplies only 1/8, strictly less than 1/4. Even the natural same-offset diagonal repair cannot pay it.

Actual total weight remains

    5/4 + (D-2)*(3/4) + 1/2 + 1 = 3D/4+5/4 <= D+1

for D>=5. This is not a weighted counterexample. It requires diagonal/cross-row compensation to use *different relative offsets too*; one can always add more unconstrained arcs until flow becomes equivalent to simple total mass, but that would not explain the geometry. Any useful larger graph needs a rigorous reason such arcs arise (e.g. the actual activated barrier surcharge and escape geometry), not arbitrary axis accumulation.

## 4. Exact controls

The native-compatible verify.js implements the three-axis finite exact max-flow, recomputes true integer GP, no4cap, pair ranks, legal labels, complete backward states, exact dyadic supplies and single Hall cut. It tests 3,200 random actual GP/no4cap stocks with three legal modes, repairs all 29 actual original row/column cut family members n=2,...,30 by same-offset credit, and defeats the new enlarged flow on every one of 36 constructed family members D=5,...,40. In total 9,665 tables: 9,629 pass, exactly the 36 explicit new family stocks fail; their single-demand cut is the displayed 1/4 versus 1/8. The smallest supplied member has D=5 and 13 points. This is a complete analytic family for all D>=5, not a claim of smallest possible point count or an empirical prevalence statement. verified.json plus repairs.json and failures-01/02.json preserve exact data.
