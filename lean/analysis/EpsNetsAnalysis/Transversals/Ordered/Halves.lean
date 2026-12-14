module

public import EpsNetsAnalysis.Transversals.Ordered.Window

@[expose] public section

namespace EpsNets3D.Transversals.Ordered
noncomputable section
open scoped Classical
open Finset

variable {I J κ : Type} [LinearOrder κ] [DecidableEq I]
  {s p l n : ℕ} {f : I → κ} {U V W L R S T : Finset I} {A : Finset J} {F : J → Finset I}


variable {X Y : Finset I}

theorem Window.first (g : Window f U L V R) (h : X ∪ Y=V) (c : Before f X Y) :
    Window f U L X (Y ∪ R) := by
  subst V
  refine ⟨by simpa only [union_assoc] using g.cover,?_,?_⟩
  · exact fun i l j t => g.low i l j (mem_union_left _ t)
  intro i l j t
  exact (mem_union.mp t).elim (c i l j) (g.high i (mem_union_left _ l) j)

theorem Window.last (g : Window f U L V R) (h : X ∪ Y=V) (c : Before f X Y) :
    Window f U (L ∪ X) Y R := by
  subst V
  refine ⟨by simpa only [union_assoc] using g.cover,?_,?_⟩
  · intro i l j t
    exact (mem_union.mp l).elim (fun w => g.low i w j (mem_union_right _ t)) (fun w => c i w j t)
  exact fun i l j t => g.high i (mem_union_right _ l) j t

theorem Window.assign (g : Window f U L V R) (h : X ∪ Y=V)
    (u : 4^(s+1)*l ≤ (S ∩ U).card) :
    l ≤ (S ∩ L).card ∨ l ≤ (S ∩ R).card ∨
      4^(s+1)*l ≤ 4*(S ∩ X).card ∨ 4^(s+1)*l ≤ 4*(S ∩ Y).card := by
  rw [←g.cover,←h,inter_union_distrib_left,inter_union_distrib_left,
    inter_union_distrib_left] at u
  have v := u.trans ((card_union_le ..).trans
    (Nat.add_le_add (card_union_le ..) le_rfl))
  have p : 4*l ≤ 4^(s+1)*l :=
    Nat.mul_le_mul_right _ (by simpa using Nat.pow_le_pow_right (by decide : 0 < 4) (show 1 ≤ s+1 by omega))
  have := card_union_le (S ∩ X) (S ∩ Y)
  omega

theorem Shows.single (g : Shows F A V s l) (a : A.card ≤ 1) (p : ℕ) :
    A.card*l ≤ price s p*V.card := by
  rcases A.eq_empty_or_nonempty with h|⟨i,v⟩
  · simp [h]
  calc
    _ ≤ 4^s*l := Nat.mul_le_mul_right _ (a.trans (Nat.one_le_pow _ _ (by decide)))
    _ ≤ 4*(F i ∩ V).card := g _ v
    _ ≤ _ := Nat.mul_le_mul (price_pos ..) (card_le_card inter_subset_right)

theorem Group.zero (g : Group f F A U 0 l) (h : 0 < l) : A.card ≤ 1 := by
  apply card_le_one.mpr
  intro i u j v
  by_contra! e
  obtain ⟨x,_⟩ := card_pos.mp ((by simpa using h : 0 < 4^0*l).trans_le (g.large i u))
  exact g.short i u j v e ⟨fun _ => x,fun _ _ _ _ => le_rfl,by simp⟩

theorem Group.last_layer (g : Group f F A U (s+1) l)
    (b : Shows F A V (s+1) l) (u : V.card ≤ l) : A.card ≤ 1 := by
  have sub (i) (v : i ∈ A) : V ⊆ F i := by
    have a : l ≤ 4^s*l := Nat.le_mul_of_pos_left _ (by positivity)
    have r := u.trans (a.trans (b.pos i v))
    exact (eq_of_subset_of_card_le inter_subset_right r).symm.subset.trans inter_subset_left
  apply card_le_one.mpr
  intro i a j c
  by_contra! e
  exact (not_lt.mpr (show l ≤ (F i ∩ F j).card from
    (Nat.le_mul_of_pos_left _ (show 0 < 4^s by positivity)).trans
    ((b.pos i a).trans (card_le_card (inter_subset_inter (Subset.refl _) (sub j c))))))
    (g.apart i a j c e)

variable [DecidableEq J]

theorem four_cover {B C D E : Finset J}
    (a : ∀ i ∈ A,i ∈ B ∨ i ∈ C ∨ i ∈ D ∨ i ∈ E) :
    A.card ≤ B.card+(C.card+(D.card+E.card)) := by
  have h : A ⊆ B ∪ (C ∪ (D ∪ E)) := fun i u => by simpa only [mem_union] using a i u
  exact (card_le_card h).trans ((card_union_le ..).trans (Nat.add_le_add le_rfl
    ((card_union_le ..).trans (Nat.add_le_add le_rfl (card_union_le ..)))))

end
end EpsNets3D.Transversals.Ordered
