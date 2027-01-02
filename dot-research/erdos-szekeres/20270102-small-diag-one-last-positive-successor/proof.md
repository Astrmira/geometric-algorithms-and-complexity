# Small diagonal outgoing hole (1,1): closure unless both final one-column labels have zero true Bheight

This is an actual any-b one-positive-hole result for high W or low W in R, independent of the earlier interior >=2 / non-diagonal detours. Use B=b-1>=2, incoming low nonrow stock N with its unique missing ordinary outgoing ideal H=(1,1), the true ordinary one-column labels T_d=(d,0), d=0,...,B, and original row R={c=b+1}. A matched-complete R_h denotes an actual original R label of Bheight h with its complete actual high column. The fullheight anchor W is high or in R, so any real b-edge ordinary low cap to a matched-complete R_h from a source in N of original incoming edge rank >=B-h gives the established original anchor contradiction after its true high column is appended. The source is not W.

**Theorem.** If at least one of T1,T0 has a positive actual successor anywhere in P, at most one ordinary height h can be matched-complete. Consequently the high-W or low-R-W d2=1 overage is impossible in this case (there must be at least two such matches by the earlier count). This includes every no-dual-shift instance H'=H of the small diagonal hole. The sole remaining small-diagonal case for these anchor configurations has h_P(T1)=h_P(T0)=0 and nonempty dual transport. No assertion is made about W in N.

## 1. Exact ranks and genuine ladders

The ordinary one-vacancy O_N->D_N transport for H=(1,1) is either empty, T1->(1,1), or T0->T1->(1,1), by the cover-step theorem and the three ideals below H. In the empty case I_N(T1)=(B,B-1); in both other cases I_N(T1)=(B-1,B-1). Every T_d for d>=2 has I_N(T_d)=(B,B-d). The ideal at T0 is (B,B) or (B,B-1).

By one-hole-original-incoming-transport-pure-vertical.md, restoring the original full stock does not change these first incoming heights. Thus all good T_d with d>=2 and T0 have original c=b. T1 has original c=b or b-1. In the empty-chain case T1->T0 belongs to the original same-c row and is positive, so the theorem's premise automatically holds.

In all cases the full T_B,...,T1,T0 path is an actual ordinary cap of B edges: strictly nested one-column outgoing ideals have all first-edge outgoing cup ranks one, which enforces every following cap turn. All edges except possibly T1->T0 are positive: good-good pairs are same original rank, and T2->T1 either is same-rank or reverses original c (so cannot negative). In particular the shortened ladder

    T_B,T_(B-1),...,T2,T0

is a genuine positive cap of B-1 edges; T2->T0 is positive by the same-original-c property. Every edge between its good labels has an actual incomingcup2 witness in P (equal c prevents universally appending), and every turn following any such edge is cap.

The full T path is a maximal N cap from actual A0=T_B into T0 with original source incoming rank B. The original I_P(T0).second>=B-1 yields h_P(T0)<=2 by the true ordinary-incoming/B-outgoing complement inclusion. For each good d>=2, I_P(T_d).second>=B-d yields h_P(T_d)<=d+1. Its canonical true maximal N cap from A_d exists, with original source rank B-d; the source row of firstheight B is full because B>=2 and H=(1,1). These are actual ordinary or B caps as stipulated, without identifying the two notions.

If T1 has a positive successor z in P, then for every d>=2 the path T_d,...,T1,z is a positive cap of d edges: its old turns are cap, and the final T2->T1 edge has incomingcup2 because its original c does not increase. If T0 instead has a positive successor z, then the shortened positive T_d,...,T2,T0,z likewise has d edges (same original c at the last old edge forces the final turn). Thus under the theorem's premise every T_d for d>=2 has a true original positive tail of at least d edges.

Every matched-complete R_h, h>=2, consequently follows T_h in x-order: otherwise its edge to T_h reverses original c, is positive L, and prepends that actual h-edge Bcap, exceeding its true height. The original R row is nonwide, ordered increasingly in x and y, and its same-row heights strictly decrease.

## 2. Exclusion of all matched-complete h>=3

