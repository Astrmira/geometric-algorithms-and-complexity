# C7: five difficult maximal words with literal cubic certificates

The five targets listed in witnesses.json have nine or ten letters. They were deliberately chosen from hard maximal DS3 targets after a first search over 250 generic timing proposals failed to find positive margin. That failure was not an impossibility result.

The successful proposal method uses nonuniform timing inherited from previously realized difficult seven-letter projections. A projected run can be furnished with several new time slots; time gaps are then varied continuously and the coefficients solved by linear programming. The attached generate.py records the timing-proposal and leading-difference LP machinery. Only the exact witnesses and independent proof checker are needed for verification.

Every coefficient is an integer. Each sample time is its listed integer numerator divided by D. All exact raw gaps are positive. The checker additionally isolates all real roots of every nonconstant difference polynomial over the rationals, proves that each root is simple and every root interval across different pairs is disjoint, and evaluates the exact winner in every complementary interval on the whole real axis. Consequently the five literal words, not just sampled subsequences, are certified without perturbation. Each target has no legal single-letter insertion at any non-repeating slot.

Run python check.py witnesses.json (requires SymPy).

Exact native replay: 5 banks, 185 samples, 1,632 strict evaluations, 1,496 maximal-insertion slots, 592 isolated simple real roots. SHA-256 of the checker transcript's canonical bank data is ee4053b218433d74613d21ff53be3d05e70dbac3712d32e9ff3debd30ed4ddb0.

This is a finite positive result. It does not prove all maximal DS3 words are realizable by cubics, nor the unrestricted marked-pair bound.
