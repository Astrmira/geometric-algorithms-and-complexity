module

public import EpsNetsAnalysis.Transversals.Copies.Winners

@[expose] public section

namespace EpsNets3D.Transversals.Copies
noncomputable section
open scoped Classical
open Finset

open Module Polyhedral LiftFive
variable {I J : Type} [Fintype I] {s u : Finset I} {i j : I} {x y : V} {k : ℕ} {δ : ℝ}

variable {A : Rail I} {n r : ℕ} {l m : Fin n}

variable {G : Grid A n}
variable {S : Finset (Fin n × I)}


theorem Winners.analyze (h : Winners G x S) (p : S.Nonempty) :
    ∃ l,(band S l).Nonempty ∧ (S=slice l (band S l) ∨
      ∃ m,l ≠ m ∧ (band S m).Nonempty ∧ S.card ≤ (band S l).card+(band S m).card) := by
  obtain ⟨⟨l,i⟩,e⟩ := p
  refine ⟨l,⟨i,in_band.mpr e⟩,?_⟩
  by_cases b : ∃ m,l ≠ m ∧ (band S m).Nonempty
  · obtain ⟨m,d,j,f⟩ := b
    have w : S ⊆ slice l (band S l) ∪ slice m (band S m) := by
      rintro ⟨r,t⟩ v
      rcases h.two e (in_band.mp f) d v with rfl|rfl <;> simp [v]
    exact .inr ⟨m,d,⟨j,f⟩,(card_le_card w).trans (by
      simpa using card_union_le (slice l (band S l)) (slice m (band S m)))⟩
  left
  ext ⟨m,j⟩
  rw [slice_mem,in_band]
  by_cases z : l=m
  · simp [z]
  exact iff_of_false (fun f => b ⟨m,z,j,in_band.mpr f⟩) (fun f => z f.1.symm)

omit [Fintype I] in
theorem thin_six (p : s.Nonempty) (q : u.Nonempty) (z : 6 ≤ s.card+u.card) :
    ∃ s' ⊆ s,∃ u' ⊆ u,s'.Nonempty ∧ u'.Nonempty ∧ s'.card+u'.card=6 := by
  have a := card_pos.mpr p
  have b := card_pos.mpr q
  obtain ⟨v,f,g⟩ := exists_subset_card_eq (min_le_left s.card 5)
  obtain ⟨w,m,n⟩ := exists_subset_card_eq (show 6-v.card ≤ u.card by omega)
  exact ⟨v,f,w,m,card_pos.mp (by omega),card_pos.mp (by omega),by omega⟩

theorem proj_winners (p : Touch G.proj S x) (d : S.card < n) : Winners G x S := by
  refine ⟨d,?_,?_⟩
  · intro l i e m
    have z : G.Q l i x=0 := p.zero e
    rw [z]
    exact p.nonneg (m,i)
  intro a b l i e m
  apply (p.hit _).mp
  exact (flat_all (G:=G) a b m l i).trans (p.zero e)

theorem projected (p : Touch G.proj S x) (d : S.card < n)
    (a : 6 ≤ S.card) (b : x ≠ 0) : S.card=A.k := by
  have g := proj_winners p d
  obtain ⟨l,f,h|⟨m,e,t,q⟩⟩ := g.analyze (card_pos.mp (by omega))
  · have u := congrArg Finset.card h
    rw [slice_size] at u
    let y := within A (centers G.D l) (G.η l) x
    have w : Touch A.P (band S l) y := by
      constructor
      · intro i
        rw [show y=within A (centers G.D l) (G.η l) x from rfl,within_eval]
        exact p.nonneg (l,i)
      intro i
      rw [in_band,← p.hit,show y=within A (centers G.D l) (G.η l) x from rfl,within_eval]
      rfl
    have v : y ≠ 0 := by
      intro z
      have r := back A (centers G.D l) (G.η l) x
      change restore A _ _ y=x at r
      exact b (by simpa [z,restore] using r.symm)
    exact u.trans (A.classify _ _ w (by omega) v)
  obtain ⟨s,h,u,r,v,w,z⟩ := thin_six f t (by omega)
  obtain ⟨i,j⟩ := f
  obtain ⟨k,o⟩ := t
  have m' := g.nz (in_band.mp j) (in_band.mp o) e
  exact (G.clean l m e s u v w z x m' (fun _ a => p.zero (in_band.mp (h a)))
    (fun _ a => p.zero (in_band.mp (r a)))).elim

end
end EpsNets3D.Transversals.Copies
