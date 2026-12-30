# Actual weighted-basis hybrid: sparse parity pins can rescue many noncoordinate rows at small coordinate-pivot cost
2026-12-27 | B4 | Pure mathematics | Strict genuine affine-chart gain beyond coordinate deletion

The unrestricted factor-two weighted basis method pays original rows whose normal spans are not coordinate in its acquired basis. On structured charts many such rows can instead become coordinate after a few genuine parity pins, even with a large initial paid set. This note gives precise original-coordinate substitution and weighted pivot-hit accounting, an actual finite candidate test, and an explicit connected proper bounded-occurrence raw XOR carrier where one acquired phase pin rescues a linear number of otherwise paid rows with at most three potential physical pivot-hit rows. The family is easy and deliberately scoped; no generic small pin rank, small paid cost or source theorem.

## 1. Actual basis, parity bank and coordinate-pivot cost

Keep a verified actual affine truth chart with free parameter dimension d, presenting every original signed literal truth as its concrete affine readout. Let \(\mathcal B=(b_1,\ldots,b_d)\) be any actual basis of the full truth-normal dual space. Its Boolean evaluations \(z_j=b_j(t)\) are independent actual free coordinates. For example \(\mathcal B\) can be the unretuned weighted-deficit greedy basis of the existing exact rank-two paid approximation. Let C be the actual rows whose genuine readout span is coordinate of rank <=2 in this basis (rows identically true on the whole chart can be recorded true outside structural accounting). Let P be the remaining live actual row IDs, initially paid by the simple coordinate-basis solver. Keep genuine physical row weights w_r if supplied, unit ordinary physical rows otherwise.

Choose ANY actual h-dimensional parity normal bank H in the full current free dual space, express its independent equations in the genuine z coordinates and write the rank-h row matrix M. The intended branch RHS is a vector \(\sigma\in GF2^h\). Choose h coordinate columns J with M(:,J) invertible (true pivot coordinates of these actual parity constraints). Then on that affine branch
\[
 z_J=M_J^{-1}(\sigma-M_{\bar J}z_{\bar J}),
\]
and the remaining \(z_{\bar J}\) are a true independent affine coordinate parameterization of that slice. Every original literal affine function is substituted by this exact formula, retaining its known offset AND the new RHS-dependent offset; no original value is inferred from a guessed target. Every original row's resulting Boolean function is therefore genuine.

For a formerly coordinate row r∈C, its basis-coordinate scope is exactly the set of basis lines it uses (dimension <=2). If that scope is disjoint from J, every literal readout in the row is unchanged as a function of the independent nonpivot coordinates; hence it is automatically still a genuine at-most-two-bit row. Rows whose scope touches J might gain large supports after substitution; conservatively pay those physical rows once, or evaluate their actual new readouts to retain them when applicable.

Define the actual weight of pivot coordinate j by
\[
 \gamma_j=\sum_{r\in C:\, b_j\in W_r}w_r.
\]
The weight of distinct coordinate rows hit by the pivot set J is at most \(\sum_{j\in J}\gamma_j\). A minimum-sum pivot basis for that bound is mechanically acquired by weighted GREEDY linear matroid basis on the actual evaluation columns M(:,j), weights \(\gamma_j\). This computes its exact minimum among all h-column independent bases, not a hidden pivot. The actual union weight may be measured smaller than the sum. No guarantee of low cost follows from h alone, and this optimization does not purport to globally minimize the union weight.

## 2. Actual rescue and safe backfill theorem

For every original row compute the post-substitution homogeneous normal SUPPORT in the nonpivot \(z_{\bar J}\) coordinate basis, i.e. all coordinate positions occurring in its literal linear forms. If the union support has at most two positions, its TRUE Boolean table now gives an exact at-most-two-bit constraint for that branch. This is stronger than only checking its abstract normal rank <=2: two dense independent linear forms need not be coordinate. The support set depends on H and J, not on the chosen affine parity RHS; actual literal offsets and the true Boolean table may depend on the branch values. One may also retain any row identically true in the specific branch after honest table simplification; that can only improve the original paid guarantee.

