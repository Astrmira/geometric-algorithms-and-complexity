"""Finite check of the sampling identities in note 72 (d = 6, k = 1).

Split each word into three pairs of bits.  Sort the two chosen words in each
alphabet and randomize the second and third vertical shifts.  This has the
same law on submatrices as independent uniform injections in the proof.
"""

from itertools import combinations, product


ALPHABETS = tuple(combinations(range(4), 2))
TRIPLES = tuple(product(range(2), repeat=3))


def row(s, t, cut):
    # At a cut, the vertical prefix is read first, then the horizontal suffix.
    return t[:cut]+s[cut:]


def marked(r, cut):
    # Vertical bits are read high-first and horizontal bits low-first.
    return r[cut-1] % 2 == 0 and r[cut] % 2 == 0


def check():
    probes = {}
    for s, t in product(product(range(4), repeat=3), repeat=2):
        # Keep a correlated subset of the columns, with some true hits deleted.
        if (s[0]+2*t[2]+s[2]*t[1]) % 5 == 0:
            continue
        hits = 0
        for cut in (1, 2):
            r = row(s, t, cut)
            if marked(r, cut) and (sum(r)+t[2]+cut) % 5:
                hits += 1
        # A false positive at cut 1, always differing in precisely one word
        # when both boundary bits permit the altered word.
        extra = (t[0] ^ 2, s[1], s[2]) if t[0] % 2 == s[1] % 2 == 0 else None
        probes[s, t] = hits, extra

    samples = observed = contaminated = true_before = true_after = 0
    for x in product(ALPHABETS, repeat=3):
        words = [(x[0][i], x[1][j], x[2][k]) for i, j, k in TRIPLES]
        for y in product(ALPHABETS, repeat=3):
            for d, e in product(range(2), repeat=2):
                samples += 1
                seen = set()
                for s, (i, j, k) in zip(words, TRIPLES):
                    for shift in (0, 1):
                        t = y[0][i ^ shift], y[1][j ^ shift ^ d], y[2][k ^ shift ^ e]
                        pair = row(s, t, 1), row(s, t, 2)
                        if pair in seen:
                            raise ValueError("two columns share two rows")
                        seen.add(pair)
                        if (s, t) not in probes:
                            continue
                        hits, extra = probes[s, t]
                        observed += 1
                        true_before += hits
                        if extra and extra[0] in y[0]:
                            contaminated += 1
                        else:
                            true_after += hits
    expected_factor = samples * 16 // 4**6
    if samples*16 != 4**6*expected_factor or observed != expected_factor*len(probes):
        raise ValueError("nonuniform column probabilities")
    if true_before != expected_factor*sum(t for t, _ in probes.values()):
        raise ValueError("biased true incidence count")
    if 3*contaminated != expected_factor*sum(e is not None for _, e in probes.values()):
        raise ValueError("wrong conditional probability of the extra row")
    if true_after < true_before-2*contaminated:
        raise ValueError("too many losses")
    print(f"{samples} submatrices, {len(probes)} retained columns of 4096, "
          f"{observed} occurrences, {contaminated} contaminated, "
          f"{true_before} true incidences before cleaning and {true_after} after")


if __name__ == "__main__":
    check()
