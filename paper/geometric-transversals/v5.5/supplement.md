# Evidence and source supplement · v5.5

This supplement accompanies the expanded English text of *Geometric Transversals across Scales*. It contains the complete manuscript and the sources needed for the additional results discussed there. The original three attachments preserve the fifth edition unchanged.

## Trace one result

For the example of 49 triples, look up `V55-ROSTER` in `proofs.tsv` and `pages.tsv`. The first table states the precise claim. The second locates it in both books. For a short check, open `source/results/coordinates.tex` and use only the integer table and the sign test in `source/results/roster.tex`. The file `A0886/compact-ordinary-cert.json` in `research/abc.zip` supplies a second copy of the numbers. A0884 uses a different certificate. The older 45-success and 46-success configurations have different coordinates.

To locate another result, follow its V55 identifier in `packets.tsv`. A packet can contain exploratory examples, earlier bounds and later corrections. The statements in the book say which hypotheses and deductions are used. A result on a specified sample need not bound the worst sample of that size.

## Where the files lead

- `pages.tsv` lists the 249 result identifiers of the illustrated revision and 28 groups of additions. Columns ending in `_print` use the printed number. Those ending in `_pdf` count from the first page of the file, starting at one. The destination columns are internal PDF names.
- `theorems.tsv` matches the two volumes by theorem title and gives each number, printed page, PDF page and bookmark destination. Labels separated by commas refer to the same theorem. A dash marks an unnumbered statement or a missing label. Empty main-volume fields indicate that the theorem appears only in the expanded proofs.
- `reading.tsv` links the illustrated questions, the opening problems, longer arguments, individual Handbook questions, closing chapters and proof records to both volumes.
- `appendix-links.tsv` maps the repository citations in both volumes to the three historical attachments, with paths inside nested archives when needed. An empty `member` means that `file` itself is the destination. The `v5_row` column gives the row in `docs/appendix-links.tsv` in D, counting its header as row one. A dash in that column identifies one of the four references to Notes 1540–1543 added in the illustrated text. The notes themselves are in D. The page numbers in the earlier table belong to the fifth edition.
- `illustrated.tsv` records the two surface theorems R06RD and R06RM together with the updated reference list for the inverse statement R06Y. The geometric hypotheses of these three statements differ.
- `proofs.tsv` gives a short English statement, the kind of evidence and the identifiers of the relevant sources. `packets.tsv` supplies the corresponding file locations.
- `source` contains both entry files, shared proofs, tables, diagrams, worked examples and the English references. See [the build notes](source/README.md) to compile the text.
- `research/abc.zip` preserves the complete A0001–A0984 collection, including dependencies used by the cited arguments. `research/parity.zip` contains the seven original-problem packets O0001–O0007. The broader collection of variants is outside this book. The member bytes are preserved. The catalog and its verification procedure are restricted to the two collections included here.
- `notes` contains notes 1831–2086 and the earlier notes cited by the proof records and the three surface entries. `experiments/handbook_20261223` contains accompanying programs and records. Many original notes offer a separate English proof within the same file.
- `SHA256SUMS` covers all the other files here. It is separate from the three historical manifests.

## Checking finite examples

The four attachments can be extracted into the same new, empty directory. The added files have their own `v5.5` prefix. From that subdirectory, Python 3.11 or later can perform the following checks using its standard library. The original diagnostic messages can be in Chinese.

```sh
python -B examples.py source research
python -B research/sources.py --verify
python -B research/finite.py
python -B research/cores.py
python -B research/cubics.py
```

The first command reads the actual typesetting inputs. It checks the two tables of time comparisons, the sphere data, the list of exceptional deletion pairs, the endpoints and leaf counts of all eight intervals for the seven-site comparison, the 21 rational entries from Note 2022, the two final coefficient roundings and small examples that admit direct enumeration. The second verifies packet identities, sizes and digests. The third checks the triple constructions and the first enumeration of the 120 fixed cores. The fourth checks alignment of the 13 later exclusions with the original coordinates. The last checks the cubic certificates. Two more finite checks are available in the same directory.

```sh
python -B source/checks/verify_examples.py
python -B experiments/handbook_20261223/sharp_surface_degrees_and_multipoint_bounds.py
```

The first covers the grid on the cover and selected examples involving ellipses, depth, and navigation. The second checks finite instances of calculations used for the surface theorems. The arguments for arbitrary degrees are in the book.

The larger replay programs have additional requirements such as Node.js, a C++ compiler or Python packages.

To read a packet without running a program from it, use the following commands in the same directory.

```sh
python -B research/sources.py --list A0886
python -B research/sources.py --show A0886 proof.md
```

For an individual packet the index preserves a short member name and the original research path. The command `--export A0886 new-folder` writes verified members into a previously nonexistent directory. Some historical scripts refer to longer original file names or to other folders. For the eight-site check, extract B alongside this supplement so that `experiments/geometry_20261224` exists one level above `v5.5`. For the seven-site check, the interval subdivision and the symbolic reductions have separate inputs. A program that verifies them does not replace the reduction of geometric configurations to the certified parameter domains.
