module

public import EpsNetsAnalysis.Transversals.Remaining.RecordMany

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

open Prob Nav Terminal

variable {I J : Type} [Fintype I] {p : Law I} {R : I → J → Prop}

def Spatial (R : I → J → Prop) : Prop :=
  ∃ (v : I → Space 3) (a : J → Space 3 →ₗ[ℝ] ℝ) (b : J → ℝ),
    ∀ i j, R i j ↔ b j < a j (v i)

omit [Fintype I] in
theorem Spatial.residual (s : Spatial R) (S : Finset I) :
    Spatial (subtable R S) := by
  obtain ⟨v,a,b,t⟩ := s
  exact ⟨v,fun j => a j.1,fun j => b j.1,fun i j => t i j.1⟩

omit [Fintype I] in
theorem spatial_eucl {x : I → Space 3} (s : Valid x) : Spatial (Eucl x) := by
  refine ⟨pole ∘ x,fun j => (innerSL ℝ (x j)).toLinearMap,fun _ => 1/2,fun i j => ?_⟩
  rw [Eucl,edge_pole (s i),real_inner_comm]
  change 1 < 2*inner ℝ (x j) (pole (x i)) ↔ (1:ℝ)/2 < inner ℝ (x j) (pole (x i))
  constructor <;> intro <;> linarith

theorem Spatial.four [Fintype J] (s : Spatial R) {q : ℝ} (h : Rich R p q) (x : 3/4 < q) :
    opt R ≤ 4 := by
  by_cases e : Nonempty J
  · obtain ⟨v,a,b,t⟩ := s
    let P := univ.image v
    let C (j : J) := convexHull ℝ (P : Set (Space 3)) ∩ {u | b j < a j u}
    have cv : ∀ j ∈ univ, Convex ℝ (C j) := fun j _ =>
      (convex_convexHull ..).inter (convex_halfSpace_gt (a j).isLinear _)
    have w : (⋂ j ∈ univ,C j).Nonempty := by
      apply Convex.helly_theorem' cv
      intro S _ n
      obtain ⟨i,r⟩ := h.four x S (by simpa [Space] using n)
      exact ⟨v i,Set.mem_iInter₂.mpr fun j z =>
        ⟨subset_convexHull ℝ _ (show v i ∈ P from mem_image_of_mem _ (mem_univ _)),
          (t _ _).mp (r j z)⟩⟩
    obtain ⟨u,y⟩ := w
    have k j := Set.mem_iInter₂.mp y j (mem_univ j)
    obtain ⟨j0⟩ := e
    obtain ⟨A,r,d,_,w⟩ := Energy.simplex (k j0).1
    choose g l using fun z : A => show ∃ i, v i = z.val from by simpa [P] using r z.property
    have c : Cover R (univ.image g) := by
      intro j
      by_contra! m
      have b0 : (A:Set (Space 3)) ⊆ {z | a j z ≤ b j} := by
        intro z t0
        let i : A := ⟨z,t0⟩
        show a j z ≤ b j
        rw [← show v (g i) = z from l i]
        exact le_of_not_gt (mt (t _ _).mpr (m _ (mem_image_of_mem _ (mem_univ i))))
      have low := convexHull_min b0 (convex_halfSpace_le (a j).isLinear _) w
      exact (show a j u ≤ b j from low).not_gt (k j).2
    exact c.opt_le.trans (card_image_le.trans (by
      rw [card_univ,Fintype.card_coe];simpa [Space] using d))
  · have c : Cover R ∅ := fun j => False.elim (e ⟨j⟩)
    exact c.opt_le.trans (by simp)

end
end EpsNets3D.Transversals.Records
