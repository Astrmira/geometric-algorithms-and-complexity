# Geometric Transversals across Scales · v5.5

*Strong ε-Nets, Polytope Facets, and Navigable Graphs*

Xu Cao, Wenxuan Xiao and Wenrui Zhao

This is the self-contained English manuscript of the working edition dated December 2026. The [archived fifth edition](https://doi.org/10.5281/zenodo.25692010) has its own pagination and source package. Its DOI identifies that edition.

## Reading the source

Start with `start.tex`. The complete sequence of questions, worked examples and chapters is in `geometric-transversals-v5.5.tex`. The nineteen openings are in `story`, the chapter endings in `turns`, and the arguments they lead to in `chapters` and `results`. Each use of `\ifproofdetails` selects the longer or shorter proof at that location. The two editions use exactly the same source tree.

The final chapters include the answers to the Handbook questions, the inverse results, the remaining questions, examples, notation and six problems with solutions. The appendix on parity starts with its own example. For the scope of a computational or formal claim read the relevant proof record and the formal index.

## Building either volume

Run these commands in this directory with Tectonic and its standard TeX bundle available. A first run may have to fetch packages or the fonts named in `style.tex`. A complete local cache also permits the option `--only-cached`.

```sh
tectonic --keep-intermediates --keep-logs geometric-transversals-v5.5.tex
tectonic --keep-intermediates --keep-logs geometric-transversals-v5.5-expanded.tex
```

Both external figure files and the computation table under `checks` are included. No repository checkout is needed to compile the two texts. The build uses XeTeX through Tectonic. It does not execute the research programs.

The distributed expanded PDF also contains the original three research archives and a supplement. The typesetting commands produce the text before attachments are added. To reproduce the attachment step from the project, use `package.py` in the edition directory of the repository and both auxiliary files from the same run.

`SHA256SUMS` covers the input files in this directory, with paths relative to this directory. The archived formal proofs have the scope stated in Appendix C.
