module

public import EpsNetsAnalysis.Transversals.Remaining.RecordCharge
public import EpsNetsAnalysis.Transversals.Remaining.RecordRatio

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

-- weights 从 m−1 排到 T，最后一行带上剩余问题的费用系数。
structure Plan where
  final : Bool
  K : ℕ
  m : ℕ
  T : ℕ
  n : ℕ
  d : ℕ
  slack : ℕ
  weights : List Row
  ramps : Row
  depths : List (ℕ × ℕ × ℕ)

def Plan.u (p : Plan) := if p.final then 122 else 49
def Plan.v (p : Plan) := if p.final then 25*p.K else 10*p.K
def Plan.q (p : Plan) := (p.u:ℝ)/p.v
def Plan.bound (p : Plan) := -(p.slack:ℝ)/1000000
def Plan.times (p : Plan) := List.range' (p.m-1) (p.T+2-p.m)
def Plan.row (p : Plan) (t : ℕ) := p.weights[t+1-p.m]?.getD []
def Plan.tail (p : Plan) : ℝ := if p.final then 49/10 else p.K
def Plan.cost (p : Plan) (t : ℕ) : ℝ :=
  if t = p.m-1 then (p.m:ℝ)/4 else if t = p.T then p.tail / p.q else 1
def Plan.costCode (p : Plan) (t : ℕ) :=
  if t = p.m-1 then frac p.m 4 else if t = p.T then
    (if p.final then frac 49 10 else cn p.K)*frac p.v p.u else cn 1

def Plan.geom (p : Plan) :=
  6 ≤ p.K ∧ p.K ≤ 12 ∧ 6 ≤ p.m ∧ p.m < p.T ∧ 0 < p.n ∧ 2*(p.n/2) = p.n ∧
    0 < p.v ∧ 0 < p.u ∧ 0 < p.slack ∧ p.weights.length = p.T+2-p.m
instance (p : Plan) : Decidable p.geom := by unfold Plan.geom;infer_instance

def Plan.legal (p : Plan) :=
  decide p.geom && p.times.all (fun t => legalRow p.n p.u p.v (p.row t)) &&
  p.ramps.all (fun a => decide (a.1 < p.n/2)) &&
  p.depths.all (fun a => decide (2*a.2.1 + 4 ≤ a.1))

theorem Plan.cost_val (p : Plan) (t : ℕ) (x : ℝ) :
    (p.costCode t).val x = p.cost t := by
  unfold costCode cost
  split
  · simp
  split
  · simp [tail,q,apply_ite (fun z : Piece => z.val x)]
    split <;> simp only [div_eq_mul_inv,mul_inv,inv_inv] <;> ring
  simp

def Plan.base (p : Plan) (x : ℝ) :=
  charge p.m x - p.K + total p.times (fun t =>
    p.cost t * weighted t p.n p.q (p.row t) x)

def Plan.baseCode (p : Plan) (i : ℕ) :=
  chargeCode p.m p.n i - cn p.K + calcSum p.times (fun t =>
    p.costCode t * weightedCode t p.n i p.u p.v (p.row t))

theorem Plan.base_val (p : Plan) (ok : p.legal = true) (i : ℕ) (h : i < p.n)
    (x : ℝ) (l : 0 ≤ x) (r : x ≤ 1) :
    (p.baseCode i).val x = p.base (((i:ℝ)+x)/p.n) := by
  simp only [legal,Bool.and_eq_true,List.all_eq_true,decide_eq_true_eq] at ok
  have v := ok.1.1.1.2.2.2.2.2.2.1
  rw [baseCode,val_add,val_sub,val_const,charge_val _ _ _ h,val_sum,base,total]
  congr 2
  apply List.map_congr_left
  intro t ht
  rw [val_mul,cost_val,weighted_val _ _ _ _ _ _ h v (ok.1.1.2 t ht) _ l r]
  rfl

end
end EpsNets3D.Transversals.Records
