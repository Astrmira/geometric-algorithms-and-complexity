module

public import EpsNetsAnalysis.Transversals.Remaining.Biased

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {Z : Finset I} {P : Law I}
  {M : I → ℝ} {R : ℝ}
variable {d : ℕ} {A : I → Test d} {H : Finset (Finset I)}

theorem local_job (D : 0 < d) (shape : ∀ T ∈ H, Strict A T)
    (p : ∀ i, 1 ≤ M i) (rp : 0 < R) (dom : ∀ i ∈ Z, R*mass P Z ≤ M i)
    (heavy : ∀ T ∈ H, 1/R ≤ mass P (T ∩ Z)) :
    Repairable (biased P p) (budget d P M R) d H := by
  apply one_job D shape
  rintro ⟨T,h⟩
  have a := quota rp (heavy _ h)
  have pos : 0 < mass P Z := pos_of_mul_pos_right (zero_lt_one.trans_le a) rp.le
  refine ⟨R*mass P Z,rateAt P M Z R,restrictedTo P Z pos,a,controls p pos a dom,
    pay d p pos a,?_⟩
  intro B b
  rw [portion,← div_div]
  exact div_le_div_of_nonneg_right (heavy _ b) pos.le

theorem shared_sample {J : Type} [Fintype J] (D : 0 < d)
    (p : ∀ i, 1 ≤ M i) (rp : 0 < R) (U : J → Finset I)
    (dom : ∀ j, ∀ i ∈ U j, R*mass P (U j) ≤ M i)
    (shape : ∀ T ∈ H, Strict A T)
    (heavy : ∀ T ∈ H, ∃ j, 1/R ≤ mass P (T ∩ U j)) :
    ∃ N : Finset I, (N.card:ℝ) ≤ 16*grain d*R*bill P M+1+Fintype.card J*grain d ∧
      Hits H N := by
  let F := fun j => H.filter (fun T => 1/R ≤ mass P (T ∩ U j))
  have jobs (j) : Repairable (biased P p) (budget d P M R) d (F j) :=
    local_job D (fun T m => shape _ (mem_filter.mp m).1) p rp (dom j)
      (fun _ m => (mem_filter.mp m).2)
  obtain ⟨N,e,l⟩ := combine_jobs F jobs
  have b := bill_pos P p
  have q := grain_one d
  have w : 0 ≤ 16*grain d*R*bill P M := by positivity
  exact ⟨N,e.trans (add_le_add (Nat.ceil_lt_add_one w).le le_rfl),by
    intro T h
    obtain ⟨j,m⟩ := heavy T h
    exact l j T (mem_filter.mpr ⟨h,m⟩)⟩

end
end EpsNets3D.Transversals.GridEntropy
