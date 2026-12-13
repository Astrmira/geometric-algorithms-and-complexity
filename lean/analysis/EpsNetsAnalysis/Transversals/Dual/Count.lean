module

public import EpsNetsAnalysis.Transversals.Dual.Divide

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.DS
variable {V : Type} {M : V → ℝ → Prop} {K I J : Finset V}
  {U S : Finset ℝ} {x y z : ℝ} {i j : V} {L : ℕ}

variable [Nonempty V]

variable [Fintype V] {C : Charts V}

theorem charge_layer (g : Good C M L) (h : Pending M K I U) (a : Above C K I U)
    (w : Used M I U) (ih : Smaller C M L I.card) (t : ℤ) (b : Flat C t U)
    (m : ∀ i ∈ I, C.height i ≤ t) (r : ∃ i ∈ I, C.height i = t) :
    Charge M L K I U := by
  let J := I.filter fun i => C.height i = t
  have s : J ⊆ I := filter_subset _ _
  have q : J.Nonempty := by
    obtain ⟨j,p,e⟩ := r
    exact ⟨j,mem_filter.mpr ⟨p,e⟩⟩
  have all : ∀ i ∈ J, C.height i = t := fun _ p => (mem_filter.mp p).2
  have gap := g.across K J U (a.sub s (Subset.refl _)) t all b
  have l := add_layer s q h gap (g.cap J U (w.smaller s) t all b)
  have card : J.card + (I \ J).card = I.card := by
    rw [card_sdiff_of_subset s];have := card_le_card s;omega
  let U' := live M (I \ J) U
  have u : U' ⊆ U := filter_subset _ _
  have hv : U'.card ≤ debt M (K ∪ J) U' + fee L * (I \ J).card := by
    rcases eq_empty_or_nonempty (I \ J) with e|e
    · have f : U' = ∅ := by simp [U',e,live,labels]
      rw [f];simp
    have k : (I \ J).card < I.card := by have := card_pos.mpr q;omega
    apply Nat.le_of_succ_le
    apply ih _ k e _ _ (h.join s)
    · intro i p
      rcases mem_union.mp p with y|y
      · exact a.sub (show I \ J ⊆ I from sdiff_subset) u _ y
      have j := all i y
      rw [j]
      refine ⟨fun x p y q => b x (u p) y (u q),?_⟩
      intro j p
      obtain ⟨e1,e2⟩ := mem_sdiff.mp p
      exact (m j e1).lt_of_ne (fun z => e2 (mem_filter.mpr ⟨e1,z⟩))
    intro i p
    obtain ⟨x,o,f⟩ := w _ (mem_sdiff.mp p).1
    exact ⟨x,live_mem.mpr ⟨o,_,mem_labels.mpr ⟨p,f⟩⟩,f⟩
  unfold Charge
  dsimp [U'] at hv
  linarith only [l,hv,congrArg (fee L * ·) card]

theorem Good.charge (g : Good C M L) (e : I.Nonempty)
    (h : Pending M K I U) (a : Above C K I U) (w : Used M I U) : Charge M L K I U := by
  have all (n : ℕ) : Smaller C M L n := by
    induction n with
    | zero => exact fun _ q => False.elim (Nat.not_lt_zero _ q)
    | succ n ih =>
      intro J r j A S s c v
      have y : Smaller C M L J.card := by
        intro B z
        exact ih _ (lt_of_lt_of_le z (Nat.le_of_lt_succ r))
      obtain ⟨i,p,m⟩ := exists_max_image J C.height j
      by_cases f : Flat C (C.height i) S
      · exact charge_layer g s c v y _ f m ⟨i,p,rfl⟩
      obtain ⟨z,k,d,t⟩ := direction g s c _ f m
      exact divide s c y z k d t
  exact all (I.card+1) I (by omega) e K U h a w

omit [Nonempty V] in
theorem Good.pairs (g : Good C M L) (I : Finset V) (u : ∀ x ∈ U, (labels M I x).card = 2)
    (e : Set.InjOn (labels M I) ↑U) :
    U.card ≤ fee L*I.card := by
  rcases eq_empty_or_nonempty U with d|d
  · simp [d]
  have r (x) (p : x ∈ U) : (labels M I x).Nonempty := card_pos.mp (by rw [u x p];decide)
  have p : Pending M ∅ I U :=
    ⟨by simp,by simpa using u,by simpa using e,r⟩
  have ne := p.cut_ne (Subset.refl U) d
  obtain ⟨i,_⟩ := id ne
  let _ : Nonempty V := ⟨i⟩
  have b := g.charge ne (p.cut (Subset.refl U)) (by simp [Above]) (Used.restrict _ _ _)
  have w : debt M ∅ U = 0 := by
    have s : live M ∅ U = ∅ := by simp [live,labels]
    rw [debt,s]
    obtain ⟨T,m,h⟩ := optimal (pick M (∅ : Finset V)) ∅
    rw [←h,subset_empty.mp m.1,card_empty]
  unfold Charge at b
  rw [w,zero_add] at b
  exact (Nat.le_of_succ_le b).trans (Nat.mul_le_mul_left _ (card_le_card (filter_subset _ _)))

end
end EpsNets3D.Transversals.Dual
