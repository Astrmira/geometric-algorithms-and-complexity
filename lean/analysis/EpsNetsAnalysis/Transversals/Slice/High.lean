module

public import EpsNetsAnalysis.Transversals.Slice.Kind

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Polynomial Real Precision
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b d m n : ℕ} {x y z u v w a r l t : ℝ} {P Q : ℝ[X]}


variable {A : Curve} {f g : I → ℝ} {S : Finset I}

omit [DecidableEq I] in
theorem Segment.high (p : Segment A f g S l u) (h : 1 ≤ b)
    (wide : thin b ≤ √(A.rad u)) (bound : ∀ i ∈ S, |f i| ≤ 2*base b)
    (la : l ≤ a) (au : a ≤ u)
    (top : ∀ y ∈ Set.Icc a u, A.rad u ≤ 512*A.rad y)
    (many : S.card ≤ 2*(S.filter fun i => a ≤ g i).card) :
    Piece b f g S 258 := by
  let W := √(A.rad u)
  have e : step b 0 ≤ min (W/32) (4*base b) := by
    have m := (thin_large h).trans (div_le_div_of_nonneg_right wide (by norm_num : (0:ℝ) ≤ 32))
    have y : thin b ≤ 1 :=
      div_le_one_of_le₀ (one_le_pow₀ (by linarith [base_two h])) (by have := base_pos b;positivity)
    exact le_min m (by linarith [thin_large h,base_two h])
  obtain ⟨n,v,c,r⟩ := choose_step h e (min_le_right ..)
  let d := step b n
  let U := S.filter fun i => a ≤ g i
  obtain ⟨i,y,o⟩ := p.right
  have u0 : U.Nonempty := ⟨i,mem_filter.mpr ⟨y,by rwa [o]⟩⟩
  have z : ∃ x,∀ i ∈ U, |f i-x| ≤ 64*d := by
    rcases min_lt_iff.mp r with s|s
    · refine ⟨A.a,fun i m => (p.narrow (mem_filter.mp m).1).le.trans ?_⟩
      change W ≤ 64*step b n
      linarith
    refine ⟨0,fun i m => ?_⟩
    rw [sub_zero]
    apply (bound _ (mem_filter.mp m).1).trans
    unfold d;linarith [step_pos b n]
  obtain ⟨z,vz⟩ := z
  obtain ⟨k,w⟩ := column (step_pos b n) u0 vz
  obtain ⟨e,q⟩ := facing (step_pos b n) A.a k
  let T := U.filter fun i => cell d (f i)=k
  have take : T ⊆ S := (filter_subset _ _).trans (filter_subset _ _)
  have size : S.card ≤ 258*T.card :=
    many.trans ((Nat.mul_le_mul_left 2 w).trans_eq (by unfold T d;rw [←mul_assoc];rfl))
  refine ⟨T,.high n k e,take,size,⟨v,?_,A.swapX e,a,u,?_,?_⟩⟩
  · exact fun i m => mem_filter.mpr ⟨mem_univ _,(mem_filter.mp m).2⟩
  · exact fun z j => (p.positive (show z ∈ Set.Icc l u from ⟨la.trans j.1,j.2⟩)).le
  intro i m
  have b0 : cell d (f i)=k := (mem_filter.mp m).2
  have aux (z : g i ∈ Set.Icc a u) :
      A.hit (f i) (g i) ↔ flip e (f i) < (A.swapX e).edge (g i) := by
    have y : g i ∈ Set.Icc l u := ⟨la.trans z.1,z.2⟩
    have s := p.wide y (top _ z) (show 32*d ≤ √(A.rad u) by
      have t := c.trans (min_le_left ..)
      change d ≤ √(A.rad u) / 32 at t
      linarith)
    rw [←Curve.hit_swapX A e]
    refine Curve.edge_iff (A:=A.swapX e) ?_ (p.positive y).le
    change flip e A.a-√(A.rad (g i)) < flip e (f i)
    have e' := q (f i) b0
    unfold d at s; linarith
  change i ∈ T ↔ g i ∈ Set.Icc a u ∧ flip e (f i) < (A.swapX e).edge (g i)
  simp only [T,U,mem_filter,b0,and_true,p.inside]
  constructor
  · rintro ⟨⟨t,j⟩,r⟩
    exact ⟨⟨r,j.2⟩,(aux ⟨r,j.2⟩).mp t⟩
  rintro ⟨r,t⟩
  exact ⟨⟨(aux r).mpr t,la.trans r.1,r.2⟩,r.1⟩


end
end EpsNets3D.Transversals.Slice
