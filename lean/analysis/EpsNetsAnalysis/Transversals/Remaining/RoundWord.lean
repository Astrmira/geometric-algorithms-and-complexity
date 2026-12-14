module

public import EpsNetsAnalysis.Transversals.Remaining.Cage
public import Mathlib.NumberTheory.SumFourSquares

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

-- 任取一个四平方分解，仅在平方范数处使用。
theorem vector_of_nat (m : ℕ) : ∃ v : Vec (Fin 4), sq v = m := by
  obtain ⟨a,b,c,d,e⟩ := Nat.sum_four_squares m
  refine ⟨![(a:ℤ),b,c,d],?_⟩
  simp [sq,Fin.sum_univ_succ]
  exact_mod_cast (by omega : a^2 + (b^2 + (c^2+d^2)) = m)

def four (n : ℕ) := (vector_of_nat n).choose

@[simp] theorem four_size (m : ℕ) : sq (four m) = m := (vector_of_nat m).choose_spec

abbrev Block := Unit ⊕ Fin 4

def block {Q : ℕ} (i : Fin Q) : Vec Block := join (one i.val) (four (Q^2-i.val^2))

theorem block_norm {Q : ℕ} (i : Fin Q) : sq (block i) = (Q:ℤ)^2 := by
  have a := Nat.pow_le_pow_left i.isLt.le 2
  rw [block,join_sq,one_sq,four_size,Nat.cast_sub a,Nat.cast_pow,Nat.cast_pow]
  ring

theorem block_ne {Q : ℕ} {i j : Fin Q} (e : i ≠ j) : block i ≠ block j := by
  intro z
  have b := congrFun z (Sum.inl ())
  change (i.val:ℤ) = j.val at b
  exact e (Fin.ext (Int.ofNat_inj.mp b))

end
end EpsNets3D.Transversals.Parametric