If good T_(h-1) precedes p=R_h, its h_P<=h and its true maximum N cap from A_(h-1) has source rank B-h+1. That cap appends to p: either the edge is C, or a positive edge cannot be universally prepending since it would prepend p's full height h beyond T_(h-1)'s own h_P; in the latter case no-four-cup makes the edge universally appending. The resulting actual b-edge prefix qualifies, contradiction.

Otherwise T_h<p<T_(h-1). If the canonical maximum cap ending T_h from A_h appends, its source rank B-h qualifies. Failure supplies an incomingcup2 witness on T_h->p. Insert p into the original full ordinary T ladder in this interval. The turn into p is cap by the preceding equal-original-c good-good T edge (or there is no preceding edge at the initial T_B); the turn after p is cap because T_h->p supports incomingcup2. The next actual edge p->T_(h-1) reverses original c and is L, so no subsequent cap turn is lost. All other turns, including an eventual negative final T1->T0, remain ordinary cap turns. This would give b edges ending N T0, impossible.

Hence only ordinary heights 0,1,2 can remain.

## 3. Two useful endpoint conditions and the pair contradictions

Write p_i=R_i when that height is matched-complete.

* A p0 follows all N labels: its reverse-c edge into one of them would be B from a nonwide height-zero point, impossible. If the full T maximum cap into T0 appends to p0, its source rank B qualifies. Thus in a viable stock with matched-complete p0 the append fails, so T0->p0 is B (indeed supports incomingcup2). In particular h_P(T0)>=1.
* A matched-complete p2 must precede T0. If T0 precedes it, append that same actual maximum cap into T0: the edge is either C, or it cannot be L since T0 has height<=2 and p2 has height2, so it must universally append. The resulting cap qualifies. Also p2 follows T2 by §1. Consequently in a viable stock the canonical maxcap from A2 ending T2 must fail append to p2 (otherwise its source B-2 qualifies). The actual edge T2->p2 therefore supports incomingcup2.
* Any p1 following T0 must likewise fail append of the actual full T cap to T0, hence T0->p1 supports incomingcup2. If h_P(T0)>=1, p1 cannot precede T0 (its reverse-c positive L edge would then prepend the positive successor at T0 beyond its own height1).

We use the shortened positive ladder T_B,...,T2,T0, whose length is B-1, and insert two actual R labels, giving b=B+1 edges. Every joining turn specified below uses a universal L edge or an actual incomingcup2 witness, so this is a genuine cap, not a rank path alone.

**Pair p0,p1.** The first endpoint condition gives h_P(T0)>=1, so T0<p1<p0. The actual sequence

    T_B,...,T2,T0,p1,p0

is a cap: the equal-c edge T2->T0 supports incomingcup2, and failure of appending into p1 supplies incomingcup2 on T0->p1. The cap has b edges, source T_B of original rank B, and matched-complete terminal p0, qualifying.

**Pair p0,p2.** We have T2<p2<T0<p0. The actual sequence

    T_B,...,T2,p2,T0,p0

is a cap: the prior good-good T edge forces the turn into p2 (or T2 is first), T2->p2 supports incomingcup2, and reverse-c p2->T0 is L and forces the following turn into p0. The same b length and original source rank qualify p0.

**Pair p1,p2.** In the original R row p2<p1. We have T2<p2<T0. If p1<T0, use

    T_B,...,T2,p2,p1,T0.

The first turn into p2 is justified as before, T2->p2 supports incomingcup2, and same-c p2->p1 is L and forces the turn into the later T0. This is a genuine b-edge cap ending N, contradiction. If p1>T0, use

    T_B,...,T2,p2,T0,p1.

The reverse-c edge p2->T0 is L and forces the last turn. The b-edge cap has source rank B and matched-complete terminal p1, qualifying.

These arguments also work at B=2: the shortened T ladder then begins with T2, so there is simply no prior turn to verify. They do not assume the actual rank at T1 is maximal in N and deliberately remove it from every two-label insertion.

No two matched-complete heights among 0,1,2 can coexist. Together with §2 this proves the theorem. If both final labels have no positive successor, neither extending the early T positive ladder nor forcing an early matched p_h after T_h is justified; that genuine geometry remains outside this result.