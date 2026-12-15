module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenRestriction
public import EpsNetsAnalysis.Transversals.Remaining.ElevenBoard

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
theorem by_valence (W : ℕ → ℕ → ℕ) (N : ℕ → ℕ)
    (case3 : Board 3 (W 3) (N 3) → False)
    (case4 : Board 4 (W 4) (N 4) → False)
    (case5 : Board 5 (W 5) (N 5) → False)
    (case6 : Board 6 (W 6) (N 6) → False)
    (case7 : Board 7 (W 7) (N 7) → False)
    (case8 : Board 8 (W 8) (N 8) → False)
    (case9 : Board 9 (W 9) (N 9) → False) : Obstruction := by
  intro I _ v g c
  obtain ⟨m,l,u,⟨b⟩⟩ := g.board c W N
  interval_cases m
  · exact case3 b
  · exact case4 b
  · exact case5 b
  · exact case6 b
  · exact case7 b
  · exact case8 b
  · exact case9 b

end
end EpsNets3D.Transversals.Eleven
