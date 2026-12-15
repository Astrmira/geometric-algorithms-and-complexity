module

public import EpsNetsAnalysis.Transversals.Proof17.Normalize

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Prob Terminal MeasureTheory
variable {I J : Type} [Fintype I]
  {R : I → J → Prop} {p : Law I} {v : I → Space 3} {V : Finset I} {μ : Measure ℝ}
  {q : ℝ} {f : ℝ → ℝ} {t m n : ℕ}
  {a b l s : ℝ}
open Real
variable [IsProbabilityMeasure μ]

/-- 抽样与几何的接口。一般支撑使用浅层面数界。 -/
structure Setup (R : I → J → Prop) (p : Law I) (q : ℝ) (μ : Measure ℝ) : Prop where
  pos : 0 < q
  maxq : q ≤ 61/150
  rich : Rich R p q
  sup : Supported μ
  rods : Traces (usefulMass R p) μ q
  start : ∀ m, paid R p m ≤ init m (vertices μ) (usefulMass R p)
  shallow : ShallowLaw μ

def small (s : ℝ) := exp (-s)*(1+s)
def traceFee (l : ℝ) (f : ℝ → ℝ) := zeroth (fun x => haze l x * f x) 1

theorem bill (d : Setup R p q μ) (n : ℕ) (a : 0 ≤ l) :
    cost R p q n l ≤ 2*q + mean μ q (crest l) + l/4 * use R p q n l := by
  rw [← zoom_fund μ d.pos]
  exact launch d.sup d.pos a d.start n

theorem scaled (d : Setup R p q μ) (n : ℕ) (a : 0 < l) (c : Continuous f)
    (h : ∀ x, 0 ≤ f x) (u : ∀ x, 1 ≤ x → f x = 0) :
    use R p q n l * wedge f 1 ≤ wedge f 1 * small (l/q) +
      q * traceFee l f + mean μ q (profileAt l f) := by
  have z := d.pos
  have t : q ≤ 1 := d.maxq.trans (by norm_num)
  have r := damp d.sup d.rods ⟨z.le,t⟩ (show Continuous (zoom q f) from
    c.comp (continuous_id.div_const _)) (fun x _ => h (x/q)) n (div_pos a z)
  rw [zoom_wedge z,zoom_haze z t _ c u,zoom_profile z] at r
  apply le_of_mul_le_mul_left _ (show 0 < q^2 by positivity)
  unfold use small traceFee mean
  rw [mul_add (q^2),← mul_assoc (q^2) (1/(12*q^2)),show q^2*(1/(12*q^2))=1/12 by field_simp]
  linarith only [r]

def Window (a b : ℝ) (f : ℝ → ℝ) :=
  Continuous f ∧ (∀ x, 0 ≤ f x) ∧ (∀ x, x ≤ a → f x = 0) ∧
    (∀ x, b ≤ x → f x = 0) ∧ wedge f 1 = 1

theorem probe (d : Setup R p q μ) (n : ℕ) (g : 0 < l)
    (w : Window a b f) (u : b ≤ 1) :
    use R p q n l ≤ small (l/q) + q * traceFee l f + mean μ q (profileAt l f) := by
  have k := scaled d n g w.1 w.2.1 (fun x t => w.2.2.2.1 x (u.trans t))
  simpa only [w.2.2.2.2,mul_one,one_mul] using k

end
end EpsNets3D.Transversals.Records.Large
