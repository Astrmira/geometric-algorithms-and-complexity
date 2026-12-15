module

public import EpsNetsAnalysis.Transversals.Remaining.Untie

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

variable {R : ℕ} {i j z : Fin R}

def delta (i j : Fin R) := i.val-j.val+(j.val-i.val)
def adj (i : Fin R) := univ.filter fun j => delta i j = 1

theorem adj_iff : j ∈ adj i ↔ delta i j = 1 := by simp [adj]

theorem different (m : j ∈ adj i) : i ≠ j := by
  rw [adj_iff,delta] at m
  omega

theorem closer (n : j ≠ i) : ∃ z ∈ adj i, delta z j < delta i j := by
  rcases lt_or_gt_of_ne (Fin.val_ne_of_ne n) with l|l
  · refine ⟨⟨i.val-1,by omega⟩,adj_iff.mpr ?_,?_⟩ <;> unfold delta <;> simp only <;> omega
  refine ⟨⟨i.val+1,by omega⟩,adj_iff.mpr ?_,?_⟩ <;> unfold delta <;> simp only <;> omega

theorem separate_sides {u : Fin R} (a : j ∈ adj i) (b : z ∈ adj i) (e : u ≠ i)
    (l : delta u j ≤ 1) (r : delta u z ≤ 1) : j = z := by
  rw [adj_iff] at a b
  unfold delta at *
  omega

theorem within_two (a : j ∈ adj i) (b : delta z j ≤ 1) : delta i z ≤ 2 := by
  rw [adj_iff] at a
  unfold delta at *
  omega

theorem left_count (i : Fin R) :
    (univ.filter (fun j : Fin R => i.val = j.val+1)).card =
      if 0 < i.val then 1 else 0 := by
  split
  next h =>
    apply card_eq_one.mpr
    refine ⟨⟨i.val-1,by omega⟩,?_⟩
    ext a; simp [Fin.ext_iff];omega
  next h =>
    apply card_eq_zero.mpr
    apply eq_empty_of_forall_notMem
    intro a m
    have t := (mem_filter.mp m).2
    omega

theorem adj_total (r : 0 < R) :
    ∑ i : Fin R, (adj i).card = 2*(R-1) := by
  let f := fun (i j : Fin R) => if i.val = j.val+1 then 1 else 0
  have a (i : Fin R) : (adj i).card = ∑ j, (f i j + f j i) := by
    have e : (adj i).card = ∑ j : Fin R, if delta i j = 1 then 1 else 0 := by simp [adj]
    rw [e]
    refine sum_congr rfl fun j _ => ?_
    unfold f delta
    split_ifs <;> omega
  have b : ∑ i, ∑ j, f i j = R-1 := by
    have e (i : Fin R) : ∑ j, f i j = if 0 < i.val then 1 else 0 := by
      simp [f,left_count]
    simp_rw [e]
    rw [sum_boole,Nat.cast_id]
    have eq : (univ.filter fun i : Fin R => 0 < i.val) = univ.erase ⟨0,r⟩ := by
      ext i; simp [Fin.ext_iff];omega
    rw [eq,card_erase_of_mem (mem_univ _),card_univ,Fintype.card_fin]
  simp_rw [a,sum_add_distrib]
  have c : ∑ i, ∑ j, f j i = R-1 := sum_comm.trans b
  rw [b,c];omega

end
end EpsNets3D.Transversals.Parametric
