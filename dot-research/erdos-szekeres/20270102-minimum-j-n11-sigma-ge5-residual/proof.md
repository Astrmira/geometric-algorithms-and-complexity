# Exact n=11 minimum-J residual sigma>=5 elimination

The earlier minimum-J proof gives J=n-1, and the ordinary height-one/all-loop cases cannot be minimum counterexamples. Therefore at n=11 we have J=10 and all g_r>=2. With sigma=J-sum g+2, the residual sigma>=5 forces sum g<=7. Its only cyclic normalizations are (g0,g1,g2)=(2,2,2) or (2,2,3). The prior n10 sigma>=4 exact compiler treats these same two height tuples, using the necessary c-robustness/nonloop tests, prefix lower/upper rank multiplicities and rank rectangle F-chain constraints. This packet uses exactly that compiler with the appropriately stricter height-sum formula n-4=7 at n=11.

The only additional generation optimization is exact. Instead of enumerating every possible c permutation in full and then rejecting g0>2, retain the ordinary LIS-ending rank cp[i] at each appended c value. At depth i its exact value is 1+max{cp[j]:j<i,c[j]<c[i]}. Reject the extension immediately if this exceeds two. Such an ending rank is unaffected by any later c entries, and a later prefix cannot reduce a longest chain. Every full c permutation of LIS<=2 is thus enumerated once and only once, and no omitted extension could belong to the necessary g0=2 class. The final height/width/connected filters, role0 robustness, critical bank nonloop filter and complete d-linear-extension recursion are unchanged. In particular c-word count 58786 is the actual number of completed generated words before final g0/width/connected tests, not 11! (which is intentionally not traversed).

The exact completed native results are:
- generated c words 58,786;
- initial c eligibility 58,775;
- early c robustness 58,677;
- early c nonloop 16,714;
- d-recursion prefix visits 169,304, exact necessary rank prunes 391,746;
- completed states 10,816, all satisfying target heights and F-widths;
- 10,036 satisfy final connectivity and height robustness;
- zero states have all three banks nonloop, hence zero minimum-J candidates.

This excludes the entire n=11 sigma>=5 sector. It does not exclude sigma=4, which comprises (2,2,4) and (2,3,3) up to cyclic normalization; those are separate computations. Prior sigma<=3 elimination is an independent premise. No claim that n=11 as a whole is yet completed, or that this count is all of Erdős–Szekeres, is made.
