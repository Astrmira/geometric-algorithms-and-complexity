# Exact domino obstruction: SCC-minimal, comparison-essential, thin-free physical cactus can still be globally nonminimum

Status: PROVED. This is a strict negative result for a tempting strengthened normal-form rank conjecture, not for the minimum-price generic rank conjecture. The old circular demand instance itself has exact price 3. The four-bank witness has each SCC orbit independently at its sharp run-count minimum, no essential-comparison deletion, no legal thin-pole contraction, yet common response rank 7<C−t=8.

## 1. Demand instance and actual four-bank geometry

Old vertices in order are a,d,c,b,e,f. The seven requested edges are
\[
 ab,ad,cb,cd,\quad af,eb,ef,
\]
i.e. two complete bipartite rectangles \(M_T=\{a,c\}\times\{b,d\}\) and \(M_B=\{a,e\}\times\{b,f\}\) sharing only ab. No other old-old reach is wanted. In particular c−f, e−d, c−e, d−f are absent. In the first four-label restriction a,d,c,b the sources and sinks alternate; in the second a,b,e,f they also alternate.

Use four actual hidden pairs u,p,v,q. Their physical comparison list is
\[
\begin{array}{lll}
 a-u^-,&u^+-b,&a-v^-,\quad v^+-b,\\
 u^+-p^-,&p^+-u^-,&v^+-q^-,\quad q^+-v^-,\\
 c-p^-,&p^+-d,&e-q^-,\quad q^+-f .
\end{array}
\]
Matching edges connect each pair's poles. One planar straight drawing has old roots a=(-1,0), d=(-1/2,√3/2), c=(1/2,√3/2), b=(1,0), e=(1/2,−√3/2), f=(−1/2,−√3/2). Put
\[
\begin{array}{llll}
u^-=(-.2,.2),&u^+=(.2,.2),&p^-=(.2,.6),&p^+=(-.2,.6),\\
v^-=(-.2,-.2),&v^+=(.2,-.2),&q^-=(.2,-.6),&q^+=(-.2,-.6).
\end{array}
\]
The upper and lower physical corridors are disjoint except at old a,b. The two smooth cycle blocks are outward lenses on the respective corridor, with private old root attachments to the outer poles. Matching edges, comparisons and all root incidences are actual plane segments in this drawing; the standalone replay gives explicit rotation and independently verifies Euler/outer rim.

The exact demand support follows by literal arcs. There are two separate directed SCC orbits, one consisting of u,p in the aligned direction, one consisting of v,q. Old a can enter either orbit, c only the upper one, e only the lower one; after leaving an orbit to an old root, no old transit is possible. The upper orbit has output roots b,d, lower b,f. Mate reversal gives the reverse paths, no source can reach its own sink. Hence exact support is precisely the seven edges above.

Every comparison in this stock is essential. At the upper branch, deleting a-u^- destroys a→d; deleting u^+-b destroys c→b; deleting u^+-p^- destroys a→d; deleting p^+-u^- destroys c→b; the two private old comparisons are clearly essential. The lower branch is symmetric with e,f. The twelve deletions are checked separately in the native replay. Each of all eight hidden poles has at least two comparison incidences (one cycle edge plus one external edge), so no hidden thin-pole contraction is available at all.

The upper SCC root trace pair is \(\{a,c\},\{b,d\}\) in alternating circular order a,d,c,b; lower is \(\{a,e\},\{b,f\}\) in alternating order a,b,e,f. The sharp SCC run-multiplicity theorem for a fixed macro orbit therefore requires two internal banks in each orbit. This stock uses exactly two in each; duplicate-equivalent-bank/canonical SCC replacement cannot reduce either one *while retaining its macro-orbit trace*. This is not the same as optimization over all geometries, as Section 3 demonstrates.

We have t=4, C=12, m=7. Therefore generic rank of the seven pair responses cannot reach C−t=8. In fact it is exactly 7. By the proven cactus loop-removing simple-path reweight, work in effective comparison weights. Each of the six non-ab demands has exactly one simple legal route. The three upper route vectors p_ad,p_cb,p_cd are independent: a's upper incident comparison occurs only in ad, b's upper incident comparison only in cb, then cd is nonzero. The lower three are independent on disjoint comparisons. The ab log-Jacobian row is a positive weighted mean of the two corridor vectors via u or v. Its upper restriction is a positive multiple of the vector comprising just a-u^- and u^+-b. That vector is not in the span of the three upper private route vectors: its two old comparisons would force coefficients 1 on ad and cb, yet the upper smooth-cycle comparison u^+-p^- would then have nonzero coefficient and neither other route can cancel it. The two old ab corridor weights are strictly positive. Thus the seventh row is independent of the six. The generic common response rank is 7, and 12 independent finite-field original-response rank trials agree.

