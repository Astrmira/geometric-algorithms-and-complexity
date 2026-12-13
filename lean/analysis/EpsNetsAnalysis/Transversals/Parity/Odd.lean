module

public import EpsNetsAnalysis.Transversals.Parity.Solve
public import Mathlib.Tactic.Positivity

@[expose] public section

namespace EpsNets3D.Transversals.Parity
noncomputable section
open scoped Classical
open Finset

variable {I E : Type} {H : Hyper I E} {s R : ℕ} {A B J : Finset I} {F G : Finset E}

def boundary (H : Hyper I E) (F : Finset E) :=
  (vertices H F).filter fun i => (degree H F i : Bit) = 1

def OddCut (H : Hyper I E) (b : E → Bit) (F : Finset E) :=
  boundary H F = ∅ ∧ (∑ e ∈ F, b e) = 1

def val (x : Bit) : ℝ := (x.val:ℝ)

theorem binary (x : Bit) : x = 0 ∨ x = 1 := by
  rw [← ZMod.val_eq_zero,← ZMod.val_eq_one (n := 2) (by decide)]
  have e := ZMod.val_lt x
  omega

@[simp] theorem val_zero : val 0 = 0 := by simp [val]

@[simp] theorem val_one : val 1 = 1 := by
  unfold val
  rw [show (1:Bit).val = 1 by decide,Nat.cast_one]

theorem val_add_one (x : Bit) : val (x+1) = 1-val x := by
  rcases binary x with rfl|rfl
  · simp
  · rw [CharTwo.add_self_eq_zero];simp

theorem val_nonneg (x : Bit) : 0 ≤ val x := Nat.cast_nonneg _

theorem val_le (x : Bit) : val x ≤ 1 := by
  rcases binary x with rfl|rfl <;> simp

theorem code_sum (H : Hyper I E) (F : Finset E) (x : I → Bit) (b : E → Bit) :
    (∑ e ∈ F, code H b x e) = (∑ i ∈ boundary H F, x i) + ∑ e ∈ F, b e := by
  have eq (e : E) (he : e ∈ F) :
      parity H x e = ∑ i ∈ vertices H F, if i ∈ H.row e then x i else 0 := by
    rw [sum_ite_mem,inter_eq_right.mpr (sub_row H he)]
    rfl
  unfold code
  rw [sum_add_distrib,sum_congr rfl eq,sum_comm,boundary,sum_filter]
  congr 1
  apply sum_congr rfl
  intro i _
  rw [← sum_filter,sum_const,nsmul_eq_mul]
  change (degree H F i : Bit)*x i = _
  rcases binary (degree H F i) with e|e <;> simp [e]

theorem boundary_odd (H : Hyper I E) (F : Finset E) :
    ((boundary H F).card : Bit) = F.card := by
  have e : ∀ j : E, code H (fun _ => 0) (fun _ => 1) j = 1 := by
    intro j
    simp only [code,parity,sum_const,nsmul_eq_mul,mul_one,H.three,add_zero]
    decide
  have eq := code_sum H F (fun _ => 1) (fun _ => 0)
  simp only [e,sum_const,nsmul_eq_mul,mul_one,mul_zero,add_zero] at eq
  exact eq.symm

theorem val_sum_lb {X : Type} {P : Finset X} {x : X → Bit} (h : (∑ i ∈ P, x i) = 1) :
    1 ≤ ∑ i ∈ P, val (x i) := by
  obtain ⟨i,hi,ne⟩ := exists_ne_zero_of_sum_ne_zero (h.symm ▸ one_ne_zero)
  have e := (binary (x i)).resolve_left ne
  exact le_trans (by rw [e,val_one] : 1 ≤ val (x i))
    (single_le_sum (fun _ _ => val_nonneg _) hi)

theorem dependency_cut {b : E → Bit} (odd : OddCut H b F) (x : I → Bit) :
    1 ≤ ∑ e ∈ F, val (code H b x e) := by
  apply val_sum_lb
  rw [code_sum,odd.1,sum_empty,zero_add,odd.2]

theorem weight_cut (H : Hyper I E) (odd : (F.card : Bit) = 1) (x : I → Bit) :
    1 ≤ (∑ e ∈ F, val (parity H x e)) + ∑ i ∈ boundary H F, (1-val (x i)) := by
  have eq := code_sum H F x (fun _ => 0)
  simp only [code,add_zero,sum_const_zero] at eq
  have a := sum_nonneg (s := F) fun e _ => val_nonneg (parity H x e)
  have b := sum_nonneg (s := boundary H F) fun i _ => sub_nonneg.mpr (val_le (x i))
  rcases binary (∑ i ∈ boundary H F, x i) with z|z
  · have u : (∑ i ∈ boundary H F, (x i+1)) = 1 := by
      rw [sum_add_distrib,z,zero_add,sum_const,nsmul_eq_mul,mul_one,boundary_odd,odd]
    have h := val_sum_lb u
    simp_rw [val_add_one] at h
    exact h.trans (le_add_of_nonneg_left a)
  · exact (val_sum_lb (eq.trans z)).trans (le_add_of_nonneg_right b)

theorem OddCut.large {b : E → Bit} (x : Expands H s) (odd : OddCut H b F) : s < F.card := by
  by_contra! c
  have ne : F.Nonempty := by
    by_contra h
    have e := odd.2
    rw [not_nonempty_iff_eq_empty.mp h,sum_empty] at e
    exact zero_ne_one e
  obtain ⟨i,a,_,one⟩ := x.private c F (Subset.refl F) ne ∅ (by simp)
  have t : i ∈ boundary H F := mem_filter.mpr ⟨(mem_sdiff.mp a).1,by rw [one];rfl⟩
  rw [odd.1] at t
  exact notMem_empty _ t

end
end EpsNets3D.Transversals.Parity
