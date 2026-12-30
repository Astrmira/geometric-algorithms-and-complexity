# Geometric Transversals across Scales · v5.5

*Strong ε-Nets, Polytope Facets, and Navigable Graphs*

Xu Cao · Wenxuan Xiao · Wenrui Zhao

[Main text · 711 pages](geometric-transversals-v5.5.pdf) · [Expanded proofs · 1,047 pages](geometric-transversals-v5.5-expanded.pdf) · [Standalone English source](geometric-transversals-v5.5-source.zip)

On the cover, eight points meet twenty-eight black rectangles. A point that works in the first grid has to keep working as the rectangles grow wider and shorter. Can you find the rule that puts each point in the right place? Chapter 1 explains why the same rule works at all five scales.

For a different way in, put three pins at the corners of an equilateral triangle and draw a disk around each pin. As the disks grow, a single mark at the center can meet all three before any one disk reaches a second pin. If the mark must sit on a pin, the saving disappears. Which features of the drawing tell us how much that restriction costs?

Each of the nineteen chapters begins with a problem small enough to work through by hand. Follow the link after its solution to try the next problem, or keep reading for the proof of the general result. The two volumes share this sequence. The expanded text includes longer derivations, additional intermediate results and four offline archives.

This illustrated English working edition is dated December 2026. The [archived fifth edition](https://doi.org/10.5281/zenodo.25692010) retains its own DOI, source files and pagination. When citing a result from this working text, give the version, volume, result identifier and revision.

## Enter through a question

Choose a question in the book’s list of illustrations to reach the drawing. Select the figure number to return. The numbers below count PDF pages from the cover. The [reading table](reading.tsv) also gives the printed page and the internal destination for each entry.

| Question | Main | Expanded |
| --- | ---: | ---: |
| Why do the same eight points hit all twenty-eight rectangles on the cover? | [14](geometric-transversals-v5.5.pdf#page=14) | [14](geometric-transversals-v5.5-expanded.pdf#page=14) |
| Which of the forty figures should I start with? | [4](geometric-transversals-v5.5.pdf#page=4) | [4](geometric-transversals-v5.5-expanded.pdf#page=4) |
| Why do three disks need three pins but only one freely chosen mark? | [6](geometric-transversals-v5.5.pdf#page=6) | [6](geometric-transversals-v5.5-expanded.pdf#page=6) |
| Which of five pieces of paper can we discard? | [10](geometric-transversals-v5.5.pdf#page=10) | [10](geometric-transversals-v5.5-expanded.pdf#page=10) |
| How many sites must we mark for balls in space and ellipses in the plane? | [12](geometric-transversals-v5.5.pdf#page=12) | [12](geometric-transversals-v5.5-expanded.pdf#page=12) |
| What changes when two ellipse shapes are allowed? | [86](geometric-transversals-v5.5.pdf#page=86) | [99](geometric-transversals-v5.5-expanded.pdf#page=99) |
| How many deletions can the center of a square survive? | [117](geometric-transversals-v5.5.pdf#page=117) | [159](geometric-transversals-v5.5-expanded.pdf#page=159) |
| What is known for arbitrary convex sets in the plane? | [126](geometric-transversals-v5.5.pdf#page=126) | [168](geometric-transversals-v5.5-expanded.pdf#page=168) |
| How large can the degree of an infinitely ruled surface be? | [176](geometric-transversals-v5.5.pdf#page=176) | [286](geometric-transversals-v5.5-expanded.pdf#page=286) |
| What changes above half the maximum degree? | [177](geometric-transversals-v5.5.pdf#page=177) | [288](geometric-transversals-v5.5-expanded.pdf#page=288) |
| Can the same drawing be worst at two thresholds? | [226](geometric-transversals-v5.5.pdf#page=226) | [373](geometric-transversals-v5.5-expanded.pdf#page=373) |
| Can we keep yesterday’s marks? | [389](geometric-transversals-v5.5.pdf#page=389) | [678](geometric-transversals-v5.5-expanded.pdf#page=678) |
| Which edges of a stretched square are forced? | [518](geometric-transversals-v5.5.pdf#page=518) | [841](geometric-transversals-v5.5-expanded.pdf#page=841) |
| Which hypotheses enter the discussion of Handbook Problems 2–9? | [598](geometric-transversals-v5.5.pdf#page=598) | [933](geometric-transversals-v5.5-expanded.pdf#page=933) |
| Which questions remain open? | [605](geometric-transversals-v5.5.pdf#page=605) | [940](geometric-transversals-v5.5-expanded.pdf#page=940) |
| Where are the examples, symbols and six problems with solutions? | [608](geometric-transversals-v5.5.pdf#page=608) | [943](geometric-transversals-v5.5-expanded.pdf#page=943) |
| How can I check the 49 triples using only integers? | [662](geometric-transversals-v5.5.pdf#page=662) | [998](geometric-transversals-v5.5-expanded.pdf#page=998) |
| Which individual statements have Lean proofs? | [683](geometric-transversals-v5.5.pdf#page=683) | [1019](geometric-transversals-v5.5-expanded.pdf#page=1019) |
| Which calculations support the additional results? | [695](geometric-transversals-v5.5.pdf#page=695) | [1031](geometric-transversals-v5.5-expanded.pdf#page=1031) |

## Following a proof

A red ribbon marks the start of each theorem. The PDF outline lists the same titles under the relevant sections. The [theorem index](theorems.tsv) pairs all 284 theorems in the main text with the corresponding statements in the expanded proofs and lists the twelve theorems that appear only there. For example, *Two equations on a ruled surface* is Theorem 11.9 in the main text and Theorem 11.11 in the expanded proofs.

The [result concordance](pages.tsv) locates 249 earlier identifiers and 28 groups of additions. The [surface entries](illustrated.tsv) distinguish the sharp degree bound, the plane model and the conditional inverse theorem. The [proof records](proofs.tsv) describe the hypotheses and evidence for each addition.

For example, [the seven-site argument](results/seven.tex) shows that the limiting quotient for two shapes cannot be attained by a strict realization. For [sixteen sites](results/sixteen.tex), the exclusion of 119 deletion pairs on a specified sample leaves one pair undecided. This does not determine the unrestricted value of H(16,3). The general order of planar weak nets in Handbook Problem 2 also remains open. [Four projections](results/fourkeys.tex) restrict the admissible rows in a depth calculation.

The expanded PDF preserves the three original archives B, C and D. The new attachment `E-Supplement.zip` contains the English source, the current tables, research material and programs. Its [instructions](supplement.md) explain how to follow a proof record to a packet. The [offline source table](appendix-links.tsv) maps links in both texts to their locations in the earlier archives. The Lean declarations retain the scope specified in Appendix C.

## Rebuilding the text

To reproduce the page references, unpack the standalone source ZIP into an empty directory and let Tectonic generate fresh auxiliary files for each volume. The [build instructions](source.md) give the two Tectonic commands. The book can be typeset without this repository. Attaching evidence requires the project files.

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

This build used Python 3.14.3, PyMuPDF 1.27.2.3, Tectonic 0.17.0 and Git. [Preparation](prepare.py) checks the 362 inherited inputs listed in [shared.sha256](shared.sha256) before combining them with the 200 TeX files in this directory, the STIX Two fonts, their [license](fonts/OFL.txt) and the [finite examples](checks/verify_examples.py). It leaves the fifth edition untouched. For a fully cached TeX installation the two Tectonic commands can take `--only-cached`.

[Packaging](package.py) checks selected finite examples, matches theorem titles and resolves references in both books, builds the source and tables, and verifies the attachments after embedding them. The checks cover the specific evidence described in the text. They do not establish the general theorems independently. The checksums in [volumes.sha256](volumes.sha256) cover the two distributed PDFs, the source ZIP and the six tables. A fresh build also writes the fourth attachment separately and includes it in its own `SHA256SUMS`. PDF creation metadata can vary between builds.
