# A five-site geometric exclusion guard for the complement search

G is the graph of exact two-point open-ball traces on sixteen
distinct sites in Euclidean three-space and H its complement.
Assume minimum strong net twelve at threshold three. There are
no general-position assumptions. The guard applies on any **induced**
partial H roster with all pair statuses among its sites known; they
remain statuses for the full sample, not for a new smaller sample.

Every five sites must contain a full exact triple. Otherwise their
complement is an eleven-site net, since any ball avoiding the
complement with three or more sites can be perturbed and shrunk
to take exactly three. Every exact triple has a connected induced
G graph (the pair-connectivity lemma). Thus any triple with two
common H neighbors is forced: adjoin two such neighbors, since
no connected triple on these five can cross the cut.

For ij in H let F be the set of inferred forced completions,
i.e. sites k adjacent in G to i,j with at least two common H
neighbors of i,j,k in the known roster. A G-path triple with
endpoints i,j and center v can be exact only if

* |F union {v}| is at most three;
* when this number is three, v has no H neighbor in F.

This uses the [completion-piercing lemma](../ball-pair-completion-flips/README.md):
at most three completions exist and in the equality case they
are pairwise G-adjacent, even in degenerate configurations.
No adjacency requirement at two completions is imposed. For
|F|>3 we may harmlessly keep F itself as candidates (the input
would already be impossible). Unlike a guard on forced completions
alone, this tests **prospective** triples for compatibility with
other five-sets. If a five-set has no surviving connected triple,
no geometric extension exists.

The header gives a standalone necessary test in C++17. For each
pair it builds the extension mask, applying the above test for
H pairs and requiring adjacency to at least one endpoint for
G pairs. A triangle survives iff every pair admits its third vertex.
Clearing one inconsistent triple alters no other triple. For each
ordered a>b>c>d whose four-set has no surviving triple, any e<d
outside the union of the six extension masks certifies failure.
The final result is either that five-bit mask or zero, which is
inconclusive. In particular the guard is monotone under induced
extensions: all forced completions persist, so a rejected roster
cannot be repaired by appending sites.

Run sh replay.sh. LINK.txt is the thirteen H55 link-consistent
representatives in the twelve-site cap packet; K4.txt is a snapshot
of eight labeled H55 (u,z)=(6,1) candidates. Input format:
SURVIVOR and sixteen decimal adjacency masks, sites indexed from
zero. Each output line displays one obstructing five-set.
All 13+8 fail without a cell search. The second snapshot is
not an exhaustiveness claim for that profile.
