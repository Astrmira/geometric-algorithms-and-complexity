# H54: two-clique exterior at high and low density

Keep the hypotheses and notation of the [two-clique exterior cap](../c5-h54-two-clique-exterior21/README.md). The two four-cliques share 0; A=0123456 comprises 0123,0456 and an optional bridge 14 with indicator a. The other nine sites R have E edges and no four-clique. We need precisely 42−a−E contacts across A,R. The E=21 case is already excluded. Here we treat E=19,20 by enumerating R first and lower densities for a=1 by enumerating contacts first. **Thus the only possible two-clique seven-site core is the bare pair of petals (a=0); its exterior has E≤18, requiring at least 24 contacts.** We do not conclude existence.

## Dense exterior

Reuse the same two-clique exterior check with E=20,19. Deleting a minimum-degree vertex from R leaves e between E−floor(2E/9) and 17; for E=19 this can be as low as 15. The same shell generator remains exhaustive there by averaging over fours: even at 15 edges a densest four has at least four edges. Each outsider has at most two contacts to it by exchange, since a five-set with minimum degree three would be complete minus a matching, violating the common-neighborhood condition. Try all old shell types and all placements of the deleted vertex with degree E−e, requiring it to have minimum degree on insertion. Do not count a seed twice across e: all minimum-degree deletions of the same graph leave the same number of edges. The exact contact assignment then proceeds with the same guards as at 21. In the output use only the last line per E, which is cumulative for that E.

## Sparse exterior

For a=1 with L=18 and T=5, a cutoff E≤L means the excess of contact count over 2·9 must be at least T=24−a−L. Call a row heavy if its contact mask into A has weight d≥3. Write U for the sum of d−2 among heavies; light deficits 2−d must sum to at most U−T.

Use safe on induced prefixes, reject any additional four-clique, and up through ten sites enforce the earlier seven/eight caps and the seven remaining one-clique 17-edge indices 6,13,15,18,20,26,28 (same hash filter as the three-clique proof). For s=0…9 exterior sites we use the bounds

    B[s] = 0,0,1,3,5,8,10,14,17,21.

For s≤4 use four-clique-freeness, and for s=5,6 a densest four has at most five edges, each outsider touches it at most twice by exchange. The rest were established earlier.

Sort heavy masks by decreasing weight then increasing value. Minimize their sequence under A automorphisms by checking each stabilizer, and for equal masks lexicographically minimize the sequence of backward-link masks: if two consecutive rows coincide on A, the second cannot have a smaller mask on rows before both, by exchange. Permit repetitions. As in the one-clique enumeration, precompute for every heavy mask and subsequent mask which adjacency states pass the two-row test. Empty domain rejects and a missing edge option forbids that link. Try every subset of available backward links. With r earlier heavy rows, p actual backward links and l=8−r later rows, the outstanding demand including the new row can be at most

    (l+1)d + p + l(r+1) + B[l].

At every heavy depth k with U≥T, try finishing with q=9−k light rows, sorted by decreasing total degree into A plus the heavies. If demand D exceeds q(2+k)+B[q], reject. Otherwise scan feasible core degrees c downward; until the first success, require qc+B[q]≥D. Once the maximum M is found require c+(q−1)M+B[q]≥D. Allow repeated masks. After b lights, with s lights still needed, remaining demand is at most s(c+b)+B[s] if next degree is c. Try all links to earlier lights, respecting the deficit allowance and exact terminal edge count. These prunes require only upper bounds and never assert simultaneous attainability.

Run sh replay.sh. The dense output gives the a=0 and a=1 blocks respectively (128 distinct R at E=20 and 831 at E=19 per block), then only the a=1 sparse check follows. At depth eight the four dense tests in order give 47,14,900,261 assignments, never nine sites. The sparse output starts with T and heavy domain count, then maximum excess U reached. Each row gives k, heavy visits, light calls, full completions, and light visits by number still needed (0…9).
