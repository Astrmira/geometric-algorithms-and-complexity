# H52: thirteen sites span at least 36 missing pairs

For sixteen distinct sites in three-space with minimum strong net twelve at threshold three for bounded open balls, let H be the complement of the exact two-site trace graph. Suppose H has 52 edges. Then some thirteen sites span at least 36 H edges, and hence some twelve span at least 31. This is a necessary condition, not an exclusion or realization of H52.

Suppose every thirteen-set spans at most 35 edges. Then the fourteen- and fifteen-site caps are 40 and 46: deletion of a minimum-degree site in an n-site graph with e edges retains at least e−floor(2e/n), nondecreasing in e. Thus every vertex has degree at least six and any two touch at least twelve edges, counting their mutual edge once. Degree-six vertices form an independent set L. Since the total degree deficit from seven is eight, |L|≥8.

No two sites can have six common H neighbors by the [common-neighbor theorem](../c5-h12-strength/README.md). Hence the six-element neighborhoods of L in its complement V are distinct. If |L|≥9 then |V|≤7 and there are at most seven such subsets, impossible. So |L|=|V|=8 and all sites in V have degree seven.

For x in V, let m(x) count its nonneighbors in L. The degree of x within V is m(x)−1, and the sum of all m(x) is 16 as each site of L misses two in V. Each m(x) is at least one; at most one equals one, since two sites seeing seven of the eight L sites share at least six. Thus either all eight omit two or there is one omission count one, one count three and six counts two.

The four internal V edges therefore include one xy joining two sites with omission count two (the possible degree-two site accounts for at most two edges). These endpoints share at least four neighbors in L. At least four other sites in V have omission count two, each seeing at least two of these shared neighbors. By the [five-site argument](../c5-h55-five-site-guard/README.md) each is a mandatory triple completion of the missing pair xy. Four completions are impossible, giving the contradiction. Finally deleting a minimum-degree vertex from a thirteen-set with at least 36 edges retains at least 31 as claimed.
