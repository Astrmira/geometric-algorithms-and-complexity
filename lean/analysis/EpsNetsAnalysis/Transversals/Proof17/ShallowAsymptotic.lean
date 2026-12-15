module

public import EpsNetsAnalysis.Transversals.Proof17.PeelCost

@[expose] public section
namespace EpsNets3D.Transversals.Records.Peel
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Module
variable {A E : Type} [DecidableEq A] [NormedAddCommGroup E] [NormedSpace ℝ E]
  [FiniteDimensional ℝ E] {S T U Q : Finset A} {p i j : A} {d k m : ℕ}
  {w : A → E} {f : E →ₗ[ℝ] ℝ} {x : E}

omit [DecidableEq A] [FiniteDimensional ℝ E] in
theorem singleton_count (g : Chart 0 w S) (u : 0 < k) (y : 0 < S.card) :
    1 ≤ (counts 0 k w S).card := by
  obtain ⟨p,l⟩ := card_pos.mp y
  refine card_pos.mpr ⟨∅,counted.mpr ⟨empty_subset _,card_empty,-g.base,?_,by simp,?_⟩⟩
  · intro t
    have e := DFunLike.congr_fun t (w p)
    simp [g.unit p l] at e
  have f : above w S (-g.base) = ∅ := by
    refine eq_empty_of_forall_notMem fun i m => ?_
    obtain ⟨r,t⟩ := mem_filter.mp m
    norm_num [g.unit i r] at t
  rwa [f,card_empty]

theorem line_count (g : Chart 1 w S) (m : 3*k < S.card) :
    2*(k:ℝ)-2 ≤ (counts 1 k w S).card := by
  induction k generalizing S with
  | zero => simpa using (show (-2:ℝ) ≤ (counts 1 0 w S).card from
        le_trans (by norm_num) (Nat.cast_nonneg _))
  | succ k ih =>
    by_cases x : k = 0
    · subst k;norm_num
    obtain ⟨T,h⟩ := shield g le_rfl m (by omega)
    have v := card_sdiff_add_card_eq_card h.sub
    rw [h.count] at v
    have z := ih (g.sub (sdiff_subset : S \ T ⊆ S)) (by omega)
    have a := peel h (B:=1) (fun p t => by
      obtain ⟨y,⟨o⟩,r⟩ := side_faces (d:=0) g h t
      exact_mod_cast (singleton_count o (k:=k+1-1) (by omega) (by omega)).trans r)
    rw [Nat.add_sub_cancel] at a
    push_cast at *
    linarith only [z,a]

theorem plane_count (g : Chart 2 w S) (m : 4*k < S.card) :
    3/2*(k:ℝ)*(k-4) ≤ (counts 2 k w S).card := by
  induction k using Nat.strong_induction_on generalizing S with
  | ind k ih =>
    by_cases t : k ≤ 4
    · exact (mul_nonpos_of_nonneg_of_nonpos (by positivity)
        (sub_nonpos.mpr (by exact_mod_cast t))).trans (Nat.cast_nonneg _)
    obtain ⟨T,h⟩ := shield g (by decide) m (by omega)
    have v := card_sdiff_add_card_eq_card h.sub
    rw [h.count] at v
    have z := ih (k-2) (by omega) (g.sub (sdiff_subset : S \ T ⊆ S)) (by omega)
    have a := peel h (B:=2*((k-2:ℕ):ℝ)-2) (fun p t => by
      obtain ⟨y,⟨o⟩,r⟩ := side_faces (d:=1) g h t
      exact (line_count o (by omega)).trans (Nat.cast_le.mpr r))
    rw [Nat.cast_sub (by omega : 2 ≤ k)] at a z
    push_cast at a z
    linarith only [a,z]

/-- 只计恰好经过一个选定锚点的面。省去多点投影仍可保留三次项。 -/
theorem space_count (g : Chart 3 w S) (m : 5*k < S.card) :
    2/3*(k:ℝ)^3 - 10*(k:ℝ)^2 ≤ (counts 3 k w S).card := by
  induction k using Nat.strong_induction_on generalizing S with
  | ind k ih =>
    by_cases t : k ≤ 3
    · have v : (k:ℝ) ≤ 3 := by exact_mod_cast t
      refine le_trans ?_ (Nat.cast_nonneg _)
      linarith only [sq_nonneg (k:ℝ),mul_le_mul_of_nonneg_right v (sq_nonneg (k:ℝ))]
    obtain ⟨T,h⟩ := shield g (by decide) m (by omega)
    have v := card_sdiff_add_card_eq_card h.sub
    rw [h.count] at v
    have z := ih (k-3) (by omega) (g.sub (sdiff_subset : S \ T ⊆ S)) (by omega)
    have a := peel h (B:=3/2*((k-3:ℕ):ℝ)*(((k-3:ℕ):ℝ)-4)) (fun p t => by
      obtain ⟨y,⟨o⟩,r⟩ := side_faces (d:=2) g h t
      exact (plane_count o (by omega)).trans (Nat.cast_le.mpr r))
    rw [Nat.cast_sub (by omega : 3 ≤ k)] at a z
    push_cast at a z
    linarith only [a,z,Nat.cast_nonneg (α:=ℝ) k]

end
end EpsNets3D.Transversals.Records.Peel
