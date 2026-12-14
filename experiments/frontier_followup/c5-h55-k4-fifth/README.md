# H55 four-clique: seven doubles require two empty contacts

The (u,z)=(5,1) stratum has zero survivors in 608 core charts. Use the identical search proof and conventions of [the middle strata](../c5-h55-k4-middle/README.md), with u=5 nondoubles and z=1 completely missing contact to the marked H four-clique. This means 31 edges internal to its twelve exteriors. The new counting consequence is a dichotomy:

* At 18 exterior contacts the only possible profile is six doubles, six singles, no empty site.
* At 17 exterior contacts the three remaining profiles are (5,2), (6,1), (7,0).

Profiles are necessary conditions only. Replay via sh replay.sh beside c5-h56-k4 with the same C++17 build and verified source changes as the previous strata. Equal-key sort ties may change node counts across toolchains.
