module

public import EpsNetsAnalysis.Transversals.LocalBall.Scale
public import EpsNetsAnalysis.Transversals.LocalBall.Space

@[expose] public section

namespace EpsNets3D.Transversals.LocalBall
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology
variable {k m n : ℕ} {x y t u a b g : ℝ}

def site (t : ℝ) (p : Row) : Space :=
  vec (t^19*p.g) (t^27*p.u) (t^43*p.a/4) (t^38*K t p)

def center (t : ℝ) (q : Col) : Space :=
  vec (-(t^27*q.b)/2) (-(t^19*q.v)/2) (-(2*t^3*q.y)) (-C t q)

variable (p : Row) (q : Col)

def err (t : ℝ) (p : Row) (q : Col) :=
  t^38*(p.g^2*(1-C t q-2*t^6*q.y^2)) + t^47*((C t q-1)*p.z) +
    t^54*p.u^2 + t^86*p.a^2/16 + t^76*K t p^2

theorem decomposition (h : Tiny t) :
    dist (site t p) (center t q)^2 - 1 = mainTerm t p q + err t p q := by
  have s := sqC q h
  rw [site,center,dist_vec]
  unfold delta D at s
  unfold mainTerm err K
  linarith only [s]

theorem err_bound (h : Tiny t) : |err t p q| ≤ 28*t^50 := by
  have v : |p.g^2*(1-C t q-2*t^6*q.y^2)| ≤ 19*t^12 := by
    rw [abs_mul]
    exact (mul_le_of_le_one_left (abs_nonneg _) (sq_one p.bg)).trans (expansionC q h)
  have w : |(C t q-1)*p.z| ≤ 6*t^6 := by
    rw [abs_mul,abs_sub_comm]
    exact (mul_le_of_le_one_right (abs_nonneg _) p.bz).trans (smallC q h)
  unfold err
  rw [abs_le]
  constructor <;> linarith only [abs_le.mp (scaled h 38 v), abs_le.mp (scaled h 47 w),
    abs_le.mp (scaled_one h 54 (sq_one p.bu)), abs_le.mp (scaled_one h 86 (sq_one p.ba)),
    abs_le.mp (scaled_one h 76 (sq_one (smallK p h))), h.down (by decide : 50 ≤ 53),
    h.down (by decide : 50 ≤ 54), h.down (by decide : 50 ≤ 76),
    h.down (by decide : 50 ≤ 86),pow_nonneg h.pos.le 50]

def Margin (P : Prop) (r : ℝ) (p q : Space) :=
  (P → dist p q ≤ 1-r) ∧ (¬P → 1+r ≤ dist p q)

theorem strict {P : Prop} (h : Tiny t) (s : Correct P t (mainTerm t p q)) :
    Margin P (t^50) (site t p) (center t q) := by
  have a := decomposition p q h
  have b := abs_le.mp (err_bound p q h)
  have c := h.step (by decide : 48 < 50)
  have e := pow_nonneg h.pos.le 50
  constructor
  · intro v
    apply le_of_sq_le_sq _ (sub_nonneg.mpr (h.unit 50))
    linarith only [a,b,s.1 v,c,e,sq_nonneg (t^50)]
  intro v
  apply le_of_sq_le_sq _ dist_nonneg
  linarith only [a,b,s.2 v,c,e,h.down (by decide : 50 ≤ 100)]

theorem close_site (h : Tiny t) : dist (site t p) 0 ≤ t := by
  rw [← vec_zero]
  apply dist_four <;> rw [sub_zero]
  · linarith [scaled_one h 19 p.bg,h.step (by decide : 1 < 19),h.pos]
  · linarith [scaled_one h 27 p.bu,h.step (by decide : 1 < 27),h.pos]
  · rw [abs_le]
    constructor <;> linarith [abs_le.mp (scaled_one h 43 p.ba),h.low (by decide : 0 < 43),h.pos]
  · linarith [scaled_one h 38 (smallK p h),h.step (by decide : 1 < 38),h.pos]

theorem close_center (h : Tiny t) : dist (center t q) pole ≤ t := by
  apply dist_four
  · rw [sub_zero,abs_le]
    constructor <;> linarith [abs_le.mp (scaled_one h 27 q.bb),h.low (by decide : 0 < 27)]
  · rw [sub_zero,abs_le]
    constructor <;> linarith [abs_le.mp (scaled_one h 19 q.bv),h.low (by decide : 0 < 19)]
  · rw [sub_zero,abs_neg,abs_le]
    constructor <;> linarith [abs_le.mp (scaled_one h 3 q.by'),h.step (by decide : 1 < 3),h.pos]
  rw [show -C t q - -1 = 1-C t q by ring]
  linarith [smallC q h,h.step (by decide : 1 < 6),h.pos]

end
end EpsNets3D.Transversals.LocalBall
