# C7 four-letter arbitrary-switch closure

Every admissible whole-axis envelope word with at most four letters is realized at every strictly increasing schedule by cubics, with strict open-run winners and simple two-label switches. Same-tail words must have no ABAB. Proof uses the monograph's three-letter theorem and explicit insertion/reduction plus eleven reversal representatives. This is the four-letter timing gap of 04-language.tex, not the five-letter problem.

Baseline main: 80dc46c57f45624e42d1a6f0185a42f80b76d8f61edd7e2cd0a96cb76f49648e.

Root independently reviewed proof and ran classifier, actual exact control and hidden-switch controls. Tests supplement, not replace, proof. Reproduce with python classify.py, python exact_control.py, python hidden_switch_control.py.
