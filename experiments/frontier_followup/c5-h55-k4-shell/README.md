# H55 four-clique: both ends of the attachment spectrum excluded

For the sixteen distinct sites of C5 with minimum strong net 12 at threshold three, let H be the complement of exact two-site traces of bounded open balls in Euclidean 3-space. Assume H has 55 edges. **Every H four-clique C has at most eight exterior double labels and 17 to 20 exterior contacts in total.** In particular its exterior spans 29 to 32 edges. This is a necessary condition, not an assertion of existence.

Each exterior site sees at most two vertices of C in H. As in [H56](../c5-h56-k4/README.md), let u count nondoubles and z the ones among them with no neighbor in C. Then C sends 24−u−z contacts to the other twelve sites, which have E=25+u+z internal edges. By the [H55 linking cap](../c5-h55-linking-cap/README.md) every four-set touches at least 22 edges and E≤33. Thus every visible four-clique has cumulative contact deficit ≤8: each vertex in the visible exterior contributes two minus its number of contacts to the clique. We impose that bound even on induced charts, since the missing vertices have nonnegative deficit. All other local guards are as in H56: common neighborhoods of size ≤5 inducing a matching (at most one edge at five), forced completions and reciprocal obligations, label multiplicity ≤3 with triple labels independent. The tests on induced subgraphs are necessary.

## Exclude u≤3

Distinct overlapping double labels cannot meet by an H edge: if labels ij,ik on s,t meet, the common neighbors of j,t include i,k,s with two edges incident to i. Thus complementary classes of sizes a,b≤3 support at most ab+[a=2]+[b=2]≤3(a+b)/2 edges including internal ones. At u=0 the full count is therefore ≤48. For u=1,2,3 enumerate all nine profiles as in H56. Explicitly, run through all six label multiplicities modulo permutations of C, all permissible double edges and all unlabeled graphs on the nondoubles. Preliminary guards before double edges are safe: C is then the only clique of size four, its contacts are already fixed, and other forbidden witnesses persist. For r internal nondouble edges and nondouble degrees dᵢ there, the mixed edge count M obeys

    (u−1)M ≤ binom(u,2)(12−u+5) − Σ binom(dᵢ,2).

This follows by counting common neighbors of nondouble pairs, using binom(t,2)≥(u−1)t−binom(u,2) for each double with t nondouble neighbors. Balancing dᵢ gives the preliminary bound; at u=1 instead use M≤11. Positive M is necessary since all internal contributions together are below E. For each nondouble try every single or empty label and every subset of doubles as neighbors, testing the resulting induced graph and remaining attachment budget in order. No profile survives.

## Exclude E=33

The twelve-site census repeats the greedy A,B,D enumeration from [the linking cap](../c5-h55-linking-cap/README.md), now with E=33 and clique deficit ≤8. The four-site type list and outsider-degree bound are checked by audit.py. Each join has at most eight edges; require reverse caps only on ties. Quotient BD under both internal automorphism groups, AB under A alone. Collapse duplicates only on finding a bijection. Of 1,475,895,841 twelve-site charts, 2,654,409 survive the induced tests and greedy conditions, forming 25,135 isomorphism classes.

For each such exterior, try every subset as the neighborhood of one new vertex. Since replacing any exterior vertex v must leave at most 33 edges, a neighborhood M must have size ≤deg(v)+[v∈M] for every v. Insert four mutually adjacent vertices in descending lexicographic order of (size,mask), allowing repetitions, with at most two contacts per exterior site. At depth i, for L contacts still needed out of 16 initially, the next size d must satisfy d≤L≤(4−i)d. Check all induced guards and finally every four-set touch. Six full charts pass local guards before the final touch test; two pass that test. Both have inconsistent mod-two linking equations by the sibling link.py test. This leaves exactly the profile range 4≤u≤7, 0≤z≤min(u,7−u) for further investigation.

Replay via sh replay.sh beside c5-h55-linking-cap (C++17 and Python 3.10+). The temporary twelve-site stream is checked by SHA-256 and not retained.
