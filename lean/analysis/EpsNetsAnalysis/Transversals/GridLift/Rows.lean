module

public import EpsNetsAnalysis.Transversals.GridLift.Source
public import EpsNetsAnalysis.Transversals.NetGraph.Words

@[expose] public section

namespace EpsNets3D.Transversals.GridLift
noncomputable section
open scoped Classical
open Finset

open NetGraph _root_.EpsNets3D.Transversals.Lattice

variable {n B : ℕ} {i j k l : Fin n} {P : Fin n → ℤ × ℤ}


theorem horizontal_test (P : Fin n → ℤ × ℤ) (B : ℕ) (i j k : Fin n) :
    hyp P B (some i) (some j) < hyp P B (some k) (some j) ↔
    dist (point (move P B i)) (point (move P B j)) <
      dist (point (move P B k)) (point (move P B j)) := by
  rw [test_lt,key,key,mul_lt_mul_iff_right₀ (zero_lt_one.trans (height_pos n B)),closer]

theorem seven (h : Box P B) (i : Fin n) :
    ∃ S, Row (hyp P B) (some i) S ∧ S.card ≤ 7 := by
  let a := fun j => point (move P B j)
  let x := fun j => a j-a i
  have u : Function.Injective a := point_inj.comp (move_inj P B)
  have f : ∀ j ∈ univ.erase i, x j ≠ 0 :=
    fun j m => sub_ne_zero.mpr (u.ne (mem_erase.mp m).1)
  obtain ⟨T,g⟩ := Planar.choose f
  refine ⟨insert none (T.image some),⟨?_,?_⟩,?_⟩
  · intro m
    have b : i ∈ T := by simpa using m
    exact (mem_erase.mp (g.sub b)).1 rfl
  · intro t p
    cases t with
    | none =>
      refine ⟨none,mem_insert_self ..,?_⟩
      rw [hyp_self]
      exact hyp_pos h _ _ (by simp)
    | some j =>
      have e : j ≠ i := fun q => p (congrArg some q)
      obtain ⟨k,m,v,_⟩ := g.meets j (mem_erase.mpr ⟨e,mem_univ _⟩)
      refine ⟨some k,mem_insert_of_mem (mem_image_of_mem _ m),?_⟩
      rw [horizontal_test,dist_comm (point (move P B i))]
      simpa [dist_eq_norm,x,a] using v
  · exact (card_insert_le ..).trans (Nat.add_le_add_right (card_image_le.trans g.six) _)

/-- 只用整数比较表枚举七个以内的邻居。 -/
def menu (P : Fin n → ℤ × ℤ) (B : ℕ) (i : Fin n) :=
  (subsets (Site n) 7).filter fun S =>
    lineOK (Code.tests (code P B)) (some i) (fun j => decide (j ∈ S))

theorem menu_iff {S : Finset (Site n)} :
    S ∈ menu P B i ↔ S.card ≤ 7 ∧ Row (hyp P B) (some i) S := by
  have q : rowBits (fun j => decide (j ∈ S)) = S := by ext; simp [rowBits]
  rw [menu,mem_filter,mem_subsets,check_line (Code.distance_table (correct P B)),q]
  rfl

theorem menu_nonempty (h : Box P B) (i : Fin n) : (menu P B i).Nonempty := by
  obtain ⟨S,r,c⟩ := seven h i
  exact ⟨S,menu_iff.mpr ⟨c,r⟩⟩

theorem menu_size (P : Fin n → ℤ × ℤ) (B : ℕ) (i : Fin n) :
    (menu P B i).card ≤ (n+2)^7 := by
  apply (card_filter_le ..).trans
  simpa [Site] using subsets_le (Site n) 7

def least (h : Box P B) (i : Fin n) : ℕ :=
  ((menu P B i).image Finset.card).min' ((menu_nonempty h i).image _)

theorem least_spec (h : Box P B) (i : Fin n) :
    (∃ S, Row (hyp P B) (some i) S ∧ S.card = least h i) ∧
    least h i ≤ 7 ∧
    ∀ S, Row (hyp P B) (some i) S → least h i ≤ S.card := by
  obtain ⟨S,m,g⟩ := mem_image.mp
    (min'_mem ((menu P B i).image Finset.card) ((menu_nonempty h i).image _))
  have q : S.card = least h i := g
  have b := q.symm.trans_le (menu_iff.mp m).1
  refine ⟨⟨S,(menu_iff.mp m).2,q⟩,b,?_⟩
  intro s r
  rcases le_total 7 s.card with c|c
  · exact b.trans c
  exact min'_le _ _ (mem_image.mpr ⟨s,menu_iff.mpr ⟨c,r⟩,rfl⟩)

end
end EpsNets3D.Transversals.GridLift
