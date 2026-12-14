module

public import EpsNetsAnalysis.Transversals.GridLift.Code
public import Mathlib.Analysis.SpecialFunctions.Arcosh

@[expose] public section

namespace EpsNets3D.Transversals.GridLift
noncomputable section
open scoped Classical
open Finset

open NetGraph _root_.EpsNets3D.Transversals.Lattice

variable {n B : ℕ} {i j k l : Fin n} {P : Fin n → ℤ × ℤ}

open Hyp

namespace Code
variable {I : Type} {C : I → Code}

def distance (C : I → Code) (i j : I) := Real.arcosh (score C i j)

theorem score_ge (h : ∀ i, (C i).Correct) (i j : I) : 1 ≤ score C i j := by
  rcases eq_or_ne (C i).vec (C j).vec with p|p
  · rw [score,p,(on_surface (h j)).refl]
  exact ((on_surface (h i)).lt (on_surface (h j)) p).le

theorem distance_lt (h : ∀ i, (C i).Correct) (i j k l : I) :
    distance C i j < distance C k l ↔ score C i j < score C k l :=
  Real.arcosh_lt_arcosh (zero_lt_one.trans_le (score_ge h i j))
    (zero_lt_one.trans_le (score_ge h k l))

theorem distance_eq (h : ∀ i, (C i).Correct) (i j k l : I) :
    distance C i j = distance C k l ↔ score C i j = score C k l := by
  simp only [le_antisymm_iff,← not_lt,distance_lt h]

theorem distance_table (h : ∀ i, (C i).Correct) :
    Exact (distance C) (tests C) :=
  fun i j t => (correct_tests h i j t).trans (distance_lt h _ _ _ _).symm

theorem distance_self (h : ∀ i, (C i).Correct) (i : I) :
    distance C i i = 0 := by
  rw [distance,score,(on_surface (h i)).refl,Real.arcosh_zero]

theorem valid_certificate [Fintype I] (h : ∀ i, (C i).Correct) (i : I) (k : ℕ) :
    (SingleYes (distance C) i k ↔ ∃ b, verifyOne (tests C) i k b) ∧
    (DirectedYes (distance C) k ↔ ∃ b, verifyDir (tests C) k b) :=
  ⟨check_one (distance_table h) i,check_dir (distance_table h)⟩

end Code

end
end EpsNets3D.Transversals.GridLift
