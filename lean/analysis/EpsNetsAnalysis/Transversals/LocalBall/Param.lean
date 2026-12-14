module

public import EpsNetsAnalysis.Transversals.Lines.Strip

@[expose] public section

namespace EpsNets3D.Transversals.LocalBall
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology
variable {k m n : ℕ} {x y t u a b g : ℝ}

/-- 把参数乘以 t 后控制在单位区间内，以便统一估计误差。 -/
structure Row where
  g : ℝ
  u : ℝ
  a : ℝ
  z : ℝ
  bg : |g| ≤ 1
  bu : |u| ≤ 1
  ba : |a| ≤ 1
  bz : |z| ≤ 1

structure Col where
  y : ℝ
  v : ℝ
  b : ℝ
  w : ℝ
  by' : |y| ≤ 1
  bv : |v| ≤ 1
  bb : |b| ≤ 1
  bw : |w| ≤ 1

def mainTerm (t : ℝ) (p : Row) (q : Col) :=
  2*t^44*p.g^2*q.y^2 + t^46*(p.g*q.b+p.u*q.v+p.a*q.y) + t^47*(p.z+q.w)

def Correct (P : Prop) (t s : ℝ) := (P → s ≤ -(t^48)/4) ∧ (¬P → t^48/4 ≤ s)

theorem int_split (e : ℤ) (w : ℕ) :
    (|e| < w → (e:ℝ)^2 + 1 ≤ (w:ℝ)^2) ∧
    (¬|e| < w → (w:ℝ)^2 ≤ (e:ℝ)^2) := by
  constructor
  · intro h
    have l : e^2 + 1 ≤ (w:ℤ)^2 := by
      rw [←sq_abs e]
      exact (pow_lt_pow_left₀ h (abs_nonneg e) (by decide : 2 ≠ 0))
    exact_mod_cast l
  intro h
  have l : (w:ℤ)^2 ≤ e^2 := by
    rw [←sq_abs e]
    exact pow_le_pow_left₀ (by positivity) (le_of_not_gt h) _
  exact_mod_cast l

structure Budget (B t : ℝ) : Prop where
  big : 1 ≤ B
  pos : 0 < t
  room : 4*t*B^2 ≤ 1

variable {B : ℝ}

theorem Budget.scale (p : Budget B t) (h : |x| ≤ 4*B^2) : |t*x| ≤ 1 := by
  rw [abs_mul,abs_of_pos p.pos]
  linarith only [p.room,mul_le_mul_of_nonneg_left h p.pos.le]

theorem Budget.one (p : Budget B t) (h : |x| ≤ B) : |t*x| ≤ 1 := by
  apply p.scale
  nlinarith [p.big]

theorem Budget.two (p : Budget B t) (h : |x| ≤ B) (v : |y| ≤ B) : |t*(x*y)| ≤ 1 := by
  apply p.scale
  rw [abs_mul]
  nlinarith [mul_le_mul h v (abs_nonneg y) ((abs_nonneg _).trans h),sq_nonneg B]

theorem within {B x : ℝ} (v : |x| ≤ B) : x^2 ≤ B^2 := by
  rw [←sq_abs x]
  exact pow_le_pow_left₀ (abs_nonneg x) v _

def Budget.point (p : Budget B t) (x y : ℝ) (a : |x| ≤ B) (b : |y| ≤ B) : Row :=
  ⟨t*(x/2),t*(-y),t*(-x*y),t*(y^2/2),
    p.one (by rw [abs_div,abs_of_pos (by norm_num : (0:ℝ)<2)];linarith [abs_nonneg x]),
    p.one (by rwa [abs_neg]),p.two (by rwa [abs_neg]) b,
    p.scale (by rw [abs_of_nonneg (by positivity : (0:ℝ)≤y^2/2)];nlinarith [within b])⟩

def Budget.query (p : Budget B t) (a c w : ℝ) (x : |a| ≤ B) (y : |c| ≤ B)
    (z : |w| ≤ B) : Col :=
  ⟨t*a,t*c,t*(2*a*c),t*((c^2-w^2+1/2)/2),p.one x,p.one y,
    p.scale (by
      rw [abs_mul,abs_mul,abs_of_pos (by norm_num : (0:ℝ)<2)]
      nlinarith [mul_le_mul x y (abs_nonneg c) ((abs_nonneg _).trans x),sq_nonneg B]),
    p.scale (by
      rw [abs_le]
      constructor <;> nlinarith [within y,within z,p.big,sq_nonneg c,sq_nonneg w])⟩

theorem Budget.expansion (p : Budget B t) {c w : ℝ} (hx : |x| ≤ B) (hy : |y| ≤ B)
    (ha : |a| ≤ B) (hc : |c| ≤ B) (hw : |w| ≤ B) :
    mainTerm t (p.point x y hx hy) (p.query a c w ha hc hw) =
    t^48 * (((y-a*x-c)^2-w^2+1/2)/2) := by
  simp only [mainTerm,Budget.point,Budget.query]
  ring

theorem Budget.correct (p : Budget B t) (x y : ℕ) (a : ℤ) (c w : ℕ)
    (hx : |(x:ℝ)| ≤ B) (hy : |(y:ℝ)| ≤ B) (ha : |(a:ℝ)| ≤ B) (hc : |(c:ℝ)| ≤ B)
    (hw : |(w:ℝ)| ≤ B) :
    Correct (|(y:ℤ)-a*x-c| < w) t (mainTerm t (p.point x y hx hy) (p.query a c w ha hc hw)) := by
  rw [p.expansion]
  obtain ⟨u,v⟩ := int_split ((y:ℤ)-a*x-c) w
  push_cast at u v
  constructor
  · intro h
    linarith only [mul_le_mul_of_nonneg_left (u h) (pow_nonneg p.pos.le 48)]
  intro h
  linarith only [mul_le_mul_of_nonneg_left (v h) (pow_nonneg p.pos.le 48)]

end
end EpsNets3D.Transversals.LocalBall
