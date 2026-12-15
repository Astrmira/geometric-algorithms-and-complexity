module

public import EpsNetsAnalysis.Transversals.Treetop.Trace
public import EpsNetsAnalysis.Transversals.Treetop.Jet

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open Gauge

variable {H G : Gauge} {a b c d : ℕ} {u v w x y z p q : ℝ}

namespace Bend

variable {T S : ℝ} {i j k : Jet}


def wide (H : Gauge) := 100 ≤ H.r ∧ 4000 ≤ H.depth

def f (u : ℝ) := 2*u^3/3
def g (u : ℝ) := u^4/6
def df (u : ℝ) := 2*u^2
def dg (u : ℝ) := 2*u^3/3
def σ (H : Gauge) := H.δ^2

theorem digit_values (d : Digit H u) :
    |f u| ≤ 20 ∧ |g u| ≤ 20 ∧ |df u| ≤ 20 ∧ |dg u| ≤ 20 := by
  have a := pow_le_pow_left₀ d.pos.le d.two 2
  have b := pow_le_pow_left₀ d.pos.le d.two 3
  have c := pow_le_pow_left₀ d.pos.le d.two 4
  have e := d.pos
  unfold f g df dg
  rw [abs_of_nonneg (by positivity : 0 ≤ 2*u^3/3),abs_of_nonneg (by positivity : 0 ≤ u^4/6),
    abs_of_nonneg (by positivity : 0 ≤ 2*u^2)]
  constructor
  · linarith only [b]
  exact ⟨by linarith only [c],by linarith only [a],by linarith only [b]⟩

structure Tiny (H : Gauge) (T : ℝ) (i : Jet) : Prop where
  x : H.Up i.x 1
  y : H.Up (T*i.y) 1
  z : H.Up (T^2*i.z) 1
  v : H.Up (T*i.v) 1
  w : H.Up (T^2*i.w) 1

theorem shrink {s t : ℝ} (p : 0 ≤ s) (e : s ≤ t)
    (h : H.Up (t*x) 1) : H.Up (s*x) 1 := by
  unfold Up at *
  rw [abs_mul,abs_of_nonneg p]
  rw [abs_mul,abs_of_nonneg (p.trans e)] at h
  exact (mul_le_mul_of_nonneg_right e (abs_nonneg _)).trans h

theorem Tiny.down (h : Tiny H S i) (p : 0 ≤ T) (e : T ≤ S) : Tiny H T i :=
  ⟨h.x,shrink p e h.y,shrink (sq_nonneg _) (pow_le_pow_left₀ p e 2) h.z,
    shrink p e h.v,shrink (sq_nonneg _) (pow_le_pow_left₀ p e 2) h.w⟩

def child (H : Gauge) (T u : ℝ) (i : Jet) : Jet where
  x := u+σ H*i.x
  y := (f u+σ H*i.x*df u)/T+(σ H)^2*i.y
  z := (g u+σ H*i.x*dg u)/T^2+(σ H)^2*i.z
  v := df u/T+σ H*i.v
  w := dg u/T^2+σ H*i.w

theorem small_shift (w : wide H) (h : H.Up x 1) :
    |σ H*x| ≤ H.δ := by
  have r := H.hm (by have := w.2;omega : 1 ≤ H.depth)
  rw [σ,abs_mul,abs_of_nonneg (sq_nonneg H.δ),pow_two,mul_assoc]
  exact mul_le_of_le_one_right H.dp.le
    ((mul_le_mul_of_nonneg_left (le_trans h r) H.dp.le).trans_eq (H.lo_times _))

theorem err_shift (w : wide H) (h : H.Up x 1) (v : H.Up y 1) (t : |z| ≤ 20) :
    |σ H*x*z+(σ H)^2*y| ≤ H.δ := by
  have e : |σ H*x| ≤ H.δ * H.lo 1 := by
    have m : 1+1 ≤ H.depth := by have := w.2;omega
    rw [σ,abs_mul,abs_of_nonneg (sq_nonneg H.δ),pow_two,mul_assoc]
    exact mul_le_mul_of_nonneg_left
      ((mul_le_mul_of_nonneg_left h H.dp.le).trans (shift m)) H.dp.le
  have d : 0 ≤ σ H := sq_nonneg _
  have c : σ H ≤ 1/4 :=
    (pow_le_of_le_one H.dp.le H.d1 (by decide : 2 ≠ 0)).trans
      ((H.lm (show 1 ≤ H.depth by have := w.2;omega)).trans (H.small1 0))
  refine (abs_add_le _ _).trans ?_
  rw [abs_mul,pow_two (σ H),mul_assoc,abs_mul (σ H) (σ H*y),abs_of_nonneg d]
  have a := mul_le_mul e t (abs_nonneg _) (mul_pos H.dp (H.lp _)).le
  have b := mul_le_mul c (small_shift w v) (abs_nonneg _) (by norm_num)
  have l : H.lo 1 ≤ 1/100 := by
    rw [lo_eq,pow_one]
    exact one_div_le_one_div_of_le (by norm_num) w.1
  linarith only [a,b,mul_le_mul_of_nonneg_left l H.dp.le,H.dp]

theorem tight (w : wide H) (u : |y| ≤ 20) (e : |x-y| ≤ H.δ) :
    H.Up x 1 ∧ H.Ap x y 1 := by
  have a := abs_sub_abs_le_abs_sub x y
  have l := up_const (H:=H) (x:=x) (by linarith only [w.1,H.d1,a,e,u])
  exact ⟨l,l,up_const (u.trans (by linarith only [w.1])),
    e.trans (le_mul_of_one_le_right H.dp.le (H.h1 1))⟩

end Bend

end
end EpsNets3D.Transversals.Treetop
