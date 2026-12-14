# H52 Q36 E32: first two three-low eleven-core strata excluded

After the [complete four-low exclusion](../c5-h52-q36-e32-d4fourth-complete/README.md),
every 28-edge eleven-set in this regime has at most three degree-four
vertices. The two largest base-12 degree keys with exactly three
degree-four vertices have multisets

    (8,6,5,5,5,5,5,5,4,4,4)
    (7,7,5,5,5,5,5,5,4,4,4).

The order follows by comparing multiplicities from low degree to high:
both have three fours and six fives, and the first then has a six.
The ordered local generator has 25 and 81 cores for these two keys;
they are the first 106 three-low cores. An H52 graph with either key
would have a maximal degree-key core in one of the enumerated strata.
Use the preceding incidence extension, the same 14 exterior patterns
and induced-prefix guards. The code changes are exactly three:

1. Seed on three degree-four vertices rather than four, and reject
   any 28-edge eleven-set with four or more such vertices.
2. When an exterior site has four contacts, it must touch at least
   one initial degree-four site: otherwise the resulting 32-edge
   twelve-set has four lows, already excluded.
3. In any 32-edge twelve-set with l degree-four vertices, an
   individual low vertex has at most 4−l neighbors of internal
   degree five. Otherwise deleting it leaves at least four degree-four
   vertices, by independence of the degree-four vertices in the
   twelve-set, contradicting the four-low exclusion.

The prefilter leaves 74 fully eligible cores with 1,135 four-contact
masks. The complete three-shard extension emits no full labeled graphs.
Thus neither of these two keys can occur. The other three-low strata
(the maxima now start with (7,6,6,5,5,5,5,5,4,4,4)) and the overall
H52 problem remain open.

Run sh replay.sh | diff - CHECK.txt with the sibling packets available.
PREFILTER=1 sh replay.sh just verifies the exact core ranges and
three-low prefilter counts. The included source generator applies
the three changes above to the pinned preceding extension source.
