module

public import EpsNetsAnalysis.Transversals.Rows.Base

@[expose] public section

namespace EpsNets3D.Transversals.Rows
noncomputable section
open scoped Classical
open Finset

open Real
variable {I X T : Type} [LinearOrder T] {S U V W : Finset I} {F G : I → X → Prop}
  {w : I → ℝ} {f : X → T} {y : X → ℕ} {lo hi : I → ℕ} {s t a b c : ℝ} {m n r k p : ℕ}


variable {A B C D : X → ℝ}

theorem Control.relax (a : Control S F A s) (v : s ≤ t) : Control S F A t := by
  intro w w0 n
  obtain ⟨M,g,q⟩ := a w w0 n
  exact ⟨M,g,q.trans v⟩

theorem Control.recursive (e : 0 ≤ a) (h : Control S F A (rate k*b)) (j : Control S F B (rate k*c))
    (s : b+c ≤ a)
    (p : Control S F C ((75+24*(2:ℝ)^k)*c)) (q : Control S F D ((75+24*(2:ℝ)^k)*c))
    (t : c ≤ a) :
    Control S F (fun x => (A x+B x)+(C x+D x)) (rate (k+1)*a) := by
  have r : Control S F (fun x => A x+B x) (2*rate k*a) := by
    apply (h.combine j (by norm_num : (0:ℝ) < 1/2) (by norm_num : (0:ℝ) < 1/2)
      (by norm_num)).relax
    linarith [mul_le_mul_of_nonneg_left s (rate_pos k)]
  have u : Control S F (fun x => C x+D x) (4*(75+24*(2:ℝ)^k)*a) := by
    apply (p.combine q (by norm_num : (0:ℝ) < 1/2) (by norm_num : (0:ℝ) < 1/2)
      (by norm_num)).relax
    linarith [mul_le_mul_of_nonneg_left t (by positivity : 0 ≤ 75+24*(2:ℝ)^k)]
  apply (r.combine u (by positivity : 0 < ((k:ℝ)+1)/(k+2)) (by positivity : 0 < 1/((k:ℝ)+2))
    (by field_simp;ring)).relax
  apply le_trans _ (mul_le_mul_of_nonneg_right (rate_step k) e)
  exact le_of_eq (by ring)


end
end EpsNets3D.Transversals.Rows
