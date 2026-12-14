module

public import EpsNetsAnalysis.Transversals.Treetop.Child

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open Gauge

variable {H G : Gauge} {a b c d : ℕ} {u v w x y z p q : ℝ}

namespace Bend

variable {T S : ℝ} {i j k : Jet}


structure Leading (H : Gauge) (T u : ℝ) (i : Jet) : Prop where
  x : H.Ap i.x u 1
  y : H.Ap (T*i.y) (f u) 1
  z : H.Ap (T^2*i.z) (g u) 1
  v : H.Ap (T*i.v) (df u) 1
  w : H.Ap (T^2*i.w) (dg u) 1

theorem Leading.tiny (p : Leading H T u i) : Tiny H T i :=
  ⟨p.x.cur,p.y.cur,p.z.cur,p.v.cur,p.w.cur⟩

theorem leading (w : wide H) (p : 0 < T) (d : Digit H u) (e : Tiny H T i) :
    Leading H T u (child H T u i) := by
  obtain ⟨a,b,c,r⟩ := digit_values d
  have y (D : ℝ) (hz : D ≠ 0) (j s t : ℝ) (v : H.Up (D*j) 1) (l : |t| ≤ 20) :
      |D*((s+σ H*i.x*t)/D+σ H^2*j)-s| ≤ H.δ := by
    rw [mul_add,mul_div_cancel₀ _ hz,show s+σ H*i.x*t+D*(σ H^2*j)-s =
      σ H*i.x*t+σ H^2*(D*j) by ring]
    exact err_shift w e.x v l
  have v (D : ℝ) (hz : D ≠ 0) (j s : ℝ) (l : H.Up (D*j) 1) :
      |D*(s/D+σ H*j)-s| ≤ H.δ := by
    rw [mul_add,mul_div_cancel₀ _ hz,add_sub_cancel_left,mul_left_comm]
    exact small_shift w l
  refine ⟨(tight w (x:=u+σ H*i.x) (y:=u) ?_ ?_).2,
    (tight w a (y T p.ne' i.y _ _ e.y c)).2,
    (tight w b (y (T^2) (pow_pos p 2).ne' i.z _ _ e.z r)).2,
    (tight w c (v T p.ne' i.v _ e.v)).2,
    (tight w r (v (T^2) (pow_pos p 2).ne' i.w _ e.w)).2⟩
  · rw [abs_of_pos d.pos];linarith [d.two]
  rw [add_sub_cancel_left]
  exact small_shift w e.x

def bow (x X y Y v : ℝ) := (Y-y-(X-x)*v)/(X-x)^2
def cy (i j : Jet) := bow i.x j.x i.y j.y i.v
def cz (i j : Jet) := bow i.x j.x i.z j.z i.w

theorem bow_mul (T x X y Y v : ℝ) : T * bow x X y Y v =
    bow x X (T*y) (T*Y) (T*v) := by
  unfold bow
  ring

theorem bow_near {X U Y L t : ℝ}
    (w : wide H) (d : H.Low (v-u) 40)
    (a : H.Ap x u 1) (b : H.Ap X v 1) (c : H.Ap y U 1) (e : H.Ap Y L 1)
    (h : H.Ap z t 1) :
    H.Ap (bow x X y Y z) (bow u v U L t) 300 := by
  have m := b.sub a
  have l : H.Low ((v-u)^2) 80 := Low.of_pos (low_square d)
  have r := ((e.sub c).sub (m.mul h)).div m.sq l (by have := w.2;omega)
  exact r.more (by decide)

theorem leading_trace (w : wide H) (a : Digit H u) (b : Digit H v)
    (d : H.Low (v-u) 40) (l : Leading H T u i) (r : Leading H T v j) :
    Trace H u v (T*cy i j) (T^2*cz i j) := by
  rw [cy,cz,bow_mul,bow_mul]
  have m := d.nz
  refine ⟨a,b,d,(bow_near w d l.x r.x l.y r.y l.v).eq rfl ?_,
    (bow_near w d l.x r.x l.z r.z l.w).eq rfl ?_⟩
  · unfold bow f df A
    field_simp
    ring
  unfold bow g dg C
  field_simp
  ring

theorem Leading.gap (w : wide H) (d : H.Low (v-u) 40) (l : Leading H T u i)
    (r : Leading H T v j) : H.Low (j.x-i.x) 41 :=
  (r.x.sub l.x).stay d (by have := w.2;omega)

end Bend

end
end EpsNets3D.Transversals.Treetop
