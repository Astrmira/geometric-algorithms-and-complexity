module

public import EpsNetsAnalysis.Transversals.Remaining.SharedCheck

@[expose] public section
namespace EpsNets3D.Transversals.CheckRows
open Finset
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {F : Table I} (σ : Rotation (tag F))
  {A B : Finset (Node (Clauses I))}
variable {q : ℕ} {X Y : Finset I}

omit [Fintype I] in
theorem restore_size (W X : Finset I) :
    W.card ≤ (W \ X).card + X.card :=
  (card_le_card (show W ⊆ W \ X ∪ X by
    intro x h
    by_cases u : x ∈ X
    · exact mem_union_right _ u
    · exact mem_union_left _ (mem_sdiff.mpr ⟨h,u⟩))).trans (card_union_le ..)

theorem large_side (n : Fintype.card I = 200*q)
    (m : MaxInd (graph σ) (A ∪ B)) (bal : A.card ≤ B.card+1)
    (d : Disjoint A B) : 259200*q ≤ 4*B.card+2 := by
  have h := maximal_size _ m
  rw [m_count,n,card_union_of_disjoint d] at h
  omega

theorem strike (n : Fintype.card I = 200*q)
    (g : Cross F (4*q)) (v : Cross (reverse F) (4*q))
    (m : MaxInd (graph σ) (A ∪ B)) (bal : A.card ≤ B.card+1)
    (d : Disjoint A B) (l : X.card < 3*q) (r : Y.card < 3*q)
    (a : 24*(4*q) ≤ (onLeft σ A \ X).card) :
    ¬ NoCross σ A B X Y := by
  intro h
  have b := minority_right σ v h a
  have big := union_right σ m Y
  have e := minority_left σ g h (by omega)
  have z := edge_minor σ m h
  have xl := restore_size (onLeft σ B) X
  have yr := restore_size (onRight σ B) Y
  have size := large_side σ n m bal d
  have lim := marked_limit σ (subset_free _ m.1 (subset_union_right (s₁:=A)))
  rw [m_count,n] at lim
  omega

theorem fresh (n : Fintype.card I = 200*q)
    (g : Cross F (4*q)) (v : Cross (reverse F) (4*q))
    (m : MaxInd (graph σ) (A ∪ B)) (d : Disjoint A B)
    (ab : A.card ≤ B.card+1) (ba : B.card ≤ A.card+1)
    (l : X.card < 3*q) (r : Y.card < 3*q) :
    ∃ e : Edge I, e.2 ∉ X ∧ F e.1 e.2 ∉ Y ∧ notices σ A e ∧ notices σ B e := by
  by_contra! h
  change NoCross σ A B X Y at h
  have u := union_left σ m X
  by_cases a : 24*(4*q) ≤ (onLeft σ A \ X).card
  · exact strike σ n g v m ab d l r a h
  · exact strike σ n g v (by rwa [union_comm] : MaxInd (graph σ) (B ∪ A))
      ba d.symm l r (by omega) (turn σ h)

end
end EpsNets3D.Transversals.CheckRows
