module

public import EpsNetsAnalysis.Transversals.Remaining.DimensionCost

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

variable {d h : ℕ} {I : Type} {X : I → Point d} {f : I → Cube d h}
  {S : Finset I} {j : Level h}
variable [Fintype I] {r : ℝ}

theorem finite_entropy_net (D : 1 ≤ d) (s : InScale d h r)
    (P : Law I) (fit : ∀ i, Inside (f i) (X i)) :
    ∃ U : Finset I, (U.card:ℝ) ≤ universal d*(r*(1+entropy (pushed P f).mass)) ∧
      ∀ T : Finset I, ClosedTrace X T → 1/(2*r) ≤ mass P T → ∃ i ∈ U, i ∈ T := by
  obtain ⟨S,seed,few⟩ := seed_exists f
  let H := univ.filter fun T : Finset I =>
    ClosedTrace X T ∧ 1/(2*r) ≤ mass P T ∧ ∀ i ∈ S, i ∉ T
  have strict (T) (m : T ∈ H) : Strict (liftedPoint ∘ X) T :=
    strict_ball (mem_filter.mp m).2.1
  have p := s.1
  have rp : 0 < 2*r := by positivity
  have fp : 0 < (fan d:ℝ) := Nat.cast_pos.mpr (fan_pos _)
  have cap : (fan d:ℝ)*(2*r) ≤ capBase d*Fintype.card (Cube d h) := by
    unfold capBase
    linarith only [mul_le_mul_of_nonneg_left s.2.1 fp.le]
  have cp : 0 ≤ columnConstant d := by unfold columnConstant; positivity
  have z := mul_pos fp rp
  obtain ⟨M,lo,dom,u⟩ := cells_with_rates D (thin_rim D fit seed)
    apart_rim cp z cap P f
  have give (T) (m : T ∈ H) : ∃ k, 1/(fan d*(2*r)) ≤ mass P (T ∩ pull f (rim X f S k)) := by
    obtain ⟨a,b,c⟩ := (mem_filter.mp m).2
    exact heavy_box D fit seed rp a b c
  obtain ⟨N,small,all⟩ := shared_sample (by omega : 0 < d+1) lo z _ dom strict give
  refine ⟨S ∪ N,?_,?_⟩
  · have v := (interval (pushed P f).nonneg (pushed P f).total).1
    have g := grain_one (d+1)
    apply (Nat.cast_le.mpr (card_union_le S N)).trans
    rw [Nat.cast_add]
    apply le_trans _ (spend D s v)
    refine add_le_add (Nat.cast_le.mpr few) (small.trans ?_)
    exact add_le_add (add_le_add (mul_le_mul_of_nonneg_left u (by positivity)) le_rfl) le_rfl
  intro T a b
  by_cases c : ∀ i ∈ S, i ∉ T
  · obtain ⟨i,m,v⟩ := all T (mem_filter.mpr ⟨mem_univ _,a,b,c⟩)
    exact ⟨i,mem_union_right _ m,v⟩
  · push Not at c
    obtain ⟨i,m,v⟩ := c
    exact ⟨i,mem_union_left _ m,v⟩

end
end EpsNets3D.Transversals.GridEntropy
