module

public import EpsNetsAnalysis.Transversals.Circle.Arc

@[expose] public section

namespace EpsNets3D.Transversals.Circle
noncomputable section
open scoped Classical
open Finset


open Nav
variable {n m : ℕ} [NeZero n]

def regular (n : ℕ) (i : Fin n) : ℝ := 6*i.val/n

theorem reg_inj (n : ℕ) [NeZero n] : Function.Injective (regular n) := by
  intro i j e
  unfold regular at e
  have h : (0:ℝ) < n := by exact_mod_cast (NeZero.pos n)
  have k := (div_left_inj₀ h.ne').mp e
  exact Fin.ext (Nat.cast_injective (R:=ℝ) (by linarith))

omit [NeZero n] in
theorem reg_zero (i : Fin n) : 0 ≤ regular n i := by unfold regular;positivity
theorem reg_six (i : Fin n) : regular n i < 6 := by
  unfold regular
  rw [div_lt_iff₀ (by exact_mod_cast (NeZero.pos n))]
  exact mul_lt_mul_of_pos_left (by exact_mod_cast i.isLt) (by norm_num)

theorem reg_chart (n : ℕ) [NeZero n] : Chart (regular n) := fun i j =>
  ⟨by linarith [reg_zero j,reg_six i],by linarith [reg_zero i,reg_six j]⟩

theorem rot (i j : Fin n) : arc (regular n i) (regular n (i+j)) = regular n j := by
  have b : (0:ℝ) < n := by exact_mod_cast (NeZero.pos n)
  have s : (j.val:ℝ) < n := by exact_mod_cast j.isLt
  unfold regular arc
  rw [Fin.val_add_eq_ite]
  by_cases g : n ≤ i.val+j.val
  · rw [ite_eq_left g,Nat.cast_sub g,Nat.cast_add]
    rw [ite_eq_right (by rw [div_le_div_iff_of_pos_right b];linarith)]
    field_simp
    ring
  rw [ite_eq_right g,Nat.cast_add]
  rw [ite_eq_left (by rw [div_le_div_iff_of_pos_right b];linarith [Nat.cast_nonneg (α:=ℝ) j.val])]
  field_simp
  ring

theorem across (l : 6*m < n) (h : n ≤ 6*(m+1)) (j : Fin n) :
    regular n j < 1 ↔ j.val ≤ m := by
  rw [regular,div_lt_iff₀ (by exact_mod_cast (NeZero.pos n)),one_mul]
  have e : (6:ℝ)*j.val < n ↔ 6*j.val < n := by norm_cast
  rw [e]
  omega

theorem size_block (a : 0 < m) (l : 6*m < n) (h : n ≤ 6*(m+1)) (i : Fin n) :
    (univ.filter (ringCover (regular n) i)).card = 2*m+1 := by
  let b : Fin n := ⟨m,by omega⟩
  let c : Fin n := ⟨n-m,by omega⟩
  have e (j : Fin n) : ringCover (regular n) i (i+j) ↔ j ∈ Iic b ∪ Ici c := by
    rw [ringCover,Near,rot,across l h,mem_union,mem_Iic,mem_Ici]
    change j.val ≤ m ∨ regular n j > 5 ↔ j.val ≤ m ∨ n-m ≤ j.val
    have eq : regular n j > 5 ↔ 5*n < 6*j.val := by
      rw [regular,gt_iff_lt,lt_div_iff₀ (by exact_mod_cast (NeZero.pos n))]
      norm_cast
    rw [eq]
    omega
  have t : Disjoint (Iic b) (Ici c) := by
    apply disjoint_left.mpr
    intro j g r
    have w : j.val ≤ m := (mem_Iic.mp g : j ≤ b)
    have o : n-m ≤ j.val := (mem_Ici.mp r : c ≤ j)
    omega
  have r : (univ.filter (ringCover (regular n) i)).card = (Iic b ∪ Ici c).card := by
    have f : (Iic b ∪ Ici c) = univ.filter (fun j => j ∈ Iic b ∪ Ici c) := by ext; simp
    rw [card_filter,f,card_filter]
    symm
    exact Fintype.sum_equiv (Equiv.addLeft i) _ _
      (by intro j; change _ = if ringCover (regular n) i (i+j) then (1:ℕ) else 0;by_cases o : j ∈ Iic b ∪ Ici c <;> simp [e,o])
  rw [r,card_union_of_disjoint t,Fin.card_Iic,Fin.card_Ici]
  change m+1+(n-(n-m)) = _
  omega

end
end EpsNets3D.Transversals.Circle
