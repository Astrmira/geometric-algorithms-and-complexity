module

public import EpsNetsAnalysis.Transversals.Treetop.Row

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open Gauge


namespace R

def minor (a b c : R) (i j k : R → ℝ) :=
  i a * (j b * k c - k b * j c) -
  j a * (i b * k c - k b * i c) +
  k a * (i b * j c - j b * i c)

def det (a b c : R) := minor a b c x y z

def orth (a b c : R) : R :=
  ⟨minor a b c h y z,minor a b c x h z,minor a b c x y h,det a b c⟩

/-- 不除以行列式。乘以行列式后，正负号与原来的球幂同向。 -/
def test (a b c : R) := (orth a b c).scale (det a b c)

theorem kills (a b c : R) :
    (test a b c).pair a=0 ∧ (test a b c).pair b=0 ∧ (test a b c).pair c=0 := by
  have e (l u : R) (s : ℝ) : (l.scale s).pair u = s*l.pair u := by
    simp only [pair,scale];ring
  simp only [test,e]
  refine ⟨mul_eq_zero_of_right _ ?_,mul_eq_zero_of_right _ ?_,mul_eq_zero_of_right _ ?_⟩
  all_goals simp only [pair,orth,det,minor]; ring

theorem test_h (a b c : R) : (test a b c).h = (det a b c)^2 := (pow_two _).symm

theorem at_limit {a b c l : R} (e : l.h = 1)
    (p : l.pair a=0) (q : l.pair b=0) (r : l.pair c=0) (u : R) :
    (test a b c).pair u = (det a b c)^2 * l.pair u := by
  simp only [pair,e,one_mul,sub_eq_zero] at p q r
  have w : orth a b c = l.scale (det a b c) := by
    apply ext <;> simp only [orth,det,minor,scale,p,q,r,e] <;> ring
  rw [test,w]
  simp only [scale,pair]
  ring

variable {G : Gauge} {a b c u v w : R} {e : ℕ}

theorem near_minor {i j k : R → ℝ}
    (fi : ∀ {s t}, Near G s t e → G.Ap (i s) (i t) e)
    (fj : ∀ {s t}, Near G s t e → G.Ap (j s) (j t) e)
    (fk : ∀ {s t}, Near G s t e → G.Ap (k s) (k t) e)
    (p : Near G a u e) (q : Near G b v e) (r : Near G c w e) :
    G.Ap (minor a b c i j k) (minor u v w i j k) (3*e+5) := by
  have t := (((fi p).mul (((fj q).mul (fk r)).sub ((fk q).mul (fj r)))).sub
      ((fj p).mul (((fi q).mul (fk r)).sub ((fk q).mul (fi r))))).add
      ((fk p).mul (((fi q).mul (fj r)).sub ((fj q).mul (fi r))))
  exact t.more (by omega)

theorem near_test (p : Near G a u e) (q : Near G b v e) (r : Near G c w e) :
    Near G (test a b c) (test u v w) (6*e+11) := by
  have d := near_minor Near.x Near.y Near.z p q r
  have g : Near G (orth a b c) (orth u v w) (3*e+5) :=
    ⟨near_minor Near.h Near.y Near.z p q r,near_minor Near.x Near.h Near.z p q r,
      near_minor Near.x Near.y Near.h p q r,d⟩
  exact (g.scale d).more (by omega)

end R

end
end EpsNets3D.Transversals.Treetop