Consequently comparison essentiality + no thin pole + all SCCs sharply internally run-minimal are still insufficient normal-form hypotheses for a full rank C−t theorem.

## 2. Global price lower bound 3

Suppose a productive witness for these six circular roots has at most two hidden banks, with arbitrary actual embeddings, arbitrary hidden-to-hidden comparisons and no assumed global pure orientation. Every demand uses at least one bank (no old-old comparison allowed), and its two old roots reach opposite states of any bank on that route by prefix and suffix contraposition. Each bank has a complete bipartite demand rectangle on its opposite old reach sets, disjoint by no-self. The union of these rectangles covers H.

The private demands cd and ef cannot be covered by the same bank rectangle: if c,e use the same side then c−f or e−d would become a demand, and if opposite then c−e or d−f would become a demand. Thus one bank must cover cd and the other ef. Call them U,V. In U, the side containing c can contain only d's neighbors \(\{a,c\}\), and the opposite side containing d can contain only c's neighbors \(\{b,d\}\). Similarly V's two sides are subsets of \(\{a,e\}\) and \(\{b,f\}\). To cover ad and cb using these two banks forces U's trace rectangle to be all of M_T (V cannot contain c or d); to cover af and eb forces V to be all of M_B.

There can be no comparison joining the two banks' poles. Indeed for either departure pole of U, its reachable root set contains a private old root, c or d. A comparison from that pole to either pole of V would propagate this private root to the mate state in V, forcing c or d into V's old reached-root trace, a contradiction. This uses the actual comparison arc rule, and covers both possible pole choices. Equivalently one may reverse from V, whose each side contains e or f. Hence the two banks are isolated from one another, and all their trace spokes must be direct comparisons to their old roots because no old transit is allowed.

But a single actual matched bank cannot serve all of M_T on the circular order a,d,c,b. Its one physical pole is adjacent to a,c, the other adjacent to d,b (swapped pole labels do not matter). The physical arcs a→pole→c and d→other pole→b are disjoint if the graph is plane; their four boundary endpoints alternate, so the Jordan intersection theorem forbids this. Likewise for M_B in a,b,e,f. The contradiction excludes all two-bank witnesses, including any nonpure choice of hidden signs. One bank cannot cover cd and ef simultaneously as above, so price is at least 3.

## 3. Exact three-bank alternative

Three banks X,Y,Z suffice, with one old source on one pole, and direct opposite-pole comparisons to its demanded sink neighbors:
\[
 X:\ a\mid\{b,d,f\},\qquad
 Y:\ c\mid\{b,d\},\qquad
 Z:\ e\mid\{b,f\}.
\]
No hidden-hidden comparisons. Place X^-=(-.8,0), X^+=(-.55,0), Y^-=(.55,.65), Y^+=(.32,.42), Z^-=(.55,-.65), Z^+=(.32,-.42), with same six old circle roots. Each star fan is straight: X-b is the middle separator, Y's fan lives above, Z below, with shared old sink endpoints only. All physical rotations and actual old reach appear in the independent replay. No self occurs, and exactly the seven specified demands are realized. Thus
\[
 \boxed{t_{\min}(H,a,d,c,b,e,f)=3.}
\]

The obstruction is a global tradeoff: using each of two overlapping four-root alternating rectangles as its own SCC forces four banks; reorganizing by three source stars shares the a-side work without preserving the former macro-orbit labels. Therefore any inference from local SCC minimality to globally minimum geometry or generic response identifiability is false. The minimum-only rank conjecture remains open and indeed this particular three-bank minimum has full C−t=7 rank (all seven distinct demanded star-route vectors are independent by their unique sink-side comparison per star). No universal bound is asserted.

## 4. Standalone native evidence

The replay contains the actual rotations for both drawings; it constructs the old rim, traverses every physical dart and verifies Euler and outer cyclic order, computes exact literal reach/no-self, tests every individual comparison deletion, counts thin poles, extracts SCC orbit/root trace alternation runs, and computes ranks by exact finite-field Green inversion plus analytic derivative formula. Four-bank: 12/12 comparisons essential, zero thin internal opportunities (in fact every pole degree≥2 comparisons), four oriented SCCs of size/run 2, 56 plane darts/10 faces, 12 original common-response rank trials all 7. Three-bank: 10/10 essential, zero thin internal, six oriented singleton SCCs, 50 darts/9 faces, 12 rank trials all 7. Both have exactly the same seven demand edges. The lower bound is the all-witness argument of Section 2, not exhaustion or the finite controls.
