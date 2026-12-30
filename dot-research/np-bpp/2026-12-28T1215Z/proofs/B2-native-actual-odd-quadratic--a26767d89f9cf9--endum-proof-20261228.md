# Measured mincut bound on adhesion-two actual message interaction

2026-12-28 C7. Small structural corollary to actual odd-quadratic block-tree adhesion-two witness recursion and optimal unary majorant |mixed difference|/2. Uses original OWNER-ASSIGNED nonnegative pair objective terms of a child subtree. No assumption signed submodularity or exact child solve.

Consider any child subtree with separator consisting of exactly two distinct chart coordinates s,t. Its original retained OBJECTIVE terms are assigned once by previous verified tree of bags; collect the graph on its actual subtree coordinate variables with only pair terms whose owner lies within subtree. Include s,t even if isolated. Each pair residual term is nonnegative and bounded by actual weight w_e (parity or complement); own unary terms and constants included in response, no additional terms from outside. Let

    f(a,b) = exact min original child-subtree cost with s=a,t=b.

Soft objective domain every binary separator assignment extendible; f finite. Let lambda be minimum weighted graph cut separating s and t in THIS original owned subtree pair graph, capacities w_e. Standard exact mincut computes it (zero if disconnected), not cut of full graph including parent/other owners. Delete only owned residual pair terms crossing that chosen cut, total nonnegative mass lambda. Remaining cost separates into two independent shores' subproblems, no other boundary phases by adhesion2 running intersection. Hence its exact optimum response is additive unary table

    f0(a,b)=g(a)+h(b)   (with constants distributed unambiguously).

Because deleted terms pointwise in [0,lambda], for each fixed a,b,

    f0(a,b) <= f(a,b) <= f0(a,b)+lambda.

Lower dropping nonnegative terms; upper take an attaining retained assignment and add back no more than lambda. No sign restriction on original pair parity vs complement, or unary costs, besides nonnegative dropped residual terms. Thus mixed difference Delta(f)=f00+f11−f01−f10 equals that of error f−f0. Two diagonal errors and two off-diagonal errors each in [0,lambda] give

    |Delta(f)| <= 2 lambda.

Consequently OPTIMAL uniform affine-majorant error |Delta(f)|/2 of exact response at most this measured internal separator cut mass. It may be much smaller through cancellations; no converse guarantee.

For computed child ACTUAL attained witness message m with certified inherited uniform error E (previous theorem f<=m<=f+E for all four states), same comparison gives

    f0 <= m <= f0+lambda+E,
    |Delta(m)|/2 <= lambda+E.

The measured exact actual m table still gives its own optimal unary-majorant payment |Delta(m)|/2 as before. This bound in terms of owned mincut and inherited error is only a sufficient structural estimate for likely-small virtual interaction. It does not authorize treating message as exact or forgetting prior approximation error. Parent keeps actual matching child witnesses, majorizes actual table, and adds ACTUAL measured pay |Delta(m)|/2 once at this immediate use, along with child inherited error once under normal induction. If one substitutes upper estimate lambda+E, total bound may conservatively grow; no claim E removed or counted zero. No duplicate physical objective terms: every original owner assigned once, this paid interface approximation is a separate bounded surrogate, not a second original-edge charge.

This is useful where adhesion-two subtrees connect their boundary coordinates weakly even if internal quadratic objective complicated; measured mincut certifies a possible low virtual interaction bound, preserving parent's unary-only child effect if majorized. No generic small mincut, favorable block decomposition, exact solve, or arbitrary raw guarantee. No new stock.
