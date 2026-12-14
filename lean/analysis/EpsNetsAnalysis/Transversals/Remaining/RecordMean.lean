module

public import EpsNetsAnalysis.Transversals.Remaining.RecordDepth

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

open MeasureTheory

def Supported (μ : Measure ℝ) := ∀ᵐ x ∂μ, x ∈ Set.Icc (0:ℝ) (1/2)
def avg (μ : Measure ℝ) (f : ℝ → ℝ) := ∫ x, f x ∂μ

variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {f g : ℝ → ℝ}

theorem Supported.finite (h : Supported μ) (a : Continuous f) : Integrable f μ := by
  have ne : (Set.Icc (0:ℝ) (1/2)).Nonempty := ⟨0,by constructor <;> norm_num⟩
  obtain ⟨z,_,u⟩ := isCompact_Icc.exists_isMaxOn ne a.norm.continuousOn
  apply (integrable_const (μ:=μ) (f z)).mono a.aestronglyMeasurable
  filter_upwards [h] with x e
  exact u e

theorem avg_const (μ : Measure ℝ) [IsProbabilityMeasure μ] (c : ℝ) :
    avg μ (fun _ => c) = c := by simp [avg]

theorem avg_scale (μ : Measure ℝ) (c : ℝ) (f : ℝ → ℝ) :
    avg μ (fun x => c*f x) = c*avg μ f := by
  unfold avg
  rw [integral_const_mul]

theorem avg_div (μ : Measure ℝ) (c : ℝ) (f : ℝ → ℝ) :
    avg μ (fun x => f x / c) = avg μ f / c := by
  unfold avg
  rw [integral_div]

theorem Supported.add (h : Supported μ) (a : Continuous f) (b : Continuous g) :
    avg μ (fun x => f x+g x) = avg μ f + avg μ g :=
  integral_add (h.finite a) (h.finite b)
theorem Supported.sub (h : Supported μ) (a : Continuous f) (b : Continuous g) :
    avg μ (fun x => f x-g x) = avg μ f - avg μ g :=
  integral_sub (h.finite a) (h.finite b)

theorem Supported.upper (h : Supported μ) (a : Continuous f) {c : ℝ}
    (u : ∀ x, 0 ≤ x → x ≤ 1/2 → f x ≤ c) : avg μ f ≤ c := by
  nth_rw 1 [← avg_const μ c]
  apply integral_mono_ae (h.finite a) (integrable_const c)
  filter_upwards [h] with x e
  exact u x e.1 e.2

theorem total_cts {ι : Type} (L : List ι) (u : ι → ℝ → ℝ) (v : ∀ i, Continuous (u i)) :
    Continuous (fun x => total L (fun i => u i x)) := by
  unfold total
  induction L with
  | nil => simp;fun_prop
  | cons i l ih => simp only [List.map_cons,List.sum_cons];exact (v i).add ih

theorem Supported.total {ι : Type} (h : Supported μ) (L : List ι) (u : ι → ℝ → ℝ)
    (v : ∀ i, Continuous (u i)) :
    avg μ (fun x => total L (fun i => u i x)) = total L (fun i => avg μ (u i)) := by
  induction L with
  | nil => simp [Records.total,avg]
  | cons i l ih =>
    change avg μ (fun x => u i x + Records.total l (fun j => u j x)) =
      avg μ (u i) + Records.total l (fun j => avg μ (u j))
    rw [h.add (v i) (total_cts l u v),ih]

end
end EpsNets3D.Transversals.Records
