# Geometric Transversals across Scales · v5.5

*Strong ε-Nets, Polytope Facets, and Navigable Graphs*

Xu Cao · Wenxuan Xiao · Wenrui Zhao

[Main text · 661 pages](geometric-transversals-v5.5.pdf) · [Expanded proofs · 990 pages](geometric-transversals-v5.5-expanded.pdf) · [Standalone English source](geometric-transversals-v5.5-source.zip)

Can a single point meet three disks when each disk contains only one of the marked sites? The first drawing gives two answers, depending on where we are allowed to put the point. The same distinction returns in the last chapter. A short edge may let us move closer to a destination, yet be unavailable in the graph we have to buy.

Each of the nineteen chapters begins with a problem small enough to work through by hand. Follow the link after its solution to try the next problem, or keep reading for the proof of the general result. The two volumes share this sequence. The expanded text includes longer derivations, additional intermediate results and four offline archives.

This English working edition is dated December 2026. The [archived fifth edition](https://doi.org/10.5281/zenodo.25692010) retains its own DOI, source files and pagination. When citing a result from this working text, give the version, volume, result identifier and revision.

## Enter through a question

The numbers here count PDF pages from the cover. The [reading table](reading.tsv) also gives the printed page and the internal destination for each entry.

| Question | Main | Expanded |
| --- | ---: | ---: |
| Why can the same pins cost three marks or one? | [4](geometric-transversals-v5.5.pdf#page=4) | [4](geometric-transversals-v5.5-expanded.pdf#page=4) |
| Which of five pieces of paper can we discard? | [7](geometric-transversals-v5.5.pdf#page=7) | [7](geometric-transversals-v5.5-expanded.pdf#page=7) |
| What changes when two ellipse shapes are allowed? | [76](geometric-transversals-v5.5.pdf#page=76) | [89](geometric-transversals-v5.5-expanded.pdf#page=89) |
| How many deletions can the center of a square survive? | [105](geometric-transversals-v5.5.pdf#page=105) | [146](geometric-transversals-v5.5-expanded.pdf#page=146) |
| What is known for arbitrary convex sets in the plane? | [114](geometric-transversals-v5.5.pdf#page=114) | [155](geometric-transversals-v5.5-expanded.pdf#page=155) |
| Can the same drawing be worst at two thresholds? | [206](geometric-transversals-v5.5.pdf#page=206) | [348](geometric-transversals-v5.5-expanded.pdf#page=348) |
| Can we keep yesterday’s marks? | [358](geometric-transversals-v5.5.pdf#page=358) | [640](geometric-transversals-v5.5-expanded.pdf#page=640) |
| Which edges of a stretched square are forced? | [479](geometric-transversals-v5.5.pdf#page=479) | [794](geometric-transversals-v5.5-expanded.pdf#page=794) |
| What do the answers to Handbook Problems 2–9 assume? | [553](geometric-transversals-v5.5.pdf#page=553) | [881](geometric-transversals-v5.5-expanded.pdf#page=881) |
| Which questions remain open? | [560](geometric-transversals-v5.5.pdf#page=560) | [888](geometric-transversals-v5.5-expanded.pdf#page=888) |
| Where are the examples, symbols and six problems with solutions? | [563](geometric-transversals-v5.5.pdf#page=563) | [891](geometric-transversals-v5.5-expanded.pdf#page=891) |
| How can I check the 49 triples using only integers? | [615](geometric-transversals-v5.5.pdf#page=615) | [944](geometric-transversals-v5.5-expanded.pdf#page=944) |
| Which individual statements have Lean proofs? | [634](geometric-transversals-v5.5.pdf#page=634) | [963](geometric-transversals-v5.5-expanded.pdf#page=963) |
| Which calculations support the new results? | [646](geometric-transversals-v5.5.pdf#page=646) | [975](geometric-transversals-v5.5-expanded.pdf#page=975) |

## Following a proof

The [result concordance](pages.tsv) locates 247 earlier identifiers and 28 groups of additions. The [proof records](proofs.tsv) describe the hypotheses and evidence for each addition. Theorem numbers can differ between volumes.

For example, [the seven-site argument](results/seven.tex) shows that the limiting quotient for two shapes cannot be attained by a strict realization. For [sixteen sites](results/sixteen.tex), the exclusion of 119 deletion pairs on a specified sample leaves one pair undecided. This does not determine the unrestricted value of H(16,3). The general order of planar weak nets in Handbook Problem 2 also remains open. [Four projections](results/fourkeys.tex) restrict the admissible rows in a depth calculation.

The expanded PDF preserves the three original archives B, C and D. The new attachment `E-Supplement.zip` contains the English source, the current tables, research material and programs. Its [instructions](supplement.md) explain how to follow a proof record to a packet. The [offline source table](appendix-links.tsv) maps links in both texts to their locations in the earlier archives. The Lean declarations retain the scope specified in Appendix C.

## Rebuilding the text

For a standalone build, unpack the source ZIP into a new directory. Its [build instructions](source.md) give the two Tectonic commands. The book can be typeset without this repository. Attaching evidence requires the project files.

For a repository build, start in this directory and choose an empty working directory outside the checkout. The following PowerShell commands use a fresh directory under the system temporary folder.

```powershell
$work = Join-Path ([System.IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
$text = Join-Path $work 'text'
$files = Join-Path $work 'files'
python -B prepare.py $text
Push-Location -LiteralPath $text
tectonic --keep-intermediates --keep-logs geometric-transversals-v5.5.tex
tectonic --keep-intermediates --keep-logs geometric-transversals-v5.5-expanded.tex
Pop-Location
python -B package.py $text $files
```

This build used Python 3.14.3, PyMuPDF 1.27.2.3, Tectonic 0.17.0 and Git. [Preparation](prepare.py) checks the 398 inherited inputs listed in [shared.sha256](shared.sha256) before combining them with this directory's 118 TeX files. It leaves the fifth edition untouched. For a fully cached TeX installation the two Tectonic commands can take `--only-cached`.

[Packaging](package.py) checks selected finite examples, resolves references in both books, builds the source and tables, and verifies the attachments after embedding them. The checks cover the specific evidence described in the text. They do not establish the general theorems independently. The checksums in [volumes.sha256](volumes.sha256) cover the two distributed PDFs, the source ZIP and the four tables. A fresh build also writes the fourth attachment separately and includes it in its own `SHA256SUMS`. PDF creation metadata can vary between builds.
