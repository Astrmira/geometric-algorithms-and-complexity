module

public import EpsNetsAnalysis.Transversals.Column16.Features

@[expose] public section

namespace EpsNets3D.Transversals.Column16
noncomputable section
open scoped Classical
open Finset

open Nav BinaryGrid Grid Dyadic16 Embedding16 Fusion16
variable {h k l d : ℕ}

theorem rc (p : 1 ≤ k) (x : Rows h k) (a : Axis h) :
    Dyadic16.integral (row x a) ∧ Embedding16.budget (height h k) 8 (row x a) := by
  have f (i : Fin 4) := And.intro (icoeff k x.2.val i) (coeff_size h p x.2.val i)
  rcases a with ⟨i,v⟩|w
  · by_cases e : i=x.1
    · subst i
      simp only [row,pair,Sum.elim_inl,singleBlock,ite_true]
      fin_cases v
      · exact f 2
      exact f 3
    simp only [row,pair,Sum.elim_inl,singleBlock,ite_eq_right e]
    exact ⟨⟨0,by simp⟩,zero_budget (by linarith [low h p]) _⟩
  fin_cases w
  · exact f 0
  · exact f 1
  exact ⟨io ..,offset_size h p _⟩

theorem cc (p : 1 ≤ k) (x : Data h k) (a : Axis h) :
    Dyadic16.integral (col x a) ∧ Embedding16.budget (height h k) 8 (col x a) := by
  have g : 1 ≤ height h k := by linarith [low h p]
  have f (i : ℕ) : Dyadic16.integral (digit k i) ∧
      Embedding16.budget (height h k) 8 (digit k i) :=
    ⟨⟨bits 4 k i,by simp [digit]⟩,(digits ..).mono g (by decide)⟩
  have u (i : ℕ) : Dyadic16.integral ((digit k i)^2) ∧
      Embedding16.budget (height h k) 8 ((digit k i)^2) :=
    ⟨⟨(bits 4 k i:ℤ)^2,by simp [digit]⟩,((digits ..).pow 2).mono g (by decide)⟩
  rcases a with ⟨i,v⟩|w
  · fin_cases v
    · exact f _
    exact u _
  fin_cases w
  · exact f _
  · exact u _
  exact ⟨⟨1,by change (1:ℝ)=_;simp⟩,(unit_budget _).mono g (by decide)⟩

theorem dimension (h : ℕ) : Fintype.card (Axis h) = 2*h+3 := by
  simp [Axis,mul_comm]

def matrix (g : 1 ≤ h) (p : 1 ≤ k) :
    Transfer16.Matrix (relation h p) (Axis h) ((height h k)^8) where
  first := row
  last := fun y => col y.val
  fi := row_inj
  li := (col_inj p).comp Subtype.val_injective
  fz := fun x j => (rc p x j).1
  lz := fun y j => (cc p y.val j).1
  bound := (low h p).trans (le_self_pow₀ (by linarith [low h p]) (by decide))
  width := by
    have v : Fintype.card (Axis h) ≤ Fintype.card (Dyadic16.Axis h) := by
      rw [dimension]
      simp [Dyadic16.Axis]
      omega
    exact (Nat.cast_le.mpr v).trans ((Dyadic16.dimension h p).trans
      (le_self_pow₀ (by linarith [low h p]) (by decide)))
  fh := fun x i => one_budget (rc p x i).2
  lh := fun y i => one_budget (cc p y.val i).2
  yes := fun x y e => by rw [eval p];exact (score_sign _ _).1 e
  no := fun x y e => by rw [eval p];exact (score_sign _ _).2 e
  whole := ⟨((4:ℤ)^(k+h))^8,by simp [height]⟩

end
end EpsNets3D.Transversals.Column16
