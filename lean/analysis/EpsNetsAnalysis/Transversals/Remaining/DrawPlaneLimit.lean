module

public import EpsNetsAnalysis.Transversals.Remaining.DrawRank

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}

open MeasureTheory

def Frame (v : Cloud I) := ∀ n, Selector (v n)
def Samples (v : Cloud I) (b : Frame v) (p : Law I) (μ : Measure ℝ) :=
  ∀ f : ℝ → ℝ, Continuous f →
    Tendsto (fun n => (iid (divided p n) (Fin 3)).avg
      (fun x => f (halfmass (divided p n) (b n) x).val)) rising (𝓝 (avg μ f))

variable {v : Cloud I} {b : Frame v} {μ : Measure ℝ}

theorem get_samples (v : Cloud I) (p : Law I) :
    ∃ (b : Frame v) (μ : Measure ℝ), IsProbabilityMeasure μ ∧ Supported μ ∧ Samples v b p μ := by
  let b : Frame v := fun n => Classical.choice (can_select (v n))
  obtain ⟨μ,e,t,h⟩ := common_law (fun n =>
    empirical (iid (divided p n) (Fin 3)) (halfmass (divided p n) (b n)))
  refine ⟨b,μ,e,t,fun f g => ?_⟩
  exact (h f g).congr' (Eventually.of_forall fun n => empirical_avg _ _ f)

theorem Samples.faces (h : Samples v b p μ) (A : Type) [Fintype A] [DecidableEq A] (r : ℕ) :
    Tendsto (fun n => (iid (divided p n) A).avg (fun x => facets (b n) x r))
      rising (𝓝 (avg μ (facet (Fintype.card A) r))) := by
  exact (h _ (ct_facet _ _)).congr'
    (Eventually.of_forall fun n => (facets_avg _ (b n) A r).symm)

variable {w : I → Space 3} [DecidableEq A]

omit [Fintype I] in
theorem facets_bounds (b : Selector w) (x : A → I) (r : ℕ) :
    0 ≤ facets b x r ∧ facets b x r ≤ 2*((Fintype.card A).choose 3:ℝ) := by
  constructor
  · exact sum_nonneg (fun _ _ => add_nonneg (flag_nn _) (flag_nn _))
  · have e : (∑ _ : Parts A 3, (2:ℝ)) = 2*((Fintype.card A).choose 3:ℝ) := by
      rw [sum_const,card_univ,pieces,nsmul_eq_mul,mul_comm]
    rw [← e]
    refine sum_le_sum fun i _ => ?_
    exact (add_le_add (flag_le _) (flag_le _)).trans (by norm_num)

end
end EpsNets3D.Transversals.Records