In particular, a previously noncoordinate row r is rescued if its genuine new literal supports use at most two nonpivot coordinates. (A simple sufficient case is that all missing normal generators of its span lie in H while its contained previous basis lines avoid J; more generally a missing form may become a single basis line modulo H. The actual quotient support test captures this broader case.)

Let R⊂P be the actual formerly paid rows rescued by the homogeneous support test, and Hit⊂C the actual coordinate rows whose scope touched the chosen pivots. All other original live rows outside
\[
 (P\setminus R)\ \cup\ \mathrm{Hit}
\]
are true at-most-two-bit predicates after the substitution (possibly more rows in Hit also remain usable). Thus a conservative measured paid budget for this hybrid is
\[
 w(P)-w(R)+w(\mathrm{Hit})
 \le w(P)-w(R)+\sum_{j\in J}\gamma_j.
\]
These are counts of distinct original physical row owners, not number of normals or logical clauses after aliases. The even tighter actual measured support failure weight after substitution is safe and may be used.

Enumerate all \(2^h\) actual RHS values \(\sigma\). For every branch, encode every retained original actual row's exact local Boolean table on at most two nonpivot bits (with its own original and substituted offsets), forbidding exactly its falsifying bit values by ordinary binary/unary clauses or a constant contradiction. Solve by exact 2SAT. If feasible reconstruct every pivot value by the actual affine formula, then t by the actual basis inverse, then the original physical truth bits and check EVERY original row. Keep the best actual returned word. If the starting chart contains a genuine exact source solution, its parity RHS is one of these branches; all original retained rows in that branch have a genuine satisfying assignment. Thus at least one branch succeeds and the returned true physical word has original defect at most the measured paid budget. An actual physical word may satisfy paid rows too. No failure outside the chart is inferred unless target completeness separately proved.

The work is \(2^h\operatorname{poly}N\) for a supplied bank on the actual finite chart; h=O(log N) gives polynomial, h=O(log²N) strict quasipolynomial. This does not assert a small rank/cost pin bank exists on generic hard inputs. Candidate acquisition can be entirely target-free: for h=1 test actual basis normal lines and other measured nonzero normals (e.g. differences of two actual readout normals), compute their true pivot-cost and exact homogeneous support rescue, and select the best measured conservative price before enumerating its TWO true affine signs. For higher fixed h one may enumerate independent subsets of an actually acquired candidate normal list; no generic efficient search of all arbitrary H is asserted. Rank-density or other previously proved capture mechanisms can propose candidates, but the actual support/cost and original row verification are decisive.

This theorem is a paid acquisition of physical constraints, not a claim that coordinate deletion's structural optimum decreases under arbitrary H without damage. The coordinate cost of a pivot hit explicitly charges the possible destruction of rows that previously were easy.

## 3. Strict actual affine-block family with linear measured rescue at rank one

Here is a genuine connected proper bounded-occurrence source with a blindly recognizable exact affine chart, for which ordinary weighted basis deletion pays linearly many edge rows, while pinning a SINGLE actual normal g rescues them all with at most constant pivot-hit cost. The construction is intentionally structured and easy, no source hardness claim.

Let n>=5, with original quotient truth bits \(y_1,\ldots,y_n,g\) and actual readouts \(q_i=y_i+g\) over GF2. Use the fixed directed cyclic arc list
\[
 i\longrightarrow i+1,\qquad i\longrightarrow i+2
 \quad(i=1,\ldots,n;\text{ cyclic mod }n).
\]
It has 2n distinct arcs, each indegree/outdegree two, with no loops or reverse pair (n>=5). For each arc i→j make a private readout \(p_{ij}=y_i+q_j\) over GF2 and one actual soft positive proper OR3 row on literal variables \((y_i,q_j,p_{ij})\). As a true affine chart predicate this is just \(y_i\vee q_j\), because its third readout is their xor. Also add three distinct actual rank-one soft rows forcing g=0 using true aliases of g, as detailed physically below.

