module

public import EpsNetsAnalysis.Transversals.Dual.Screen
public import EpsNetsAnalysis.Transversals.Dual.Planar
public import EpsNetsAnalysis.Transversals.Thin.Net

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.Upper
variable {V X : Type} {I : Finset V} {E : V → Ell} {p : X → Pt}
  {j : V → ℤ} {d : Paint} {L : ℕ}

variable [Fintype V] [Fintype X]

omit [Fintype X] in
theorem extend (h : Function.Injective (fun x => (p x).1))
    (n : ∀ i x, radialSq (E i) (p x) ≠ 1) :
    ∃ f : ℝ → Pt, (∀ x, (f x).1 = x) ∧ (∀ x, f (p x).1 = p x) ∧
      ∀ i x, radialSq (E i) (f x) ≠ 1 := by
  let R := insert (0:ℝ) (univ.image fun i => (E i).cy+(E i).b)
  let y := R.max' (insert_nonempty ..)
  have t (x : ℝ) : ∃ q : Pt, q.1=x ∧ (∀ a, (p a).1=x → q=p a) ∧
      ∀ i, radialSq (E i) q ≠ 1 := by
    by_cases v : ∃ a, (p a).1=x
    · obtain ⟨a,rfl⟩ := v
      exact ⟨p a,rfl,fun b w => congrArg p (h w.symm),fun i => n i a⟩
    refine ⟨(x,y+1),rfl,fun a w => (v ⟨a,w⟩).elim,?_⟩
    intro i
    have r : (E i).cy+(E i).b ≤ y := le_max' R _
      (mem_insert_of_mem (mem_image_of_mem (fun i => (E i).cy+(E i).b) (mem_univ i)))
    have l : 1 < (y+1-(E i).cy)/(E i).b := (one_lt_div (E i).b_pos).mpr (by linarith)
    simp only [radialSq]
    nlinarith [sq_nonneg ((x-(E i).cx)/(E i).a)]
  choose f a b c using t
  exact ⟨f,a,fun x => b _ x rfl,fun i x => c x i⟩

theorem selected_simple (d : Paint) (u : ∀ i, Scale (E i) (j i))
    (h : Function.Injective (fun x => (p x).1)) (n : ∀ i x, radialSq (E i) (p x) ≠ 1)
    (q : 4*Fintype.card V+1 ≤ ack L 3) :
    Thin.Simple (selected d E j p) (fee (104*(L+1))) := by
  refine ⟨selected_growth _ _ _ _,?_⟩
  intro I
  obtain ⟨f,a,b,c⟩ := extend h n
  let M := selected d E j p
  let T := Thin.exactRows M I 2
  let A := labels (trace d E j f) I
  have w (t : T) : ∃ x : ℝ, A x = t.val := by
    obtain ⟨x,e⟩ := Thin.in_views.mp (mem_filter.mp t.property).1
    refine ⟨(p x).1,?_⟩
    rw [←e]
    unfold A labels
    simp only [trace,b]
    rfl
  choose x r using w
  have e : Function.Injective x := fun i k h =>
    Subtype.ext ((r i).symm.trans ((congrArg A h).trans (r k)))
  have z : Set.InjOn A ↑(univ.image x) := by
    intro y v z l g
    obtain ⟨t,_,rfl⟩ := mem_image.mp v
    obtain ⟨s,_,rfl⟩ := mem_image.mp l
    exact congrArg x (Subtype.ext ((r t).symm.trans (g.trans (r s))))
  have k : ∀ y ∈ univ.image x, (A y).card = 2 := by
    intro y v
    obtain ⟨t,_,rfl⟩ := mem_image.mp v
    rw [r]
    exact (mem_filter.mp t.property).2
  have bound := panel_pairs u a c q k z
  rw [card_image_of_injective _ e,card_univ,Fintype.card_coe] at bound
  exact bound

end
end EpsNets3D.Transversals.Dual
