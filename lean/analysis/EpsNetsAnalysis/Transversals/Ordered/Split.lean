module

public import EpsNetsAnalysis.Transversals.Grid.Cost

@[expose] public section

namespace EpsNets3D.Transversals.Ordered
noncomputable section
open scoped Classical
open Finset

variable {I J κ : Type} [LinearOrder κ] [DecidableEq I]
  {s p l n : ℕ} {f : I → κ} {U V W L R S T : Finset I} {A : Finset J} {F : J → Finset I}


theorem first_k (f : I → κ) (V : Finset I) :
    ∀ k, k ≤ V.card → ∃ X Y : Finset I, X ∪ Y = V ∧ Disjoint X Y ∧ X.card = k ∧
      ∀ x ∈ X,∀ y ∈ Y, f x ≤ f y := by
  intro k
  induction k generalizing V with
  | zero => exact fun _ => ⟨∅,V,by simp,by simp,by simp,by simp⟩
  | succ k ih =>
    intro b
    obtain ⟨x,u,g⟩ := exists_min_image V f (card_pos.mp (by omega))
    have t := card_erase_of_mem u
    obtain ⟨X,Y,e,h,c,r⟩ := ih (V.erase x) (by omega)
    have i : X ⊆ V.erase x := subset_union_left.trans e.subset
    have j : Y ⊆ V.erase x := subset_union_right.trans e.subset
    have q : x ∉ X := fun m => notMem_erase _ _ (i m)
    refine ⟨insert x X,Y,by rw [insert_union,e,insert_erase u],
      disjoint_insert_left.mpr ⟨fun m => notMem_erase _ _ (j m),h⟩,
      by rw [card_insert_of_notMem q,c],?_⟩
    intro w t y l
    rcases mem_insert.mp t with rfl | m
    · exact g y (mem_of_mem_erase (j l))
    exact r w m y l

theorem bisect (f : I → κ) (V : Finset I) (a : V.card ≤ 2*n) :
    ∃ X Y : Finset I,X ∪ Y = V ∧ Disjoint X Y ∧ X.card ≤ n ∧ Y.card ≤ n ∧
      ∀ x ∈ X,∀ y ∈ Y, f x ≤ f y := by
  obtain ⟨X,Y,u,d,e,v⟩ := first_k f V (min n V.card) (min_le_right ..)
  have t := card_union_of_disjoint d
  rw [u] at t
  exact ⟨X,Y,u,d,by omega,by omega,v⟩

def price (s p : ℕ) := 4*(2*(p+1))^s

theorem price_pos (s p : ℕ) : 4 ≤ price s p := by
  exact Nat.le_mul_of_pos_right _ (by positivity)

theorem price_recur (s p : ℕ) :
    2*price s (p+1) + price (s+1) p ≤ price (s+1) (p+1) := by
  have h : (2*(p+1))^s ≤ (2*(p+1+1))^s := Nat.pow_le_pow_left (by omega) _
  unfold price
  rw [pow_succ,pow_succ]
  linarith only [Nat.mul_le_mul_right (2*(p+1)) h]

end
end EpsNets3D.Transversals.Ordered