All exact defining hard parity/zero/equality rows are verified identically true on the source affine chart, so are not live weighted-basis rows and are never paid. The remaining 2n soft arc rows have actual normal planes
\[
 W_{ij}=\operatorname{span}(y_i,q_j)
       =\operatorname{span}(y_i,y_j+g)
\]
in theoretical quotient covector notation. Each contains precisely the three nonzero lines \(y_i,q_j,y_i+y_j+g\). The three rank-one rows all have span(g). All their original physical row IDs have unit weight.

The actual weighted-basis incidence rewards on live normal vectors are:
- g has weight three;
- each y_i and each q_i has weight two (two outgoing or two incoming arc rows);
- each third plane normal y_i+y_j+g has weight one, since there are no reverse or repeated unordered arc pairs;
- any helper/free normal outside this live stock has weight zero.

These are ALL nonzero live span normals: y_i and q_i are distinct, g is not in any edge plane, and a third sum with two distinct y coordinates is not one of the first two types. Thus weighted linear greedy necessarily takes g first, then exactly ONE of y_i or q_i for each i (once g is selected the two are parallel modulo its line, and their distinct remaining y directions are independent). The weight-two stock already spans the rest of the live n-dimensional quotient; none of the weight-one third normals are selected. Complete the basis by zero-reward helper directions if any. This description is true for ANY tie ordering among the weight-two actual lines; it is not an assumed preferred basis.

Let E be the indices where the basis picks y_i and Q their complement where it picks q_i. An arc row is coordinate in this actual chosen basis precisely if its tail i lies in E and head j lies in Q (both its first two distinct lines chosen; the third never is selected). The total such arcs is at most \(2\min(|E|,|Q|)\le n\) by the actual indegree/outdegree two. Of 2n original soft arc rows, at least n are therefore paid by the original basis-only solver, while the three g rows are coordinate. This is a genuine measured lower on this basis-selection method's structural paid count, not original physical defect.

Now pin the SINGLE actual normal g, which is explicitly one of the measured basis lines, not a hidden target guess. Its unique basis-coordinate pivot is g itself. The conservative coordinate-hit cost is only three physical rank-one rows (none of the retained coordinate arc planes contains g). On the true branch g=0 all q_i become \(y_i\), and their remaining basis representatives (whichever y_i/q_i was chosen) are the same independent nonpivot normal direction. Every actual arc row becomes the true ordinary binary clause \(y_i\vee y_j\) after its p readout, and depends only on the two corresponding remaining independent bits. All formerly paid arc rows are rescued by the actual quotient support test; the g rank-one rows become constant true on this branch. A true 2SAT solution is acquired and verified, for example all y_i=1 is a genuine exact target. No target need be supplied: enumerate the two actual g signs and solve the real local constraints, keeping the best physical output. Even the conservative structural budget improves from at least n paid rows to at most three, and the exact true branch has zero original defect.

The candidate g is mechanically discoverable by scanning the actual basis lines with the true quotient-support/cost test as in Section 2. There is no requirement to know which live rows shared this phase; if another candidate ties in the measured retention criterion one may use its actual best true backfill. This comparison is between two specific acquisition methods on the genuine chart, not a hardness result about the easy source.

### 3.1. Actual raw proper OR3 realization and safe affine chart parser

For completeness, build a connected bounded-occurrence physical source without a high-degree shared g material.

Create n distinct actual g_i variables and n actual y_i variables. Enforce \(g_i=g_{i+1}\) for i=1,...,n−1 using a private original zero variable z_i per equality and the actual parity equation \(g_i+g_{i+1}+z_i=0\). Force each z_i to zero by four actual proper clauses on the three distinct variables z_i,h_{i,1},h_{i,2}: the four \((\neg z_i\vee\pm h_{i,1}\vee\pm h_{i,2})\) sign combinations. This true local table enforces z_i=0 and leaves the two fresh helpers arbitrary. Each actual parity equation on a distinct proper triple is enforced by the true XOR quartet of four signed clauses forbidding exactly the odd patterns, as in the previous raw parser carrier.

