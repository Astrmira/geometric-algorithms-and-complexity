module

public import EpsNetsAnalysis.TwoB.CircleEllipse

@[expose] public section

namespace EpsNets3D.TwoB.Patch
noncomputable section
open scoped Classical
open Finset

open Upper Filter Topology

variable {t r u v l h ρ : ℝ} {p q : Pt} {c : CubicPoly}

def closeTo (u v ρ : ℝ) (p : Pt) := |p.1-u| < ρ ∧ |p.2-v| < ρ

def ready (u v ρ t : ℝ) (p : Pt) :=
  0 < X (t*p.1) ∧ 0 < Y (t*p.1) ∧ closeTo u v ρ (data u v t 0 p)

theorem initial_close (p : Pt) (u v : ℝ) (b : 0 < ρ) :
    ∀ᶠ t in 𝓝[>] (0:ℝ), ready u v ρ t p := by
  have a := near0 (cont_x p.1).continuousAt (show X (0*p.1) = 1 by simp)
  have d := near0 (cont_y p.1).continuousAt (show Y (0*p.1) = 1 by simp)
  have x := ((a.const_mul u).sub_const u).abs.eventually_lt_const (by simpa using b)
  have y := ((d.const_mul v).sub_const v).abs.eventually_lt_const (by simpa using b)
  filter_upwards [a.eventually_const_lt zero_lt_one,d.eventually_const_lt zero_lt_one,x,y]
    with t m n x y
  exact ⟨m,n,x,by simpa only [data,up,zero_mul,add_zero] using y⟩

theorem final_close (m : ready u v ρ t p) :
    ∀ᶠ r in 𝓝[>] (0:ℝ), closeTo u v ρ (data u v t r p) := by
  have d : ContinuousAt (fun r => |(data u v t r p).2-v|) 0 := by
    simp only [data,up]
    fun_prop
  exact ((near0 d rfl).eventually_lt_const m.2.2.2).mono fun _ z => ⟨m.2.2.1,z⟩

def lin (a b : ℝ) (p : Pt) := a*p.1+b*p.2
def nx (u t : ℝ) (p : Pt) := X (t*p.1)/u
def ny (v t : ℝ) (p : Pt) := Y (t*p.1)/v

theorem support_value (hu : 0 < u) (hv : 0 < v) (t : ℝ) (p q : Pt) :
    lin (nx u t p) (ny v t p) (data u v t 0 q) =
      X (t*p.1)*X (t*q.1) + Y (t*p.1)*Y (t*q.1) := by
  simp only [lin,data,up,nx,ny,zero_mul,add_zero]
  field_simp

theorem support_persists (hu : 0 < u) (hv : 0 < v) (ht : 0 < t) (e : p.1 ≠ q.1) :
    ∀ᶠ r in 𝓝[>] (0:ℝ), lin (nx u t p) (ny v t p) (data u v t r q) <
      lin (nx u t p) (ny v t p) (data u v t r p) := by
  have d (x : Pt) : ContinuousAt (fun r => lin (nx u t p) (ny v t p) (data u v t r x)) 0 := by
    simp only [lin,data,up]
    fun_prop
  refine (near0 (d q) rfl).eventually_lt (near0 (d p) rfl) ?_
  simp only [support_value hu hv,← sq,circle]
  exact base_support (fun k => e (mul_left_cancel₀ ht.ne' k))

def separate (b : Prop) (z : ℝ) := (b → z < 0) ∧ (¬ b → 0 < z)

theorem keep_sign {f : ℝ → ℝ} {b : Prop} (d : ContinuousAt f 0) (q : separate b (f 0)) :
    ∀ᶠ x in 𝓝[>] (0:ℝ), separate b (f x) := by
  by_cases i : b
  · exact ((near0 d rfl).eventually_lt_const (q.1 i)).mono fun _ e =>
      ⟨fun _ => e,fun n => (n i).elim⟩
  exact ((near0 d rfl).eventually_const_lt (q.2 i)).mono fun _ e =>
    ⟨fun k => (i k).elim,fun _ => e⟩

theorem signs {b : Prop} (hu : 0 < u) (hv : 0 < v) (ht : 0 < t) (hr : 0 < r)
    (a : 0 < coeff r c) (g : 0 < gap t r c) (m : separate b (residual t r c p)) :
    strictMatch b (draw hu hv a g) (data u v t r p) := by
  have e : 0 < 2*r*t^3 := by positivity
  have k := transfer hu hv a g p
  constructor
  · intro i
    exact sub_neg.mp (k.trans_lt (div_neg_of_neg_of_pos (mul_neg_of_pos_of_neg e (m.1 i)) g))
  · intro i
    exact sub_pos.mp (k.symm ▸ div_pos (mul_pos e (m.2 i)) g)

end
end EpsNets3D.TwoB.Patch
