# H53: some thirteen sites span at least 37 missing pairs

Under the [incidence theorem's hypotheses](../c5-h53-incidence/README.md), drop the twelve-site cap and suppose only that every thirteen-set spans at most 36. Then the same deletion proof gives the fourteen- and fifteen-site caps 42 and 48. The degree rigidity, matching partition and all incidence enumeration steps there use **only** these thirteen-, fourteen- and fifteen-site bounds: the four-deletion test is not invoked until full graphs.

Repeat that search with the final cap12 guard removed. All 18 strata have the same search sizes up to the last guards, but now 2,441 labeled graphs survive. Apply the [enlarged mandatory-triple linking test](../c5-h54-tight33/README.md) without any H54-specific caps or shell initialization. Only 964 nonisomorphic graphs remain; 93 pass forced closure, none are linking-consistent. This proves the claimed thirteen-site floor. In particular some twelve-set spans at least 32, as deleting a minimum-degree site from a thirteen-set with 37 edges leaves at least 32.

Run `sh replay.sh` with the sibling packets present. Receipt format is the same as the incidence theorem followed by raw, nonisomorphic, closure-consistent and linking-consistent counts, then a duplicate and an unused zero. This does not exclude H53 in general.