For each i introduce the actual readout q_i with hard quartet \(y_i+g_i+q_i=0\). For each actual directed arc i→j introduce its private p_{ij}, enforce \(y_i+q_j+p_{ij}=0\) by its quartet, and add its genuine positive soft ternary clause (forbids the allzero even pattern on that triple, distinct from the quartet). The chain makes the actual g_i values equal to a single quotient truth bit g. All q_i,p_{ij} are true readouts of the intended affine chart.

Finally introduce six distinct actual aliases \(a_1,\ldots,a_6\) of g_1. Use one shared additional zero variable z_0 forced to zero by its own four-clause two-helper gadget, and for each alias enforce \(a_j+g_1+z_0=0\) by its quartet. Add the three actual proper soft rows
\[
 (\neg g_1\vee \neg a_{2j-1}\vee \neg a_{2j}),\quad j=1,2,3 .
\]
They are distinct rank-one live rows on the actual chart. All actual variables in each physical clause distinct; readout privates and helper IDs ensure all original signed rows distinct. The actual physical incidence is connected via the g chain, the q readout and arc triples and attached true zero/alias gadgets.

Actual counts: n y + n g + n q +2n p =5n principal vars; n−1 equalities each have one z and two helpers (3n−3 vars); alias part six a plus z0 and two helpers (9). Total \(8n+6\) actual physical variables. Rows: n q quartets (4n);2n arc quartets plus soft rows (10n); n−1 chain equality quartets and zero gadgets (8n−8); six alias quartets (24), shared zero gadget (4), three soft g rows (3). Total \(22n+23\) actual proper physical rows. Actual degree <=35 (g1 has one q quartet, one chain quartet, six alias quartets, three g soft occurrences; internal g_i ≤12; y/q ≤14, p5, private z≤8 except shared z0≤28, helper ≤4, alias ≤5). The source is not exact5 and no increasing girth property asserted.

Safe RAW chart acquisition: group actual proper rows by their unordered support triple and inspect their forbidden truth patterns. As in the earlier actual XOR quartet parser, all four odd forbidden patterns on that support force an even parity equation. Separately four forbidden patterns sharing one fixed physical bit and covering every assignment of its two companions force that bit to the opposite value; this is a directly checked three-variable table necessity (our zero gadgets). Append only these true necessary equations and solve them exactly. On this carrier they yield all the stated equality/readout equations and zero constants. They leave the original n y bits, one common g bit and the unused 2n zero-gadget helper bits free. All hard gadget/quartet rows are identically satisfied on this true chart, verified by actual local truth tables, and only the specified soft rank-two and rank-one live rows remain. The helper directions have zero live reward and no effect on the measured quotient support accounting. Exact original target g=0, all y_i=1 (and arbitrary zero-gadget helpers) extends through every true readout.

Thus the strict measured hybrid gain follows from the actual raw source and mechanically acquired affine chart; no supplied target, blind generic solver claim, or hidden basis labels. The weighted greedy tie argument covers all actual tie choices, and the real parity sign is enumerated rather than guessed. No raw run is asserted here; all counts and strict comparisons are analytic.

## Scope

The hybrid rescues actual noncoordinate rows by true affine quotient substitution, at precisely measured actual pivot-hit costs to originally coordinate rows, with exact physical backfill. Its positive guarantee requires a measured small bank H/physical budget and a true exact target in the starting chart; it does not show this on arbitrary hard sources (the fixed N40320 diagnostic remained far from a tiny gap). The strict shared phase carrier shows the rescue gain can be linear, even when the pure weighted-basis selection is forced to pay linearly many rows, and that candidate discovery can be actual rather than hidden. This remains a structural conditional source method and not a universal NP/QP/BPP result.
