module

public import EpsNetsAnalysis.Transversals.Shared.Limit
public import Mathlib.MeasureTheory.Measure.Lebesgue.EqHaar

@[expose] public section

namespace EpsNets3D.Transversals.Polar16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared

variable {X Y I J U A B V W : Type} {n d h m k q r s : ℕ} {x y z a b t H : ℝ}


open MeasureTheory Metric
open scoped ENNReal

theorem volume_limit (S : Finset (Space d)) (p : 0 < t)
    (g : ∀ x ∈ S,‖x‖ ≤ 1)
    (h : ∀ x ∈ S,∀ y ∈ S,x ≠ y → t+t ≤ dist x y) :
    (S.card:ℝ) ≤ (1+1/t)^d := by
  borelize (Space d)
  let μ : Measure (Space d) := Measure.addHaar
  let A := ⋃ x ∈ S, ball x t
  have a : (↑S : Set (Space d)).PairwiseDisjoint (fun x => ball x t) :=
    fun x u y v z => ball_disjoint_ball (h x u y v z)
  have b : A ⊆ ball 0 (t+1) := by
    refine Set.iUnion₂_subset fun x u => ball_subset_ball' ?_
    rw [dist_zero_right]
    exact add_le_add le_rfl (g x u)
  have c := measure_mono (μ:=μ) b
  have z : 0 < t+1 := by positivity
  unfold A at c
  rw [measure_biUnion_finset a (fun _ _ => measurableSet_ball)] at c
  simp only [μ.addHaar_ball_of_pos _ p,μ.addHaar_ball_of_pos _ z,finrank_euclideanSpace_fin,
    sum_const,nsmul_eq_mul,←mul_assoc] at c
  have f := (ENNReal.mul_le_mul_iff_left (measure_ball_pos μ (0 : Space d) zero_lt_one).ne'
    measure_ball_lt_top.ne).mp c
  have k := ENNReal.toReal_mono (ENNReal.ofReal_ne_top) f
  rw [ENNReal.toReal_mul,ENNReal.toReal_natCast,ENNReal.toReal_ofReal (by positivity),
    ENNReal.toReal_ofReal (by positivity)] at k
  rw [show 1+1/t=(t+1)/t by field_simp,div_pow]
  exact (le_div_iff₀ (by positivity)).mpr k

theorem volume_kappa (d : ℕ) : kappa d ≤ (3:ℝ)^d := by
  obtain ⟨S,e,m⟩ := kissing_config (Space d)
  rw [kappa,←m]
  have l := volume_limit S (by norm_num : (0:ℝ) < 1/2)
    (fun i a => (e.unit i a).le) (fun x a y b h => by linarith only [e.sep x a y b h])
  norm_num at l
  exact l

end
end EpsNets3D.Transversals.Polar16
