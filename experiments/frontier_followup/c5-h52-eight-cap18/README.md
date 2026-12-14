# H52: the eight-site ceiling is eighteen

Keep the [sixteen-site H52 setting and the twenty-edge exclusion](../c5-h52-eight-cap19/README.md). We now exclude nineteen edges on eight sites A, without assuming a four-clique prohibition. This does not show that eighteen edges are attainable.

## At most one heavy attachment

Because the nine-site ceiling is 22, any exterior row has at most three contacts into A. The two nineteen-edge rows in the ordered-block census are the following (low bit is vertex zero):

    94 93 171 167 227 220 51 60
    62 61 203 199 227 211 60 60

In the first row, split A into 0157 and 2346. Each side induces two matching edges and only one cross edge is absent. An outside vertex cannot see two members of one side: these share at least three opposite vertices, including a matching edge. That opposite missing pair must therefore be completed by the outside vertex. Yet all triples on the opposite side are exact by three or more shared neighbors, so the [reciprocal diagonal rule](../c5-reciprocal-diagonal-completions/README.md) excludes this additional completion.

In the second row split A into S=0167 and T=2345. All cross edges are present, S contains one edge, and T contains a perfect matching. An exterior site cannot see two S sites since their five common neighbors would contain two internal matching edges. Seeing two T sites forces all six triples with that exterior site and two members of S. In particular the S edge is then completed by this exterior site. Both other S sites already complete it, so there can be at most one such exterior site. Thus at most one exterior row can have three contacts across both anchor types.

## Census

The opposite eight vertices span at least 52−19−17=16 edges, at most 19, and have minimum degree at least two except possibly for a three-contact vertex of outside degree one. In this last case deleting the vertex leaves seven vertices with at least fifteen edges, hence exactly fifteen and the exterior has sixteen edges. The [seven-site equality census](../c5-h54-seven-site-cap14/README.md) therefore supplies the shape. This argument uses only the local seven-site census, not the H54 hypothesis. Supplement the minimum-two generator by all seven attachments of a pendant vertex to that shape; these add no full labels, even with repetitions allowed.

For each opposite e-edge graph enumerate contacts summing to 33−e in 0 through 3 with at most one three, enforcing the same full degree and incident-edge floors as in the twenty-edge proof. The upper bound for r remaining rows is 2r+1 for r>0 and zero for r=0. Use the same pair compatibility, two-sided automorphism test and hereditary guards as before; the compatibility table is enlarged and the code asserts at most 64 candidate masks per anchor. Use the ceilings 19,22,26,29,33,37,42,48,52 throughout.

There are 3,276 cases in the minimum-two part. Its 21,115 labels give 20,734 classes, six forced-closure survivors and one linking survivor. The [completion branching check](../c5-h52-eight-cap19/README.md) rejects it in five calls. The fourteen supplemental cases have no leaves. Therefore no nineteen-edge eight-set exists. Of the [four 22-edge nine-sets](../c5-h52-ten-core-min5/CORES.txt), only the second and fourth remain, since the first and third have a vertex of degree below four.

Run `sh replay.sh`. The receipt follows the twenty-edge exclusion, appending the supplemental search counts at the end. The auxiliary directory contains only the seven sixteen-edge opposite graphs; no other density is used in that supplemental search.
