module

public import EpsNetsAnalysis.Transversals.Halfplane.Radon

@[expose] public section

namespace EpsNets3D.Transversals.Flat
noncomputable section
open scoped Classical
open Finset


open Module
variable {H I J : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  [FiniteDimensional ℝ H] {A B P : Finset H} {u v q x : H}

variable {D : Half H} {F : J → Half H}

def Broad (F : J → Half H) (P A : Finset H) :=
  A ⊆ P ∧ Stab F A ∧ ∀ B ⊆ P, Stab F B → B.card ≤ A.card → (cls P B).card ≤ (cls P A).card

omit [FiniteDimensional ℝ H] in
theorem broadest (h : Stab F A) (l : A ⊆ P) :
    ∃ B, Broad F P B ∧ B.card ≤ A.card := by
  let U := P.powerset.filter fun B => Stab F B ∧ B.card ≤ A.card
  obtain ⟨B,v,a⟩ := exists_max_image U (fun T => (cls P T).card)
    ⟨A,mem_filter.mpr ⟨mem_powerset.mpr l,h,le_rfl⟩⟩
  obtain ⟨t,b,w⟩ := mem_filter.mp v
  exact ⟨B,⟨mem_powerset.mp t,b,fun T x y g =>
    a _ (mem_filter.mpr ⟨mem_powerset.mpr x,y,g.trans w⟩)⟩,w⟩

omit [FiniteDimensional ℝ H] in
theorem Broad.frozen (b : Broad F P A) (e : q ∈ P) (g : u ∈ A)
    (r : u ∈ convexHull ℝ (↑(insert q (A.erase u)):Set H)) : q ∈ convexHull ℝ (A:Set H) := by
  let T := insert q (A.erase u)
  have t : T ⊆ P := insert_subset e ((erase_subset ..).trans b.1)
  have w : (A:Set H) ⊆ convexHull ℝ (T:Set H) := by
    intro v h
    by_cases l : v=u
    · rwa [l]
    exact subset_convexHull ℝ _ (mem_insert_of_mem (mem_erase.mpr ⟨l,h⟩))
  have a : Stab F T := by
    intro j
    obtain ⟨x,v,s⟩ := b.2.1 j
    exact lifted (w v) s
  have d : T.card ≤ A.card := (card_insert_le ..).trans (by rw [card_erase_add_one g])
  have h := eq_of_subset_of_card_le (cmon w) (b.2.2 T t a d)
  exact (mem_filter.mp (h.symm ▸ (cls_ext e (mem_insert_self q (A.erase u))) :
    q ∈ cls P A)).2

theorem Broad.no_triple (d : finrank ℝ H ≤ 2) (b : Broad F P A) (l : 4 ≤ A.card)
    (v : q ∈ P) (s : B ⊆ A) (c : B.card = 3)
    (t : ∀ i ∈ B, ∃ D, Private A i D ∧ q ∈ inside D) : False := by
  have h (i) (o : i ∈ B) : ∃ D, Private B i D ∧ q ∈ inside D := by
    obtain ⟨D,a,n⟩ := t i o
    exact ⟨D,⟨a.1,fun j e => a.2 j (s e)⟩,n⟩
  have r : q ∉ A := by
    intro y
    have w : B ⊆ {q} := by
      intro i u
      obtain ⟨_,w,e⟩ := t i u
      exact mem_singleton.mpr (w.2 _ y e).symm
    have := card_le_card w
    rw [card_singleton] at this
    omega
  by_cases n : q ∈ convexHull ℝ (B:Set H)
  · obtain ⟨y,e,g⟩ := not_subset.mp (show ¬ A ⊆ B from fun v =>
      (show B.card < A.card by omega).not_ge (card_le_card v))
    obtain ⟨i,o,p⟩ := fan (by omega) g n
    obtain ⟨D,w,z⟩ := t i o
    obtain ⟨j,m,a⟩ := lifted p z
    rcases mem_insert.mp m with rfl|m
    · exact g ((w.2 _ e a).symm ▸ o)
    exact (mem_erase.mp m).1 (w.2 _ (s (mem_erase.mp m).2) a)
  obtain ⟨i,u,y⟩ := replacement d c (fun j => r (s j)) h n
  have w : insert q (B.erase i) ⊆ insert q (A.erase i) :=
    insert_subset_insert _ (erase_subset_erase _ s)
  have z := convexHull_mono (𝕜:=ℝ) (show (↑(insert q (B.erase i)):Set H) ⊆
    ↑(insert q (A.erase i)) from w) y
  have o := b.frozen v (s u) z
  obtain ⟨D,h',_⟩ := t i u
  exact h'.omitted o (fun e => r (e.symm ▸ s u)) z

end
end EpsNets3D.Transversals.Flat
