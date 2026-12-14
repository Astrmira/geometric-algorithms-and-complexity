module

public import EpsNetsAnalysis.Transversals.LiftFive.Frame

@[expose] public section

namespace EpsNets3D.Transversals.LiftFive
noncomputable section
open scoped Classical
open Finset

open WordPlane Matrix
variable {I J : Type} {K : Subfield ℝ} {X Y : I → ℝ} {t δ : ℝ} {k : ℕ}

variable [Fintype I] {s u : Finset I} {P : I → V} {p q r : I} {v : V}


omit [Fintype I] in
theorem apart_of_turn (n : turn X Y p q r ≠ 0) : Apart p q r := by
  unfold turn at n
  refine ⟨fun e => n ?_,fun e => n ?_,fun e => n ?_⟩ <;> simp [e]

theorem Frame.outside (c : Frame X Y P k δ) (m : p ≠ q) :
    ∃ r,turn X Y p q r ≠ 0 := by
  by_contra! e
  have b : row X Y p q = univ := eq_univ_of_forall fun i => in_row.mpr (e i)
  have l := c.large
  have h := c.many
  have g : 2 < (univ : Finset I).card := by rw [card_univ];omega
  have t : ¬ (univ : Finset I) ⊆ {p,q} :=
    fun d => g.not_ge (by simpa [card_pair m] using card_le_card d)
  obtain ⟨i,_,f⟩ := not_subset.mp t
  simp at f
  have v := c.exact_size p q i ⟨m,Ne.symm f.1,Ne.symm f.2⟩ (e i)
  rw [b,card_univ] at v
  omega

theorem Frame.extend (c : Frame X Y P k δ) (a : s.card ≤ 5) :
    ∃ f : Fin 6 → I,Function.Injective f ∧ turn X Y (f 0) (f 1) (f 2) ≠ 0 ∧
      ∀ i ∈ s,∃ j,f j=i := by
  have n := c.many
  have m := c.large
  obtain ⟨u,b,_,z⟩ := exists_subsuperset_card_eq (subset_univ s) a (by rw [card_univ];omega)
  obtain ⟨p,q,g,h,d⟩ := one_lt_card_iff.mp (show 1 < u.card by omega)
  obtain ⟨r,w⟩ := c.outside d
  obtain ⟨v,l,_,t⟩ := exists_subsuperset_card_eq (subset_univ (insert r u))
    (show (insert r u).card ≤ 6 by have := card_insert_le r u;omega) (by rw [card_univ];omega)
  obtain ⟨j,x,y,f,i,o⟩ := indices (apart_of_turn w) (l (mem_insert_of_mem g))
    (l (mem_insert_of_mem h)) (l (mem_insert_self _ _)) t.ge
  exact ⟨j,x,by rwa [f,i,o],fun a ha => exhaust x y t a (l (mem_insert_of_mem (b ha)))⟩

theorem Frame.five (c : Frame X Y P k δ) (a : s.card ≤ 5) (y : I → ℝ) :
    ∃ v : V,∀ i ∈ s,P i ⬝ᵥ v=y i := by
  obtain ⟨f,d,n,b⟩ := c.extend a
  have g := mulVec_surjective_iff_isUnit.mpr
    ((isUnit_iff_isUnit_det _).mpr (isUnit_iff_ne_zero.mpr (c.det f d n)))
  obtain ⟨v,e⟩ := g (y ∘ f)
  refine ⟨v,fun i m => ?_⟩
  obtain ⟨j,rfl⟩ := b i m
  exact congrFun e j

theorem Frame.zeros (c : Frame X Y P k δ) (a : 6 ≤ s.card)
    (b : v ≠ 0) (z : ∀ i ∈ s,P i ⬝ᵥ v=0) :
    ∃ u : Finset I,s ⊆ u ∧ u.card=k ∧ CommonLine X Y u := by
  obtain ⟨p,q,r,x,y,h,e,f,g⟩ := two_lt_card_iff.mp (show 2 < s.card by omega)
  have l (i) (m : i ∈ s) : turn X Y p q i=0 := by
    by_contra n
    obtain ⟨j,d,t,r₁,r₂,r₃⟩ := indices (apart_of_turn n) x y m a
    have w := c.det j d (by rwa [r₁,r₂,r₃])
    apply b
    apply invertible.mp w
    rw [mulVec_zero]
    exact funext fun i => z _ (t i)
  exact ⟨row X Y p q,fun _ m => in_row.mpr (l _ m),
    c.exact_size p q r ⟨e,f,g⟩ (l r h),row_line c.inj e⟩

end
end EpsNets3D.Transversals.LiftFive
