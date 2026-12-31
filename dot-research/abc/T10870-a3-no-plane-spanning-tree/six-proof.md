# Six-site strict greedy Hamiltonian cycle with no plane spanning subtree

P=(17,14),(14,14),(9,24),(9,23),(15,17),(8,25), labels 0..5.
The graph E={23,25,01,14,45,03} is a single Hamiltonian cycle 0-1-4-5-2-3-0, with no bridges. No three sites collinear.
Exact squared distance checks for all 30 ordered distinct station rows certify strict navigation, with each edge privately necessary in this graph. E.g. the private rows for 23,25,01,14,45,03 are respectively 2→0,2→5,0→1,1→2,4→2,3→0.
Its two proper edge crossing pairs are 23×45 and 14×03. These share no edge. Every spanning tree of a cycle is obtained by deleting exactly one edge, so one of the two proper crossings survives. Thus no plane spanning tree is a subset of E.
This sharpens the earlier seven-site unicyclic counterexample by dispensing entirely with bridges. No claim that six is the smallest possible stock or that E minimizes total length.
Independent check.js verifies all twenty orientation triples, all thirty strict rows, fifteen edge pairs, sixty-four subsets, six spanning trees and zero plane trees. Full outputs in control.json.