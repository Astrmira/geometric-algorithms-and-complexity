module

public import EpsNetsAnalysis.Transversals.Remaining.AnchorSize

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset Prob Nav Terminal FreeSites Filter Topology
open scoped Classical
noncomputable section

open scoped RealInnerProductSpace
variable {I A B : Type} {D : Trial I} {S T : Finset I} {u : E}

variable [Fintype A]

def Trial.block (D : Trial I) (y : A → I) (j : ℕ) :=
  ∑ T : Parts A j, flag (D.runs (support y) ∧ D.tight y = T.val)

theorem Trial.block_eq (D : Trial I) (y : A → I) (j : ℕ) :
    D.block y j = flag (D.runs (support y) ∧ (D.tight y).card = j) := by
  by_cases z : (D.tight y).card = j
  · let T : Parts A j := ⟨D.tight y,mem_powersetCard.mpr ⟨subset_univ _,z⟩⟩
    unfold Trial.block
    rw [sum_eq_single T]
    · simp [T,z]
    · intro U _ e
      exact ite_eq_right (fun w => e (Subtype.ext w.2.symm))
    exact fun r => (r (mem_univ _)).elim
  · have q (U : Parts A j) : D.tight y ≠ U.val := fun e => z ((congrArg card e).trans (size_part U))
    simp [block,flag,q,z]

def Trial.three (D : Trial I) (y : A → I) :=
  D.block y 0 + D.block y 1 + D.block y 2

theorem Trial.bounds (D : Trial I) (y : A → I) :
    0 ≤ D.three y ∧ D.three y ≤ flag (D.runs (support y)) := by
  simp only [three,block_eq]
  refine ⟨add_nonneg (add_nonneg (flag_nn _) (flag_nn _)) (flag_nn _),?_⟩
  by_cases h : D.runs (support y)
  · rcases lt_or_ge (D.tight y).card 3 with l|l
    · interval_cases (D.tight y).card <;> simp [flag,h]
    simp [flag,h,show (D.tight y).card ≠ 0 by omega,
      show (D.tight y).card ≠ 1 by omega,show (D.tight y).card ≠ 2 by omega]
  simp [flag,h]

theorem Trial.recovers [Fintype I] (gp : General D.site univ)
    {y : A → I} (inj : Function.Injective y) :
    D.three y = flag (D.runs (support y)) := by
  simp only [three,block_eq]
  by_cases h : D.runs (support y)
  · have r := h.few gp inj
    interval_cases (D.tight y).card <;> simp [flag,h]
  simp [flag,h]

end
end EpsNets3D.Transversals.Records
