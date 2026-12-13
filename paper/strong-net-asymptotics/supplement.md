# Sharp Asymptotics for Strong Epsilon-Nets of Halfspaces and Balls

## Exact finite checks

Run these commands from the directory containing this file. Use Python 3.10 or later in the default mode with assertions enabled. All four programs use only the standard library. The random seeds select fixed finite examples.

```sh
python -B interval_switches.py
python -B interval_blocks.py
python -B check_laws.py
python -B permuted_paths.py
```

* **interval_switches.py** enumerates the query traces of small networks. It checks the suffix permutations, the strict unit-ball and ellipse tests, and the dynamic program under two choices of initial scores, including the negative of each optimal starting value. Its unit-ball examples use separate two-dimensional coordinate blocks for the components.
* **interval_blocks.py** enumerates the good, blocked and vacant states on three binary levels. It also checks dyadic coordinates after a renewal and the selection of two among four components on a trigonometric moment curve. The angles are given by rational points of the circle, so squared-distance tests are exact.
* **check_laws.py** independently enumerates weighted states to check the conditional predecessor probabilities. Its second calculation compares a two-word network with queries computed from the ellipse coefficients for all 16 switch assignments and 256 subsets per assignment.
* **permuted_paths.py** enumerates predecessors under random permutations for a small binary network, checks geometric traces and compares the increasing-path recurrence with direct search. It includes an additional check on a parabolic cylinder.

In the scripts digit zero is processed first. In the paper the same digit has index one. A positive score counts collected labels in the interval model and changes of label in the increasing-path model. All geometry checks use strict signs after clearing denominators. The finite examples illustrate the constructions and do not enter the asymptotic arguments.

## Replaying the Lean declarations

From the ancillary directory, with Python 3.10 or later, Git and Lean 4.36.0 (via elan or on PATH), run

~~~sh
cd lean/analysis
python -B replay.py
~~~

The manifests pin the external dependencies. The first run needs network access. The script fetches the cache for the Mathlib imports listed in `mathlib-imports.txt`, runs `lake build EpsNetsAnalysis`, then runs `lake env lean Checks.lean`. Pass `--no-cache` to skip the cache download. The local umbrella module imports only the dependencies of this paper's checks.

Compare the output with `lean-audit.txt` in the ancillary directory. Each `#print axioms` query must report dependencies drawn from `propext`, `Classical.choice` and `Quot.sound`. The script checks the names as well as the dependencies. The declarations below are relative to `EpsNets3D.Transversals`.

| Declaration | Mathematical scope |
| --- | --- |
| `Shallow.shallow_half`, `Shallow.halfspaces` | The labelled-list trace count and the weighted upper bound with constant 80. The output is supported on positive-mass sites. |
| `Profile.plane_lift`, `Profile.ball_lift`, `Profile.open_unit_lift`, `Shallow.ellipses` | Linear tests in the lifted coordinates. See `Shallow.Lifted` for the quantifiers and the boundary flag. |
| `Profile.upper_profile`, `Profile.uniform` | The explicit relative upper bound for R at least 8 and the two asymptotic upper bounds. The cutoff precedes the dimension and the integer threshold. |
| `Omit.uniform` | For a lift to four dimensions, N at least 5 and 1 ≤ k < N, the omitted count at threshold k+1 is at least N to the power 1−1/k divided by 4194304. |
| `Omit.Carries.bound`, `Omit.Carries.three` | The finite box bound and the rounded triple bound for systems admitting the digit paths of `Omit.Carries`. The examples at N = 1000 are `Omit.thousand_three` and `Omit.four`. |
| `Omit.fixed_thresholds` | Fixed positive k, threshold k+1, for three-dimensional balls, common-origin unit balls in three dimensions, axis-parallel ellipses and the two-axis tangent subfamily. |

The extension of the box construction to the other families with b = 1 is explained in Section 9. The matching leading lower bounds, simultaneous critical window, short-coordinate construction and the long-path argument for varying thresholds are mathematical proofs in the paper.
