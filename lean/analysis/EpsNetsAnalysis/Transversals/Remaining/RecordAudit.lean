module

public import EpsNetsAnalysis.Transversals.Remaining.RecordPlan

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

def Plan.adjust (p : Plan) (x : ℝ) :=
  total p.ramps (fun a => (a.2:ℝ)/1000000 * ramp p.n a.1 x) +
  total p.depths (fun a => (a.2.2:ℝ)/1000000 * depth a.1 a.2.1 x)

def Plan.polynomial (p : Plan) (x : ℝ) := p.base x + p.adjust x

def Plan.cell (p : Plan) (i : ℕ) :=
  p.baseCode i +
    (calcSum p.ramps (fun a => frac a.2 1000000 * rampCode p.n a.1 i) +
     calcSum p.depths (fun a => frac a.2.2 1000000 * depthCode a.1 a.2.1 p.n i))
    + frac p.slack 1000000

theorem Plan.cell_val (p : Plan) (ok : p.legal = true) (i : ℕ) (h : i < p.n/2)
    (x : ℝ) (l : 0 ≤ x) (r : x ≤ 1) :
    p.polynomial (((i:ℝ)+x)/p.n) = (p.cell i).val x + p.bound := by
  have hi : i < p.n := by omega
  simp only [cell,polynomial,adjust,bound,total,val_add,val_sum,val_mul,val_frac,
    base_val _ ok _ hi _ l r,ramp_val _ _ _ hi _ l r,depth_val _ _ _ _ hi,
    Nat.cast_ofNat,neg_div]
  ring

def Plan.checked (p : Plan) (B : ℕ) := p.legal && batch B p.n p.d p.cell
theorem Plan.read {p : Plan} {B : ℕ} (w : p.checked B = true) :
    p.legal = true ∧ Grid p.n p.d p.polynomial p.bound ∧ p.bound < 0 := by
  rw [checked,Bool.and_eq_true] at w
  have e := w.1
  simp only [legal,Bool.and_eq_true,decide_eq_true_eq] at e
  obtain ⟨_,_,_,_,n,h,_,_,a,_⟩ := e.1.1.1
  refine ⟨w.1,batch_sound n h w.2 (p.cell_val w.1),?_⟩
  exact div_neg_of_neg_of_pos (neg_neg_of_pos (by positivity)) (by norm_num)

end
end EpsNets3D.Transversals.Records
