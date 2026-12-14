module

public import EpsNetsAnalysis.Transversals.Remaining.BandTables

@[expose] public section
namespace EpsNets3D.Transversals.Bands
open Finset Filter Topology
open scoped Classical
noncomputable section

variable {t q : ℕ} [NeZero t]

def window (s : Fin t) (q : ℕ) := univ.filter (fun x : Fin t => (x+s).val < q)

theorem split_window (s : Fin t) (a : 2 ≤ q) (b : q ≤ t) :
    ∃ l u v w : Fin t, l ≤ u ∧ v ≤ w ∧ Disjoint (Icc l u) (Icc v w) ∧
      Icc l u ∪ Icc v w = window s q ∧ #(Icc l u) + #(Icc v w) = q := by
  have test (x : Fin t) : x ∈ window s q ↔
      (if t ≤ x.val+s.val then x.val+s.val-t else x.val+s.val) < q := by
    simp [window,Fin.val_add_eq_ite]
  by_cases e : s.val = 0
  · refine ⟨0,0,⟨1,by omega⟩,⟨q-1,by omega⟩,le_rfl,show 1 ≤ q-1 by omega,?_,?_,?_⟩
    · rw [disjoint_left]
      intro x
      simp only [mem_Icc,Fin.le_def,Fin.val_zero];omega
    · ext x
      rw [test];simp only [mem_union,mem_Icc,Fin.le_def,Fin.val_zero];split <;> omega
    · simp only [Fin.card_Icc,Fin.val_zero];omega
  by_cases r : q ≤ s.val
  · refine ⟨⟨t-s.val,by omega⟩,⟨t-s.val,by omega⟩,
      ⟨t-s.val+1,by omega⟩,⟨t-s.val+q-1,by omega⟩,le_rfl,show t-s.val+1 ≤ t-s.val+q-1 by omega,?_,?_,?_⟩
    · rw [disjoint_left]
      intro x
      simp only [mem_Icc,Fin.le_def];omega
    · ext x
      rw [test];simp only [mem_union,mem_Icc,Fin.le_def];split <;> omega
    · simp only [Fin.card_Icc];omega
  refine ⟨0,⟨q-s.val-1,by omega⟩,⟨t-s.val,by omega⟩,lastC t,
    Fin.zero_le _,to_last _,?_,?_,?_⟩
  · rw [disjoint_left]
    intro x
    simp only [mem_Icc,Fin.le_def,Fin.val_zero,lastC];omega
  · ext x
    rw [test];simp only [mem_union,mem_Icc,Fin.le_def,Fin.val_zero,lastC];split <;> omega
  · simp only [Fin.card_Icc,Fin.val_zero,lastC];omega

theorem leading (a : 2 ≤ q) (b : q ≤ t) :
    ∑ x : Fin t, (if x.val < q then (1:ℝ) else 0) = q := by
  have s : univ.filter (fun x : Fin t => x.val < q) = Icc 0 (⟨q-1,by omega⟩ : Fin t) := by
    ext x;simp only [mem_filter,mem_univ,mem_Icc,Fin.le_def,Fin.val_zero,true_and];omega
  rw [← sum_filter,s,sum_const,Fin.card_Icc]
  simp [show q-1+1 = q by omega]

theorem window_average (a : 2 ≤ q) (b : q ≤ t) (W : Fin t → ℝ) :
    ∑ s : Fin t, ∑ x ∈ window s q, W x = (q:ℝ) * ∑ x, W x := by
  simp_rw [window,sum_filter]
  rw [sum_comm,mul_sum]
  apply sum_congr rfl
  intro x _
  have h := Equiv.sum_comp (Equiv.addLeft x) (fun y : Fin t => if y.val < q then (1:ℝ) else 0)
  rw [leading a b] at h
  rw [← h,sum_mul]
  apply sum_congr rfl
  intro y _
  change _ = (if (x+y).val < q then (1:ℝ) else 0) * W x
  split <;> simp only [one_mul,zero_mul]

end
end EpsNets3D.Transversals.Bands
