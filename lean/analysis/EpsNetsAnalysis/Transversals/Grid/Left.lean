module

public import EpsNetsAnalysis.Transversals.Grid.Routing

@[expose] public section

namespace EpsNets3D.Transversals.Grid
noncomputable section
open scoped Classical
open Finset


open BinaryGrid
variable {d q : ℕ} {r : Label}

def left (d q : ℕ) := (labels d).filter (fits q)

theorem full_x (m : r ∈ labels d) : (2*r.2.1+1)*2^r.1 ≤ 2^d := by
  have a := (mem_labels.mp m).1
  have h : 2*r.2.1 < 2^(d-r.1) := by
    have v := (Nat.div_lt_iff_lt_mul (by positivity : 0 < 2^r.1)).mpr
      (show (corner d r).1 < 2^(d-r.1) * 2^r.1 by
        rw [←pow_add,Nat.sub_add_cancel a];exact (mem_cells.mp (corner_mem m)).1)
    rwa [(corner_hit d r).1] at v
  exact (Nat.mul_le_mul_right (2^r.1) h).trans_eq (by rw [←pow_add,Nat.sub_add_cancel a])

theorem all_left (p : 2*q = 2^d) : left d q = labels d := by
  exact filter_true_of_mem (fun _ m => (full_x m).trans_eq p.symm)

theorem mono_labels : labels d ⊆ labels (d+1) := by
  intro x m
  obtain ⟨i,u,v⟩ := mem_labels.mp m
  exact mem_labels.mpr ⟨by omega,u.trans_le (Nat.pow_le_pow_right (by decide) (by omega)),v⟩

def shift (d : ℕ) (r : Label) : Label :=
  (r.1,r.2.1+2^(d-r.1-1),r.2.2)

theorem shift_inj (d : ℕ) : Function.Injective (shift d) := by
  rintro ⟨i,a,b⟩ ⟨j,c,e⟩ h
  simp [shift] at h
  obtain ⟨rfl,h,rfl⟩ := h
  simp_all

theorem lower_level (m : r ∈ left d q) (small : 2*q < 2^d) : r.1 < d := by
  have a : 2^r.1 ≤ (2*r.2.1+1)*2^r.1 :=
    le_mul_of_one_le_left (Nat.zero_le _) (by omega)
  have b : 2^r.1 < 2^d := (a.trans (mem_filter.mp m).2).trans_lt small
  by_contra! z
  exact b.not_ge (Nat.pow_le_pow_right (by decide) z)

theorem moved {Q : ℕ} (m : r ∈ left d q) (small : 2*q < 2^d) (size : 2*Q = 2^d+2*q) :
    shift d r ∈ left (d+1) Q := by
  have t := lower_level m small
  obtain ⟨u,v⟩ := mem_filter.mp m
  obtain ⟨_,l,h⟩ := mem_labels.mp u
  refine mem_filter.mpr ⟨mem_labels.mpr ⟨by simp [shift];omega,?_,h⟩,?_⟩
  · change r.2.1+2^(d-r.1-1) < 2^(d+1-r.1-1)
    rw [show d+1-r.1-1 = d-r.1-1+1 by omega,pow_succ]
    omega
  have e : 2*2^(d-r.1-1)*2^r.1 = 2^d := by
    rw [←pow_succ',←pow_add,show d-r.1-1+1+r.1 = d by omega]
  unfold fits at v ⊢
  simp only [shift]
  rw [size]
  linarith

theorem join {Q : ℕ} (small : 2*q < 2^d) (size : 2*Q = 2^d+2*q) :
    (labels d).card + (left d q).card ≤ (left (d+1) Q).card := by
  let V := (left d q).image (shift d)
  have dis : Disjoint (labels d) V := by
    apply disjoint_left.mpr
    intro y h a
    obtain ⟨r,_,rfl⟩ := mem_image.mp a
    have t := (mem_labels.mp h).2.1
    simp [shift] at t
  have sub : labels d ∪ V ⊆ left (d+1) Q := by
    refine union_subset (fun i m => mem_filter.mpr ⟨mono_labels m,?_⟩) ?_
    · unfold fits
      linarith only [full_x m,size,Nat.zero_le q]
    exact image_subset_iff.mpr (fun r m => moved m small size)
  have t := card_le_card sub
  rwa [card_union_of_disjoint dis,show V.card = (left d q).card from
    card_image_of_injective _ (shift_inj d)] at t

end
end EpsNets3D.Transversals.Grid
