# Addendum: explicit words outside the previous two-block/four-block/single-anchor grammar

For every k>=3 use separator A appearing k times and four distinct labels h_j,t_j,u_j,v_j for j=1,...,k-1. The head contains all h_j in any order, the j-th interior A-gap is

    u_j h_j v_j u_j t_j v_j,

and the tail contains all t_j in any order. Optionally include one additional label once in the head and once in the tail. All non-A labels occur twice. The word is DS3: pairs not involving A have at most four total occurrences; A with any h,t,u,v has at most four alternating runs by the assigned region pattern.

This family is strictly cubically realizable by the separator closure. It does not fall into the earlier direct sufficient classes:
- A occurs at least three times, so not all labels at most two.
- Every interior gap contains the four-run alternation u_j v_j u_j v_j. With at least two disjoint such gaps, no single cut splits them both, so no partition into two DS2 blocks exists.
- Any partition into partial-permutation blocks must cut at least once between each pair of occurrences of a repeated label. Four required disjoint cut intervals are: h_1 head-to-gap, v_1 first-to-last within gap 1, u_(k-1) first-to-last in the last gap, and t_(k-1) gap-to-tail. They are disjoint since the gap order places h before v first and t after u last. Thus at least five partial-permutation blocks are required.
- There is no proper disjoint-alphabet or single-anchor recursive split (allowing insertion of the shared anchor at both touching ends as in our earlier gluing lemma, and requiring both augmented subwords strictly shorter). A cut in the head after at least two labels has at least two shared labels crossing it. A head cut after its first label alone would require augmenting the remaining suffix by exactly that label, reproducing the original word. Similarly in the tail only its final one-label suffix can have a single shared label and its augmentation is improper. A cut between the first and last A has A itself crossing the cut and at least one additional shared label: within gap j, either a later-head label h_l (l>j) or an earlier-tail label t_l (l<j) crosses it, since k-1>=2. Between gaps the same remains true. Extra head/tail shared labels only strengthen intersection. Thus no recursive first step from that older grammar is available.

Example k=3 in canonical first-appearance labels:
    ABCDAEDFECGBHGIHCIF
(Here D is the separator.) It has nine labels and 19 samples.

Independent native check: family-check.py constructs exact rational cubics for k=3,...,7, with three variants of head/tail order / optional additional head-tail label. All 15 words have 565 total strict samples, 10,315 strict comparisons, maximum four delta halvings, 50 coefficient bits. SHA-256 fb2828ad5f25936a57a0260ecfd9d1b21c90dc570ad8478ba4280866f738ac43. The family-grammar.js enumerator independently confirms no direct/recursive prior grammar first step in any of the 15 words.

Separate scope control: maximal-grammar.js enumerates maximal DS3 words of alphabet size 3..6 and tests only the indicated older direct classes plus the new separator closure and disjoint gluing. It finds no additional maximal targets beyond direct classes in this small range. At n=6 it finds the 2,491 maximal targets, 593 direct and 1,898 unsupported. This is neither a nonrealizability claim nor a claim of improved previous maximal-word enumeration. The new family above consists of genuine additional nonmaximal structural words.
