module

public import EpsNetsAnalysis.TwoB.SamplePins

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {X : Type} [Fintype X] {D : ℕ} [NeZero D] {A W : Finset X} {x y z : X}

omit [Fintype X] in
theorem third_or_clean (h : x ∈ W) (j : y ∈ W.erase x) (Z : Finset X) :
    event (x ∈ Z ∧ y ∈ Z) ≤ event (W ∩ Z = {x,y}) +
      ∑ z ∈ (W.erase x).erase y, event (x ∈ Z ∧ y ∈ Z ∧ z ∈ Z) := by
  by_cases t : x ∈ Z ∧ y ∈ Z
  · rw [event_yes t]
    by_cases u : W ∩ Z = {x,y}
    · rw [event_yes u]; omega
    have v : ¬ W ∩ Z ⊆ {x,y} := by
      intro f
      exact u (Subset.antisymm f (insert_subset (mem_inter.mpr ⟨h,t.1⟩)
        (singleton_subset_iff.mpr (mem_inter.mpr ⟨(mem_erase.mp j).2,t.2⟩))))
    obtain ⟨z,hz,w⟩ := not_subset.mp v
    obtain ⟨a,b⟩ := mem_inter.mp hz
    have q : z ∈ (W.erase x).erase y := mem_erase.mpr ⟨fun e =>
      w (mem_insert_of_mem (mem_singleton.mpr e)),mem_erase.mpr ⟨fun e => w (mem_insert.mpr
        (.inl e)),a⟩⟩
    apply le_add_left
    apply le_trans _ (single_le_sum (fun _ _ => Nat.zero_le _) q)
    simp [event,t.1,t.2,b]
  · rw [event_no t]
    exact Nat.zero_le _

theorem exposed_pair (h : x ∈ W) (j : y ∈ W.erase x)
    (d : 2*W.card ≤ D) :
    samples X D ≤ 2*D^2*(∑ c : X → Fin D, event (W ∩ takeZero c = {x,y})) := by
  have p := sum_le_sum (s := univ) (fun c _ => third_or_clean h j (takeZero (c : X → Fin D)))
  rw [sum_add_distrib,sum_comm (s := univ) (t := (W.erase x).erase y)] at p
  have a := Nat.mul_le_mul_left (D^3) p
  rw [mul_add] at a
  have eq := sum_congr (s₁ := (W.erase x).erase y) rfl
    (fun z e => pinned3 (mem_erase.mp j).1.symm
      (mem_erase.mp (mem_erase.mp e).2).1.symm (mem_erase.mp e).1.symm D)
  rw [← mul_sum] at eq
  rw [eq,sum_const,smul_eq_mul,pow_succ',mul_assoc D,pinned2 (mem_erase.mp j).1.symm] at a
  have w : ((W.erase x).erase y).card ≤ W.card :=
    card_le_card ((erase_subset _ _).trans (erase_subset _ _))
  apply le_of_mul_le_mul_left _ (NeZero.pos D)
  linarith only [a,Nat.mul_le_mul_right (samples X D) ((Nat.mul_le_mul_left 2 w).trans d)]

omit [Fintype X] in
theorem unique_partner (W : Finset X) (x : X) (Z : Finset X) :
    (∑ y ∈ W.erase x, event (W ∩ Z = {x,y})) ≤ event (x ∈ Z ∧ (W ∩ Z).card = 2) := by
  let T := (W.erase x).filter (fun y => W ∩ Z = {x,y})
  have eq : (∑ y ∈ W.erase x, event (W ∩ Z = {x,y})) = T.card := by
    simp only [T,card_filter_sum]
    apply sum_congr rfl
    intro y _
    by_cases e : W ∩ Z = {x,y} <;> simp [event,e]
  rw [eq]
  by_cases e : T.Nonempty
  · obtain ⟨y,hy⟩ := e
    obtain ⟨a,b⟩ := mem_filter.mp hy
    have n := (mem_erase.mp a).1
    have h : x ∈ Z := (mem_inter.mp (show x ∈ W ∩ Z by rw [b]; simp)).2
    have sz : (W ∩ Z).card = 2 := card_eq_two.mpr ⟨x,y,n.symm,b⟩
    rw [event_yes ⟨h,sz⟩]
    apply card_le_one.mpr
    intro s hs t ht
    obtain ⟨si,c⟩ := mem_filter.mp hs
    obtain ⟨_,u⟩ := mem_filter.mp ht
    have m : s ∈ ({x,t} : Finset X) := by rw [← u,c]; simp
    exact mem_singleton.mp ((mem_insert.mp m).resolve_left (mem_erase.mp si).1)
  · rw [not_nonempty_iff_eq_empty.mp e,card_empty]
    exact Nat.zero_le _

theorem exposed_row {k : ℕ} (h : x ∈ W) (h2 : 2 ≤ k) (lo : k ≤ W.card)
    (hi : W.card < 2*k) (e : D = 4*k) :
    samples X D ≤ 16*D *
      (∑ c : X → Fin D, event (x ∈ takeZero c ∧ (W ∩ takeZero c).card = 2)) := by
  have a := sum_le_sum (s := W.erase x) (fun _ j => exposed_pair h j (by omega : 2*W.card ≤ D))
  rw [sum_const,smul_eq_mul,← mul_sum,sum_comm,card_erase_of_mem h] at a
  have b := sum_le_sum (s := univ) (fun c _ => unique_partner W x (takeZero (c : X → Fin D)))
  have r := a.trans (Nat.mul_le_mul_left _ b)
  apply le_of_mul_le_mul_left _ (NeZero.pos D)
  linarith only [r,Nat.mul_le_mul_right (samples X D) (by omega : D ≤ 8*(W.card-1))]

end
end EpsNets3D.TwoB.Upper
